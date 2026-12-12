import { definePost } from '../../lib/factories';

// 5 — Riverpod 3 keeps old dependencies until a rebuild completes.
export default definePost({
  title: 'Three keystrokes, three searches',
  highlightWord: 'three searches',
  subtitle: 'The debounce was right. A Riverpod 3 rule kept every old query alive anyway.',
  layout: 'pitfall',
  quote: 'Know when your framework lets go, not just when it holds on.',
  layoutData: {
    trap: {
      title: 'An async provider between',
      body: 'The results provider watched the query and the query’s search, and was itself async.',
    },
    consequence: {
      title: 'Every query typed was searched',
      body: 'Riverpod 3 keeps a rebuilding provider’s old dependencies until the new build completes. Async, that took the whole debounce.',
    },
    fix: {
      title: 'A synchronous provider instead',
      body: 'CurrentSearchResults builds at once, so it lets go of the old query at once. It keeps the last results in a field, so nothing flickers.',
    },
  },
  linkedInCaption: `Project 12 • Post 5/6 — ConnectHub Riverpod (Flutter)

The debounce from the last post was correct. The test still failed: typing "a", "ad", "ada" sent three searches, not one.

🔴 The trap
Between the search field and the per-query search sat one more provider: the results area. It watched the current query and that query's searchHitsProvider, and it was async.

🟠 The consequence
Riverpod 3 has a rule that's easy to miss: when a provider rebuilds, it keeps its previous dependencies (paused) until the new build completes.

The results provider's new build waited on the debounce. So while "ad" waited its 300 ms, the provider still held "a". While "ada" waited, it still held "ad". No old query ever lost its last listener, so none was disposed, so no timer was cancelled. Every keystroke was searched in turn.

The debounce wasn't broken. The provider in front of it kept everything alive.

🟢 The fix
Make the provider in between synchronous. CurrentSearchResults is a Notifier whose build returns at once: idle, searching or found. Its build completes immediately, so it lets go of the old query immediately.

To avoid a flash of empty results, it remembers the last results it showed in a field (a notifier's fields survive its rebuilds) and returns "searching, with the previous results" while the next query waits. The page shows them under a progress bar.

Riverpod's own copyWithPrevious does something similar, but it's internal in Riverpod 3.

Next post, the last on this project: Bloc or Riverpod, honestly.

🔗 Source code: link in the first comment.

Has a framework rule ever made your correct code wrong? 👇

#Flutter #Dart #FlutterDev #Riverpod #Debugging #StateManagement #AsyncProgramming #Testing #LearningInPublic`,
});
