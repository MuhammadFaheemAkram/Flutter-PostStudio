import { definePost } from '../../lib/factories';

// 4 — Deltas vs snapshots, and chunks that join back exactly.
export default definePost({
  title: 'Send the next word, not all of them',
  highlightWord: 'the next word',
  subtitle: 'Each chunk is a delta: only what’s new. The screen adds it to what it has.',
  layout: 'versus',
  quote: 'chunks.join() == text. Exactly, for any text.',
  layoutData: {
    left: {
      title: 'Snapshots',
      tag: 'everything so far',
      points: ['“Here”, “Here is”, “Here is a”…', 'Bytes sent grow quadratically', 'Rarely what a server sends'],
    },
    right: {
      title: 'Deltas',
      tag: 'NoteMind',
      points: ['“Here ”, “is ”, “a ”…', 'Each byte sent once', 'What server-sent events carry'],
    },
    favor: 'right',
    verdict: 'Chunks split at word boundaries and keep every space, so they join back to the exact text: tabs, emoji, CJK.',
  },
  linkedInCaption: `Project 13 • Post 4/5 — NoteMind (Flutter)

A streamed answer is a sequence of events. What should each event carry?

Option 1: snapshots. Each event is the whole answer so far: "Here", "Here is", "Here is a", "Here is a summary". The consumer just replaces its text.

Option 2: deltas. Each event is only the next piece: "Here ", "is ", "a ", "summary". The consumer appends: text + chunk.

NoteMind streams deltas, for the same reasons real model APIs do:
→ Each byte crosses the wire once. With snapshots, the total grows quadratically with the answer's length.
→ It's what server-sent events from a model actually look like, so the app is shaped for the real thing.
→ A failure part-way leaves a correct partial answer in both cases, so snapshots buy nothing there.

Deltas have one requirement: the chunks must add up to exactly the text. Drop a space, and "Here is" becomes "Hereis". Split a character, and an emoji turns into garbage.

So the splitter has a rule with its own tests: chunksOf(text).join() == text, exactly, for any text. It splits at word boundaries and keeps the whitespace with the words. The tests cover tabs, Windows line endings, emoji, CJK text, and leading and trailing spaces.

On screen, the answer grows with a blinking cursor (a steady bar with reduced motion), and becomes selectable once it's done.

Next post, the last on NoteMind: what a streaming answer sounds like to a screen reader.

🔗 Source code: link in the first comment.

Deltas or snapshots: which does your streaming API send? 👇

#Flutter #Dart #FlutterDev #Streaming #AI #ServerSentEvents #APIDesign #Unicode #LearningInPublic`,
});
