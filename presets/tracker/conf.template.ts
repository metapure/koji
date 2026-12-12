import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'tracker',
  currentSprint: '',
  domains: ['GENERAL', 'WAY'],
  statuses: ['backlog', 'todo', 'in-progress', 'review', 'done', 'canceled'],
  taskTypes: ['story', 'bug', 'chore', 'research', 'prototype', 'grilling', 'errand'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: '',
};

export default config;
