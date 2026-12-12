import { definePost } from '../../lib/factories';

// 4 — Debounce through disposal: a family per query, a timer cancelled in onDispose.
export default definePost({
  title: 'Debounce by letting go',
  highlightWord: 'letting go',
  subtitle: 'One provider per query waits 300 ms. Type on, and the old one is disposed.',
  layout: 'code',
  quote: 'The newest query wins because it’s the only one still watched.',
  layoutData: {
    language: 'dart',
    filename: 'debounce.dart · search_controller.dart · simplified',
    code: [
      'extension DebounceRef on Ref {',
      '  Future<void> debounce(Duration delay) {',
      '    final waited = Completer<void>();',
      '    final timer = Timer(delay, waited.complete);',
      '    onDispose(timer.cancel);',
      '    return waited.future;   // disposed first? never completes',
      '  }',
      '}',
      '@riverpod',
      'Future<SearchHits> searchHits(Ref ref, String query) async {',
      '  await ref.debounce(searchDebounce);',
      '  return search(query);',
      '}',
    ].join('\n'),
    highlightLines: [5, 10],
    notes: [
      'Disposed during the wait: the timer is cancelled, and the code after it never runs.',
      'A family keyed by the query: each keystroke watches a new provider.',
    ],
  },
  linkedInCaption: `Project 12 • Post 4/6 — ConnectHub Riverpod (Flutter)

In Project 01, a search was debounced with a Bloc event transformer: debounce, then restartable(), so only the newest query runs.

Riverpod notifiers have no events and no transformers. So how do you debounce?

With the thing Riverpod is best at: disposal.

1️⃣ The search is a family keyed by the query: searchHitsProvider("ada").

2️⃣ Inside it, ref.debounce waits 300 ms on a timer, and registers timer.cancel with ref.onDispose.

3️⃣ The user types on. The screen now watches searchHitsProvider("adam"). The "ada" provider has lost its last listener, so Riverpod disposes it, and the timer is cancelled.

4️⃣ The cancelled wait never completes, so the code after it never runs: no request is sent for "ada".

A test types "a", "ad", "ada" 100 ms apart and sees exactly one search ("ada"), with no timer left behind.

One detail took a failing test to get right. The first version completed the cancelled wait with an error. But by then the provider was gone, so nothing could handle that error, and it surfaced as an uncaught one. A future that never completes is simply garbage-collected. So "never" is the right answer here.

Bonus: no stream library at all. An architecture test now forbids rxdart and stream_transform; streams are combined with ref.watch instead of combineLatest.

Next post: why the first version searched every keystroke anyway.

🔗 Source code: link in the first comment.

How do you debounce in your state library? 👇

#Flutter #Dart #FlutterDev #Riverpod #Debounce #AsyncProgramming #StateManagement #Search #LearningInPublic`,
});
