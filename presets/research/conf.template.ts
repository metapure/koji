import type { GojiraConfig } from './types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'research',
  currentSprint: '',
  domains: ['GENERAL'],
  statuses: ['captured', 'processing', 'understood', 'connected'],
  taskTypes: ['note', 'question', 'insight', 'source', 'synthesis', 'timeline'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: '',
};

export default config;
