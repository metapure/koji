import { parseArgs } from 'node:util';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import type { GojiraConfig, TaskData, ColorFn } from '../types.js';
import { getConfig, vaultPath } from './config.js';
import { read, stripWikilink } from './frontmatter.js';
import { table, boardSection, boardCarryOverSection, computeBoardColWidths, colorStatus, colorType, progressBar } from './format.js';
import { assigneeLabel } from './config.js';
import { bold, dim, green } from './color.js';
import { isAiMode } from './ai-mode.js';
import { getClosedSprintIds } from './sprint.js';

const CARRY_OVER_RECENT_DAYS = 3;

function isWithinDays(dateStr: string, days: number): boolean {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return new Date(dateStr) >= cutoff;
}

interface TaskFilters {
  sprint?: string;
  status?: string;
  assignee?: string;
  domain?: string;
  type?: string;
  orphan?: boolean;
  all?: boolean;
  includeCarryOver?: boolean;
  _closedSprintIds?: Set<string>;
}

/**
 * Classify positional args into filter fields by shape:
 *   - Known domain (uppercase match) -> domain
 *   - Known status                   -> status
 *   - Known task type                -> type
 *   - @-prefixed                     -> assignee (strip the @)
 *   - Anything else                  -> ignored with a warning
 */
export function parseSmartFilters(positionals: string[], config: GojiraConfig): TaskFilters {
  const filters: TaskFilters = {};
  const domainsUpper = config.domains.map((d) => d.toUpperCase());

  for (const arg of positionals) {
    const upper = arg.toUpperCase();
    if (domainsUpper.includes(upper)) {
      if (filters.domain) console.warn(`Multiple domains: using "${upper}", ignoring "${filters.domain}"`);
      filters.domain = upper;
    } else if (config.statuses.includes(arg.toLowerCase())) {
      if (filters.status) console.warn(`Multiple statuses: using "${arg.toLowerCase()}", ignoring "${filters.status}"`);
      filters.status = arg.toLowerCase();
    } else if (config.taskTypes.includes(arg.toLowerCase())) {
      if (filters.type) console.warn(`Multiple types: using "${arg.toLowerCase()}", ignoring "${filters.type}"`);
      filters.type = arg.toLowerCase();
    } else if (arg.startsWith('@')) {
      const name = arg.slice(1);
      if (!name) {
        console.warn('Ignoring bare "@" — use @name to filter by assignee');
      } else {
        if (filters.assignee) console.warn(`Multiple assignees: using "@${name}", ignoring "@${filters.assignee}"`);
        filters.assignee = name;
      }
    } else {
      console.warn(`Unknown filter: "${arg}" (not a domain, status, type, or @assignee)`);
    }
  }

  return filters;
}

async function loadTasks(filters: TaskFilters = {}): Promise<TaskData[]> {
  const dir = vaultPath('tasks');
  const files = await readdir(dir);
  const tasks: TaskData[] = [];

  for (const f of files) {
    if (!f.endsWith('.md')) continue;
    const file = await read<TaskData>(path.join(dir, f));
    const d = file.data;

    if (filters.sprint) {
      const taskSprint = stripWikilink(d.sprint).toUpperCase();
      const matchesSprint = taskSprint === filters.sprint.toUpperCase();
      const inClosedSprint = !!filters._closedSprintIds?.has(taskSprint);
      const recentlyDone = d.status === 'done' && d.updated && isWithinDays(d.updated, CARRY_OVER_RECENT_DAYS);
      const isCarryOver =
        filters.includeCarryOver &&
        !matchesSprint &&
        inClosedSprint &&
        (d.status !== 'done' || recentlyDone);
      if (!matchesSprint && !isCarryOver) continue;
      if (isCarryOver) d._carryOver = true;
    }

    if (filters.status && d.status !== filters.status) continue;
    if (filters.assignee && d.assignee !== filters.assignee) continue;
    if (filters.domain && d.domain !== filters.domain.toUpperCase()) continue;
    if (filters.type && d.type !== filters.type) continue;
    if (filters.orphan && d.parent) continue;
    if (filters.orphan && !filters.all && !filters.status && d.status === 'done') continue;

    tasks.push(d);
  }

  return tasks;
}

