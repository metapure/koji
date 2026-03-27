import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'tracker',
  currentSprint: '2026-W13',
  domains: ['ENGINE', 'CLI', 'VAULT', 'DOCS', 'PRESET'],
  statuses: ['backlog', 'todo', 'in-progress', 'review', 'done'],
  taskTypes: ['story', 'bug', 'chore'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: 'orsen',
};

export default config;
