import type { ProjectMeta } from '../../types/project';

export const connectHubMeta: ProjectMeta = {
  id: 'connect-hub',
  name: 'ConnectHub',
  number: 2,
  tagline: 'A social app with a fake server: how an app talks to a backend.',
  github: 'https://github.com/MuhammadFaheemAkram/ConnectHub-Flutter',
  difficulty: 'Advanced',
  concepts: [
    'router-owned auth gate',
    'session expiry (401)',
    'optimistic updates',
    'cursor pagination',
    'tested drift migrations',
    'idempotent retries',
    'accessibility tour',
  ],
};