export async function list(args: string[]): Promise<void> {
  const config = getConfig();
  const { values, positionals } = parseArgs({
    args,
    options: {
      sprint: { type: 'string', short: 's' },
      status: { type: 'string' },
      assignee: { type: 'string', short: 'a' },
      domain: { type: 'string', short: 'd' },
      type: { type: 'string', short: 't' },
      orphan: { type: 'boolean' },
      all: { type: 'boolean' },
    },
    allowPositionals: true,
  });

  const smart = parseSmartFilters(positionals, config);
  const filters: TaskFilters = { ...smart, ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined)) };

  const isDefaultSprint = !filters.sprint && !filters.all;
  if (isDefaultSprint) {
    filters.sprint = config.currentSprint;
    filters.includeCarryOver = true;
    filters._closedSprintIds = await getClosedSprintIds();
  }

  const tasks = await loadTasks(filters);

  const carryOverCount = tasks.filter((t) => t._carryOver).length;
  const ai = isAiMode();
  const filterParts: string[] = [];
  if (filters.sprint) {
    filterParts.push(`Sprint: ${filters.sprint}${carryOverCount ? ` (+ ${carryOverCount} carry-over)` : ''}`);
  }
  if (filters.domain) filterParts.push(`Domain: ${filters.domain}`);
  if (filters.status) filterParts.push(`Status: ${filters.status}`);
  if (filters.type) filterParts.push(`Type: ${filters.type}`);
  if (filters.assignee) filterParts.push(`Assignee: ${filters.assignee}`);
  if (filters.orphan) filterParts.push('Orphan: yes');
  if (filterParts.length) console.log((ai ? filterParts.join(' | ') : dim(filterParts.join('  |  '))) + '\n');

  if (!tasks.length) {
    console.log('No tasks found.');
    return;
  }

  tasks.sort((a, b) => {
    if (a._carryOver !== b._carryOver) return a._carryOver ? 1 : -1;
    return a.id.localeCompare(b.id);
  });

  const headers = ['ID', 'Type', 'Status', assigneeLabel(), 'Pts', 'Sprint', 'Title'];
  const rows = tasks.map((t) => [
    t.id,
    t.type,
    t.status,
    t.assignee || '—',
    t.points,
    stripWikilink(t.sprint),
    t.title,
  ]);

  const colorizers: Record<string, ColorFn> = ai
    ? {}
    : { Status: colorStatus, Type: colorType, ID: bold, Pts: dim };

  console.log(table(headers, rows, { colorizers }));
  const totalPts = tasks.reduce((s, t) => s + (t.points || 0), 0);
  console.log(`\n${tasks.length} task(s), ${ai ? totalPts : bold(String(totalPts))} total points`);
}

export async function board(args: string[]): Promise<void> {
  const config = getConfig();
  const { values, positionals } = parseArgs({
    args,
    options: {
      sprint: { type: 'string', short: 's' },
      domain: { type: 'string', short: 'd' },
      assignee: { type: 'string', short: 'a' },
    },
    allowPositionals: true,
  });

  const smart = parseSmartFilters(positionals, config);
  const filters: TaskFilters = { ...smart, ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined)) };

  if (filters.status) console.warn(`Board shows all status columns — ignoring status filter "${filters.status}"`);
  if (filters.type) console.warn(`Board doesn't filter by type — ignoring type filter "${filters.type}"`);

  const isDefaultSprint = !filters.sprint;
  const sprint = filters.sprint || config.currentSprint;
  const boardFilters: TaskFilters = { sprint };
  if (filters.domain) boardFilters.domain = filters.domain;
  if (filters.assignee) boardFilters.assignee = filters.assignee;

  if (isDefaultSprint) {
    boardFilters.includeCarryOver = true;
    boardFilters._closedSprintIds = await getClosedSprintIds();
  }

  const allTasks = await loadTasks(boardFilters);
  const tasks = allTasks.filter((t) => !t._carryOver);
  const carryOverTasks = allTasks.filter((t) => t._carryOver);

  let sprintGoal = '';
  try {
    const sprintFile = await read<{ goal?: string }>(vaultPath('sprints', `${sprint}.md`));
    sprintGoal = sprintFile.data.goal || '';
  } catch {
    // sprint file may not exist yet
  }

  const totalPts = tasks.reduce((s, t) => s + (t.points || 0), 0);
  const donePts = tasks.filter((t) => t.status === 'done').reduce((s, t) => s + (t.points || 0), 0);

  const ai = isAiMode();
  const domainLabel = filters.domain ? ` [${filters.domain}]` : '';
  const pctDone = totalPts > 0 ? Math.round((donePts / totalPts) * 100) : 0;
  const progressStr = `${donePts}/${totalPts} points done (${pctDone}%)`;

  if (ai) {
    console.log(`# Sprint: ${sprint}${domainLabel}${sprintGoal ? ` — ${sprintGoal}` : ''}`);
    console.log(`\nProgress: ${progressStr}\n`);
  } else {
    console.log(`${bold('Sprint:')} ${sprint}${domainLabel}${sprintGoal ? ` — ${sprintGoal}` : ''}`);
    console.log(`${bold('Progress:')} ${progressBar(donePts, totalPts)}\n`);
  }

  const colWidths = ai ? undefined : computeBoardColWidths(tasks);
  let headerShown = false;
  for (const status of config.statuses) {
    const group = tasks.filter((t) => t.status === status);
    const showHeader = !headerShown && group.length > 0;
    console.log(boardSection(status, group, { showHeader, colWidths }));
    if (showHeader) headerShown = true;
  }

  if (carryOverTasks.length) {
    const coWithSprint = carryOverTasks
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((t) => ({ ...t, sprint: stripWikilink(t.sprint) }));
    console.log(boardCarryOverSection(coWithSprint));
  }
}
