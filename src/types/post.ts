import type { ProjectMeta } from './project';

/** Every layout the renderer understands. */
export type PostLayout =
  | 'projectHero'
  | 'pubspec'
  | 'widgetTree'
  | 'pipeline'
  | 'versus'
  | 'code'
  | 'broadcast'
  | 'pitfall'
  | 'stats'
  | 'checklist'
  | 'reflection'
  | 'truthTable'
  | 'sequence'
  | 'fork'
  | 'timeline'
  | 'weekStrip'
  | 'seriesGrid';

/** Languages Prism is configured to highlight. */
export type SupportedLanguage = 'dart' | 'yaml' | 'sql' | 'kotlin' | 'swift' | 'typescript';

export interface PostNumber {
  current: number;
  total: number;
}

/* ------------------------------------------------------------ layout data */

export interface Edition {
  /** "Android", "iOS", "Flutter". */
  platform: string;
  /** Its stack in a few words, e.g. "Kotlin · Compose". */
  stack: string;
  /** The edition this post is about. */
  current?: boolean;
}

/** A project's opening post: what it is, where it sits, what's inside. */
export interface ProjectHeroLayoutData {
  description: string;
  editions?: Edition[];
  features: string[];
  /** Optional: leave it out when a pubspec post covers the stack. */
  stack?: string[];
}

export interface PubspecPackage {
  name: string;
  /** Why it's there, rendered as a `# comment`. */
  why: string;
}

export interface PubspecGroup {
  /** A concern, e.g. "state" or "navigation". */
  title: string;
  packages: PubspecPackage[];
}

/** The tech stack, drawn as an annotated pubspec.yaml. */
export interface PubspecLayoutData {
  groups: PubspecGroup[];
  note?: string;
}

export interface TreeNode {
  label: string;
  /** A short type tag after the label, e.g. "Cubit", "Bloc", "drift". */
  kind?: string;
  /** A side note, rendered after a `//`. */
  note?: string;
  /** Draws the node (and its connector) in the accent. */
  highlighted?: boolean;
  children?: TreeNode[];
}

/** Nested nodes joined by connector lines: folders, layers, routes, widgets. */
export interface WidgetTreeLayoutData {
  roots: TreeNode[];
  note?: string;
}

export interface PipelineStep {
  label: string;
  detail?: string;
  /** The layer it belongs to, shown as a tag: "UI", "domain", "data". */
  layer?: string;
}

/** A path through the app, top to bottom, with the way back on a second rail. */
export interface PipelineLayoutData {
  steps: PipelineStep[];
  /** What travels back up, e.g. "state". Draws the return rail. */
  returnLabel?: string;
  note?: string;
}

export interface VersusSide {
  title: string;
  /** A short mono tag under the title, e.g. "default". */
  tag?: string;
  points: string[];
}

/** Two approaches side by side, divided by a rule; one may be favoured. */
export interface VersusLayoutData {
  left: VersusSide;
  right: VersusSide;
  favor?: 'left' | 'right';
  /** The rule of thumb that settles it. */
  verdict?: string;
}

export interface CodeLayoutData {
  language: SupportedLanguage;
  code: string;
  filename?: string;
  /** 1-based lines to mark. */
  highlightLines?: number[];
  /** Notes keyed to the marked lines, in order. */
  notes?: string[];
}

export interface BroadcastEnd {
  title: string;
  detail?: string;
}

/** One source feeding many listeners: a stream and everyone watching it. */
export interface BroadcastLayoutData {
  source: BroadcastEnd;
  listeners: BroadcastEnd[];
  note?: string;
}

export interface PitfallStage {
  title: string;
  body: string;
}

/** The trap, what it broke, and the fix. */
export interface PitfallLayoutData {
  trap: PitfallStage;
  consequence: PitfallStage;
  fix: PitfallStage;
  note?: string;
}

export interface StatItem {
  /** Set very large: a few characters. */
  value: string;
  label: string;
}

/** Big numbers, then what they mean. */
export interface StatsLayoutData {
  stats: StatItem[];
  points?: string[];
}

export interface ChecklistLayoutData {
  heading?: string;
  items: string[];
}

export interface ReflectionLayoutData {
  statement: string;
  points: string[];
}

export interface TruthRow {
  /** One cell per column; the last is the result. */
  cells: string[];
  highlighted?: boolean;
}

/** A rule as a table: inputs on the left, the result in the last column. */
export interface TruthTableLayoutData {
  columns: string[];
  rows: TruthRow[];
  note?: string;
}

export type StepTone = 'ok' | 'fail';

export interface SequenceStep {
  /** An actor's name. `from` equal to `to` is a step inside one actor. */
  from: string;
  to: string;
  label: string;
  detail?: string;
  tone?: StepTone;
}

/** Actors on lifelines, and the messages between them, in order. */
export interface SequenceLayoutData {
  actors: string[];
  steps: SequenceStep[];
  note?: string;
}

export interface ForkNode {
  title: string;
  detail?: string;
}

