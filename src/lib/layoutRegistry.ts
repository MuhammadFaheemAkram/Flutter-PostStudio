import type { PostLayout } from '../types/post';

export type LayoutCategory = 'Project' | 'Architecture' | 'Engineering' | 'Code' | 'Reflection';

export interface LayoutInfo {
  id: PostLayout;
  name: string;
  description: string;
  category: LayoutCategory;
}

/** Names and descriptions for the editor's layout picker. */
export const LAYOUTS: LayoutInfo[] = [
  { id: 'projectHero', name: 'Project hero', category: 'Project', description: 'A project\'s opener: what it is, its three editions, features, stack.' },
  { id: 'pubspec', name: 'Pubspec', category: 'Project', description: 'The tech stack as an annotated pubspec.yaml: each package and why.' },
  { id: 'widgetTree', name: 'Widget tree', category: 'Architecture', description: 'Nested nodes joined by connectors: folders, layers, routes, widgets.' },
  { id: 'pipeline', name: 'Pipeline', category: 'Architecture', description: 'A path through the layers, with the way back on a second rail.' },
  { id: 'broadcast', name: 'Broadcast', category: 'Architecture', description: 'One stream feeding every listener.' },
  { id: 'versus', name: 'Versus', category: 'Engineering', description: 'Two approaches split by a rule, one favoured, with a verdict.' },
  { id: 'pitfall', name: 'Pitfall', category: 'Engineering', description: 'The trap, what it broke, the fix.' },
  { id: 'stats', name: 'Stats', category: 'Engineering', description: 'Big numbers, then what they mean.' },
  { id: 'checklist', name: 'Checklist', category: 'Engineering', description: 'A short list of checks.' },
  { id: 'truthTable', name: 'Truth table', category: 'Architecture', description: 'A rule as a table: inputs on the left, the result on the right.' },
  { id: 'sequence', name: 'Sequence', category: 'Architecture', description: 'Actors on lifelines and the messages between them, in order.' },
  { id: 'fork', name: 'Fork', category: 'Engineering', description: 'An action, what happens at once, then the two ways it can end.' },
  { id: 'timeline', name: 'Timeline', category: 'Engineering', description: 'Versions, releases or milestones down a rail.' },
  { id: 'weekStrip', name: 'Week strip', category: 'Engineering', description: 'Rows of days (done, skipped, missed, not due) and a result per row.' },
  { id: 'seriesGrid', name: 'Series map', category: 'Project', description: 'Every project of a series as numbered tiles: a name and what it teaches.' },
  { id: 'code', name: 'Code', category: 'Code', description: 'A snippet with marked lines and notes.' },
  { id: 'reflection', name: 'Reflection', category: 'Reflection', description: 'A statement, then the points behind it.' },
];

export function layoutInfo(id: PostLayout): LayoutInfo {
  return LAYOUTS.find((layout) => layout.id === id) ?? LAYOUTS[0];
}
