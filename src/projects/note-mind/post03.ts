import { definePost } from '../../lib/factories';

// 3 — The consumer: one restartable handler for Generate, Retry and Stop.
export default definePost({
  title: 'One handler, three buttons',
  highlightWord: 'three buttons',
  subtitle: 'Generate, Retry and Stop are all “run” events. A new one cancels the running one first.',
  layout: 'truthTable',
  quote: 'Stop is “restart, with nothing to do”.',
  layoutData: {
    columns: ['while an answer streams', 'the running answer', 'then'],
    rows: [
      { cells: ['Stop', 'cancelled', 'stopped; the partial text stays'], highlighted: true },
      { cells: ['Generate, or another tool', 'cancelled', 'a new answer, from empty'] },
      { cells: ['Retry, after a failure', '(nothing runs)', 'the same request, from empty'] },
      { cells: ['the screen closes', 'cancelled', '—'] },
      { cells: ['Save, twice', 'untouched', 'saved once (droppable)'], highlighted: true },
    ],
    note: 'Save is a second event family: it never cancels an answer, and an answer never cancels a save.',
  },
  linkedInCaption: `Project 13 • Post 3/5 — NoteMind (Flutter)

Picture the assistant mid-answer. The user taps Stop. Or taps another tool. Or leaves the screen. What should happen to the running stream, and how do you make sure a chunk never lands after Stop?

The natural design is a handler per button: one for Generate, one for Stop. But then Stop has to reach into Generate's running subscription to cancel it. That's shared mutable state between two handlers, the classic source of "a chunk arrived after Stop" bugs.

NoteMind does it the other way: Generate, Retry and Stop are all one kind of event, a "run", handled by one handler with Bloc's restartable() transformer (the same one Project 01 used for search). A new run event cancels the running handler before the next one starts.

So:
→ Stop: cancels the answer, and marks it stopped. The partial text stays. Stop is literally "restart, with nothing to do".
→ Generate, or another tool: cancels the answer and starts a new one from an empty text.
→ Retry: the same request again, from empty.
→ Leaving the screen closes the Bloc, which cancels whatever runs.

Text from two requests can never mix, because the old handler is gone before the new one emits. A test proves it by sending a chunk to the old answer after the switch, and checking it never appears.

Saving is a different policy, so it's a different event family, with droppable(): a double tap saves once, saving never cancels an answer, and an answer never cancels a save. And only a complete answer can be saved; a stopped or failed one is partial, and isn't an answer.

Next post: deltas, not snapshots.

🔗 Source code: link in the first comment.

How many handlers would you have written here? 👇

#Flutter #Dart #FlutterDev #Bloc #Concurrency #Streams #StateManagement #AI #LearningInPublic`,
});
