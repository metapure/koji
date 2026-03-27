import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'tracker',
  currentSprint: '',
  domains: ['GENERAL'],
  statuses: ['backlog', 'todo', 'in-progress', 'review', 'done'],
  taskTypes: ['story', 'bug', 'chore'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: '',
};

export default config;
