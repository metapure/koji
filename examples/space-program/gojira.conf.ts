import type { GojiraConfig } from '../../src/types.js';

const config: GojiraConfig = {
  vaultDir: 'vault',
  preset: 'research',
  currentSprint: '',
  domains: ['MERCURY', 'GEMINI', 'APOLLO', 'SHUTTLE', 'PROPULSION', 'COLD-WAR'],
  statuses: ['captured', 'processing', 'understood', 'connected'],
  taskTypes: ['note', 'question', 'insight', 'source', 'synthesis', 'timeline'],
  knowledgeCategories: ['concept', 'pattern', 'flow', 'rule', 'decision'],
  assigneeAlias: '',
};

export default config;
