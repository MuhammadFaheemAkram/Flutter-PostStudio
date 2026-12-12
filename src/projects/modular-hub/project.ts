import type { ProjectMeta } from '../../types/project';

export const modularHubMeta: ProjectMeta = {
  id: 'modular-hub',
  name: 'ModularHub',
  number: 8,
  tagline: 'A small knowledge hub split into 16 packages of one pub workspace, with boundaries the tools enforce.',
  github: 'https://github.com/MuhammadFaheemAkram/ModularHub-Flutter',
  difficulty: 'Advanced',
  concepts: ['pub workspaces', 'one-way package graph', 'boundaries the analyzer and CI enforce', 'a navigation contract', 'contract tests for fakes', 'DI per package', 'when not to modularize'],
};
