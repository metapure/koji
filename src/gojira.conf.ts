import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'tracker',
  currentSprint: '2026-W13',
  domains: ['ENGINE', 'CLI', 'VAULT', 'DOCS', 'PRESET', 'WAY'],
  statuses: ['backlog', 'todo', 'in-progress', 'review', 'done', 'canceled'],
  taskTypes: ['story', 'bug', 'chore', 'research', 'prototype', 'grilling', 'errand'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: 'orsen',
};

export default config;
