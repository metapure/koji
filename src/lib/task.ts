import { parseArgs } from 'node:util';
import path from 'node:path';
import { writeFile } from 'node:fs/promises';
import matter from 'gray-matter';
import type { TaskData } from '../types.js';
import { getConfig, vaultPath, today } from './config.js';
import { nextTaskId, findFileById, normalizeTaskId } from './id.js';
import { read, update, stripWikilink } from './frontmatter.js';
import { slugify } from './format.js';
import { bold, dim, gray, colorStatus, colorType } from './color.js';
import { isAiMode } from './ai-mode.js';

function resolveId(raw: string): string {
  const config = getConfig();
  const result = normalizeTaskId(raw, config.domains);
  if (result.error) {
    console.error(result.error);
    process.exit(2);
  }
  if (result.ambiguous) {
    console.error(`Ambiguous task ID "${raw}". Did you mean one of: ${result.candidates.join(', ')}?`);
    process.exit(2);
  }
  const id = result.id!;
  if (id !== raw.toUpperCase()) {
    console.log(`Resolved "${raw}" → ${id}`);
  }
  return id;
}

function buildTags(data: Pick<TaskData, 'domain' | 'status' | 'type' | 'assignee'>): string[] {
  const tags = [`domain/${data.domain}`, `status/${data.status}`, `type/${data.type}`];
  if (data.assignee) tags.push(`assignee/${data.assignee}`);
  return tags;
}

export async function taskNew(args: string[]): Promise<void> {
  const config = getConfig();
  const { values } = parseArgs({
    args,
    options: {
      domain: { type: 'string', short: 'd' },
      title: { type: 'string', short: 't' },
      sprint: { type: 'string', short: 's' },
      assignee: { type: 'string', short: 'a' },
      points: { type: 'string', short: 'p' },
      parent: { type: 'string' },
      type: { type: 'string' },
    },
  });

  if (!values.domain || !values.title) {
    console.error('Usage: koji task new --domain <DOMAIN> --title <TITLE> [options]');
    console.error('  --sprint, -s    Sprint ID (default: current sprint)');
    console.error('  --assignee, -a  Assignee name');
    console.error('  --points, -p    Story points (default: 0)');
    console.error('  --parent        Parent epic ID');
    console.error('  --type          story|bug|chore (default: story)');
    process.exit(1);
  }

  const domain = values.domain.toUpperCase();
  if (!config.domains.includes(domain)) {
    console.error(`Unknown domain: ${domain}. Known: ${config.domains.join(', ')}`);
    process.exit(1);
  }

  const taskType = values.type || 'story';
  if (!config.taskTypes.includes(taskType)) {
    console.error(`Unknown type: ${taskType}. Known: ${config.taskTypes.join(', ')}`);
    process.exit(1);
  }

  const dir = vaultPath('tasks');
  const id = await nextTaskId(dir, domain);
  const slug = slugify(values.title);
  const filename = `${id}-${slug}.md`;
  const filePath = path.join(dir, filename);
  const now = today();

  const data: Record<string, unknown> = {
    id,
    aliases: [id],
    title: values.title,
    type: taskType,
    status: 'backlog',
    domain,
    assignee: values.assignee || '',
    sprint: `[[${values.sprint || config.currentSprint}]]`,
    parent: '',
    points: parseInt(values.points || '0', 10),
    blocked_by: [],
    tags: [] as string[],
    created: now,
    updated: now,
  };
  if (values.parent) {
    const epicPath = await findFileById(vaultPath('epics'), values.parent);
    if (epicPath) {
      const epicStem = path.basename(epicPath, '.md');
      data.parent = `[[${epicStem}|${values.parent}]]`;
    } else {
      data.parent = `[[${values.parent}]]`;
    }
  }

  data.tags = buildTags(data as unknown as TaskData);

  const body = '\n## Description\n\n\n## Acceptance Criteria\n- [ ] \n\n## Notes\n\n';
  await writeFile(filePath, matter.stringify(body, data), 'utf-8');
  console.log(`Created: ${filename} (${id})`);
}

export async function taskMove(args: string[]): Promise<void> {
  const config = getConfig();
  const [id, status] = args;

  if (!id || !status) {
    console.error('Usage: koji task move <ID> <STATUS>');
    console.error(`  Statuses: ${config.statuses.join(', ')}`);
    process.exit(1);
  }

  if (!config.statuses.includes(status)) {
    console.error(`Unknown status: ${status}. Known: ${config.statuses.join(', ')}`);
    process.exit(1);
  }

  const resolved = resolveId(id);
  const filePath = await findFileById(vaultPath('tasks'), resolved);
  if (!filePath) {
    console.error(`Task not found: ${resolved}`);
    process.exit(2);
  }

  const file = await read<TaskData>(filePath);
  file.data.status = status;
  file.data.updated = today();
  file.data.tags = buildTags(file.data);
  await update(filePath, { status, updated: file.data.updated, tags: file.data.tags });
  console.log(`Updated ${resolved}: status → ${status}`);
}

