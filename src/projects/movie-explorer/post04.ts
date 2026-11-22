import { definePost } from '../../lib/factories';

// 4 — The Search transformer: debounce + cancel, so stale results can't win.
export default definePost({
  title: 'No stale search results',
  highlightWord: 'stale',
  subtitle: 'Why an older search can never overwrite a newer one (simplified).',
  layout: 'code',
  quote: 'Race conditions aren’t fixed by being careful. They’re fixed by making them impossible.',
  layoutData: {
    language: 'dart',
    filename: 'search_bloc.dart',
    code: [
      'on<SearchQueryChanged>(',
      '  _onQueryChanged,',
      '  transformer: debounceRestartable(_debounce), // 300 ms',
      ');',
      '',
      'EventTransformer<SearchQueryChanged> debounceRestartable(',
      '  Duration wait,',
      ') => (events, mapper) {',
      '  final settled = events.switchMap(',
      '    (e) => Stream.fromFuture(Future.delayed(wait, () => e)),',
      '  );',
      '  return restartable<SearchQueryChanged>()(settled, mapper);',
      '};',
    ].join('\n'),
    highlightLines: [3, 9, 12],
    notes: [
      'Every keystroke is an event; the transformer picks which become searches.',
      'switchMap holds each key 300 ms and drops the wait when a newer one arrives.',
      'restartable() cancels the search in flight when a newer one starts.',
    ],
  },
  linkedInCaption: `Project 01 • Post 4/5 — Movie Explorer (Flutter)

Search has a classic race condition.

You type "dun", then "dune". Two searches start. If the first one is slower and finishes last, the screen shows results for "dun" while the box says "dune".

Most apps "fix" this with careful flags. In Flutter, Bloc lets you make it impossible.

The trick is an event transformer: a function that decides how events become work.

1️⃣ Every keystroke is a SearchQueryChanged event.

2️⃣ switchMap holds each event for 300 ms, and drops the wait the moment a new key arrives. That's the debounce: no search until typing pauses.

3️⃣ restartable() cancels the search already running when a newer one starts. When the old one finishes, its emit does nothing. Stale results can't reach the screen.

4️⃣ Retry uses droppable(): tap it twice while a retry is running, and the second tap is ignored.

No flags, no timers to clean up, no "is this still the latest query?" checks scattered around. The ordering rule lives in one place, and a test ("rapid typing runs a single search for the last query") proves it.

This is the reason Search is the only Bloc in the app.

Next post, the last on Movie Explorer: the bug that only existed in the release build.

🔗 Source code: link in the first comment.

How do you handle search races in your apps? 👇

#Flutter #Dart #FlutterDev #Bloc #ReactiveProgramming #Streams #MobileDevelopment #CleanCode #LearningInPublic`,
});
