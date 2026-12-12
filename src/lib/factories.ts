import { BRAND } from '../brand';
import type { AnyLayoutData, PostDraft, PostLayout, Project, RenderablePost } from '../types/post';
import type { ProjectMeta } from '../types/project';

/**
 * Identity helper for authoring a post: full type-checking on the
 * discriminated union, with tidy post files.
 */
export function definePost(draft: PostDraft): PostDraft {
  return draft;
}

export function padNumber(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Merges a project's metadata into its posts. A post's number is its position
 * (1-based) out of the project's post count, so post files never repeat it.
 */
export function defineProject(meta: ProjectMeta, drafts: PostDraft[]): Project {
  const total = drafts.length;
  const posts: RenderablePost[] = drafts.map((draft, index) => {
    const current = draft.postNumber?.current ?? index + 1;
    return {
      ...draft,
      id: draft.id ?? `${meta.id}-${padNumber(current)}`,
      postNumber: { current, total: draft.postNumber?.total ?? total },
      seriesName: meta.series ?? BRAND.series,
      projectName: meta.name,
      projectNumber: meta.number,
      project: meta,
    } as RenderablePost;
  });
  return { meta, posts };
}

/** Starter content for each layout, used when the editor switches layouts. */
export function createDefaultLayoutData(layout: PostLayout): AnyLayoutData {
  switch (layout) {
    case 'projectHero':
      return {
        description: 'What the app does, and what it was built to practise.',
        editions: [
          { platform: 'Android', stack: 'Kotlin · Compose' },
          { platform: 'iOS', stack: 'Swift · SwiftUI' },
          { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
        ],
        features: ['Feature one', 'Feature two', 'Feature three'],
        stack: ['flutter_bloc', 'go_router', 'drift'],
      };
    case 'pubspec':
      return {
        groups: [
          {
            title: 'state',
            packages: [{ name: 'flutter_bloc', why: 'Cubits, and a Bloc where events need shaping' }],
          },
          { title: 'navigation', packages: [{ name: 'go_router', why: 'typed routes, a stack per tab' }] },
        ],
      };
    case 'widgetTree':
      return {
        roots: [
          {
            label: 'MaterialApp.router',
            children: [
              { label: 'HomePage', kind: 'Cubit', highlighted: true },
              { label: 'SearchPage', kind: 'Bloc', note: 'debounced' },
            ],
          },
        ],
      };
    case 'pipeline':
      return {
        steps: [
          { label: 'View', layer: 'UI', detail: 'renders state, sends intents' },
          { label: 'Cubit', layer: 'UI', detail: 'owns the screen state' },
          { label: 'UseCase', layer: 'domain', detail: 'one job' },
          { label: 'Repository', layer: 'data', detail: 'hides every source' },
        ],
        returnLabel: 'state',
      };
    case 'versus':
      return {
        left: { title: 'Cubit', tag: 'default', points: ['Methods in, states out', 'Less ceremony'] },
        right: { title: 'Bloc', tag: 'when it pays', points: ['Events in, states out', 'Event transformers'] },
        favor: 'left',
        verdict: 'Start with a Cubit. Reach for a Bloc when the events need shaping.',
      };
    case 'code':
      return {
        language: 'dart',
        filename: 'counter_cubit.dart',
        code: [
          'class CounterCubit extends Cubit<int> {',
          '  CounterCubit() : super(0);',
          '',
          '  void increment() => emit(state + 1);',
          '}',
        ].join('\n'),
        highlightLines: [4],
        notes: ['A method in, a new state out.'],
      };
    case 'broadcast':
      return {
        source: { title: 'watch()', detail: 'one stream' },
        listeners: [
          { title: 'Home', detail: 'hearts' },
          { title: 'Details', detail: 'heart' },
        ],
      };
    case 'pitfall':
      return {
        trap: { title: 'The trap', body: 'What looked fine.' },
        consequence: { title: 'What broke', body: 'And where it showed.' },
        fix: { title: 'The fix', body: 'And the test that keeps it fixed.' },
      };
    case 'stats':
      return { stats: [{ value: '160', label: 'tests' }], points: ['What the number means'] };
    case 'checklist':
      return { heading: 'Before I call it done:', items: ['One', 'Two', 'Three'] };
    case 'reflection':
      return { statement: 'The takeaway, in one sentence.', points: ['One', 'Two', 'Three'] };
    case 'truthTable':
      return {
        columns: ['session', 'going to', 'result'],
        rows: [
          { cells: ['signed out', 'anywhere', 'Login'] },
          { cells: ['signed in', 'Login', 'the Feed'], highlighted: true },
        ],
      };
    case 'sequence':
      return {
        actors: ['App', 'Server'],
        steps: [
          { from: 'App', to: 'Server', label: 'request' },
          { from: 'Server', to: 'App', label: 'response', tone: 'ok' },
        ],
      };
    case 'fork':
      return {
        trigger: { title: 'tap', detail: 'the user acts' },
        immediate: { title: 'the UI updates', detail: 'before anyone answers' },
        question: 'the server answers',
        outcomes: [
          { tone: 'ok', title: 'OK', detail: 'keep it' },
          { tone: 'fail', title: 'refused', detail: 'undo it, and say so' },
        ],
      };
    case 'timeline':
      return {
        entries: [
          { tag: 'v1', title: 'The first schema' },
          { tag: 'v2', title: 'One more table', highlighted: true },
        ],
      };
    case 'weekStrip':
      return {
        dayLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        resultLabel: 'streak',
        rows: [
          {
            label: 'Run',
            detail: 'Mon · Wed · Fri',
            days: ['done', 'notDue', 'done', 'notDue', 'done', 'notDue', 'notDue'],
            result: '3',
          },
        ],
      };
    case 'seriesGrid':
      return {
        items: [
          { number: '01', name: 'First app', concept: 'What it teaches' },
          { number: '02', name: 'Second app', concept: 'What it teaches', highlighted: true },
        ],
      };
    default:
      return layout satisfies never;
  }
}