export async function taskAssign(args: string[]): Promise<void> {
  const [id, assignee] = args;

  if (!id || !assignee) {
    console.error('Usage: koji task assign <ID> <ASSIGNEE>');
    process.exit(1);
  }

  const resolved = resolveId(id);
  const filePath = await findFileById(vaultPath('tasks'), resolved);
  if (!filePath) {
    console.error(`Task not found: ${resolved}`);
    process.exit(2);
  }

  const file = await read<TaskData>(filePath);
  file.data.assignee = assignee;
  file.data.updated = today();
  file.data.tags = buildTags(file.data);
  await update(filePath, { assignee, updated: file.data.updated, tags: file.data.tags });
  console.log(`Updated ${resolved}: assignee → ${assignee}`);
}

export async function taskSync(): Promise<void> {
  const dir = vaultPath('tasks');
  const { readdir } = await import('node:fs/promises');
  const files = await readdir(dir);
  let synced = 0;

  for (const f of files) {
    if (!f.endsWith('.md')) continue;
    const filePath = path.join(dir, f);
    const file = await read<TaskData>(filePath);
    const expected = buildTags(file.data);
    const current = file.data.tags || [];
    if (JSON.stringify(current) !== JSON.stringify(expected)) {
      await update(filePath, { tags: expected });
      console.log(`  Synced: ${file.data.id} — tags updated`);
      synced++;
    }
  }

  if (synced === 0) {
    console.log('All tasks in sync. Nothing to do.');
  } else {
    console.log(`\nSynced ${synced} task(s).`);
  }
}

export async function taskShow(args: string[]): Promise<void> {
  const [id] = args;

  if (!id) {
    console.error('Usage: koji task show <ID>');
    process.exit(1);
  }

  const resolved = resolveId(id);
  const filePath = await findFileById(vaultPath('tasks'), resolved);
  if (!filePath) {
    console.error(`Task not found: ${resolved}`);
    process.exit(2);
  }

  console.log(isAiMode() ? `File: ${path.basename(filePath)}` : dim(path.basename(filePath)));

  const file = await read<TaskData>(filePath);
  const d = file.data;

  if (isAiMode()) {
    console.log(`\n# ${d.id}: ${d.title}\n`);
    console.log(`- **Type:** ${d.type}`);
    console.log(`- **Status:** ${d.status}`);
    console.log(`- **Points:** ${d.points || 0}`);
    console.log(`- **Assignee:** ${d.assignee || 'unassigned'}`);
    console.log(`- **Sprint:** ${stripWikilink(d.sprint)}`);
    if (d.parent) console.log(`- **Parent:** ${stripWikilink(d.parent)}`);
    const blockers = (d.blocked_by || []).filter(Boolean);
    if (blockers.length) console.log(`- **Blocked by:** ${blockers.map((b) => stripWikilink(b)).join(', ')}`);
    console.log('\n---\n');
    const body = file.content.trim();
    if (body) console.log(body);
    return;
  }

  const termWidth = process.stdout.columns || 80;

  console.log(`${bold(d.id)}  ${d.title}`);

  const meta = [
    colorType(d.type),
    colorStatus(d.status),
    dim(`${d.points || 0} pts`),
    d.assignee || gray('unassigned'),
    `Sprint ${stripWikilink(d.sprint)}`,
  ];
  console.log(meta.join(' · '));

  const extras: string[] = [];
  if (d.parent) extras.push(`Parent: ${bold(stripWikilink(d.parent))}`);
  const blockers = (d.blocked_by || []).filter(Boolean);
  if (blockers.length) extras.push(`Blocked by: ${blockers.map((b) => bold(stripWikilink(b))).join(', ')}`);
  if (extras.length) console.log(dim(extras.join('  ')));

  console.log(dim('─'.repeat(termWidth)));

  const body = file.content.trim();
  if (body) console.log(body);
}

export async function taskEdit(args: string[]): Promise<void> {
  const { spawnSync } = await import('node:child_process');
  const [id] = args;

  if (!id) {
    console.error('Usage: koji task edit <ID>');
    process.exit(1);
  }

  const resolved = resolveId(id);
  const filePath = await findFileById(vaultPath('tasks'), resolved);
  if (!filePath) {
    console.error(`Task not found: ${resolved}`);
    process.exit(2);
  }

  const editor = process.env.EDITOR || 'vi';
  const parts = editor.split(/\s+/);
  const { status } = spawnSync(parts[0], [...parts.slice(1), filePath], { stdio: 'inherit' });
  if (status !== 0) process.exit(status ?? 1);
}