export interface ForkOutcome extends ForkNode {
  tone: StepTone;
}

/** An action, what happens at once, then the two ways it can end. */
export interface ForkLayoutData {
  trigger: ForkNode;
  immediate?: ForkNode;
  /** What decides between the outcomes, e.g. "the server answers". */
  question?: string;
  outcomes: ForkOutcome[];
  note?: string;
}

export interface TimelineEntry {
  /** A short mono tag on the rail: "v1", "2018", "Phase 3". */
  tag: string;
  title: string;
  detail?: string;
  highlighted?: boolean;
}

/** Versions, releases or milestones down a rail. */
export interface TimelineLayoutData {
  entries: TimelineEntry[];
  note?: string;
}

export type DayState = 'done' | 'skipped' | 'missed' | 'notDue' | 'open';

export interface WeekRow {
  /** The habit (or whatever the row tracks). */
  label: string;
  /** Its schedule, e.g. "Mon · Wed · Fri". */
  detail?: string;
  /** One state per day column. */
  days: DayState[];
  /** The result at the end of the row, e.g. "9 days". */
  result?: string;
  /** Draws the result in the coral of a broken run. */
  broken?: boolean;
}

/** Rows of days: done, skipped, missed, not due. */
export interface WeekStripLayoutData {
  /** Column labels, e.g. ["M", "T", "W", "T", "F", "S", "S"]. */
  dayLabels: string[];
  rows: WeekRow[];
  /** The heading of the result column, e.g. "streak". */
  resultLabel?: string;
  note?: string;
}

/** One tile of a series map. */
export interface SeriesItem {
  /** e.g. "01". */
  number: string;
  name: string;
  /** What it teaches, in a few words. */
  concept: string;
  highlighted?: boolean;
}

/** A whole series at a glance: numbered tiles on hairlines, row by row. */
export interface SeriesGridLayoutData {
  items: SeriesItem[];
  /** Tiles per row (default 4). */
  columns?: number;
  note?: string;
}

/** Union of every layout's data shape. */
export type AnyLayoutData =
  | ProjectHeroLayoutData
  | PubspecLayoutData
  | WidgetTreeLayoutData
  | PipelineLayoutData
  | VersusLayoutData
  | CodeLayoutData
  | BroadcastLayoutData
  | PitfallLayoutData
  | StatsLayoutData
  | ChecklistLayoutData
  | ReflectionLayoutData
  | TruthTableLayoutData
  | SequenceLayoutData
  | ForkLayoutData
  | TimelineLayoutData
  | WeekStripLayoutData
  | SeriesGridLayoutData;

/* -------------------------------------------------------------- post model */

interface BasePost<L extends PostLayout, D> {
  /** The hook. Use \n for explicit line breaks. */
  title: string;
  /** A word or phrase inside the title drawn in the accent, with a marker. */
  highlightWord?: string;
  /** The post's one-line description under the title. */
  subtitle?: string;
  layout: L;
  /** The takeaway, rendered as a Dart doc comment near the bottom. */
  quote: string;
  layoutData: D;
  /**
   * Ready-to-publish LinkedIn post text (plain text + hashtags). Shown beside
   * the canvas with a Copy button; never part of the exported image.
   */
  linkedInCaption?: string;
}

/** Discriminated union of post content (no project metadata). */
export type PostContent =
  | BasePost<'projectHero', ProjectHeroLayoutData>
  | BasePost<'pubspec', PubspecLayoutData>
  | BasePost<'widgetTree', WidgetTreeLayoutData>
  | BasePost<'pipeline', PipelineLayoutData>
  | BasePost<'versus', VersusLayoutData>
  | BasePost<'code', CodeLayoutData>
  | BasePost<'broadcast', BroadcastLayoutData>
  | BasePost<'pitfall', PitfallLayoutData>
  | BasePost<'stats', StatsLayoutData>
  | BasePost<'checklist', ChecklistLayoutData>
  | BasePost<'reflection', ReflectionLayoutData>
  | BasePost<'truthTable', TruthTableLayoutData>
  | BasePost<'sequence', SequenceLayoutData>
  | BasePost<'fork', ForkLayoutData>
  | BasePost<'timeline', TimelineLayoutData>
  | BasePost<'weekStrip', WeekStripLayoutData>
  | BasePost<'seriesGrid', SeriesGridLayoutData>;

/** What a post file authors: content only. Its number comes from its position. */
export type PostDraft = PostContent & {
  id?: string;
  postNumber?: PostNumber;
};

/** Project identity injected into every post at load time. */
export interface ResolvedProjectFields {
  id: string;
  postNumber: PostNumber;
  seriesName: string;
  projectName: string;
  projectNumber: number;
  project: ProjectMeta;
}

/** A fully resolved post: what the renderer and editor consume. */
export type RenderablePost = PostContent & ResolvedProjectFields;

export interface Project {
  meta: ProjectMeta;
  posts: RenderablePost[];
}
