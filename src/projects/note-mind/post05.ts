import { definePost } from '../../lib/factories';

// 5 — Accessibility of a streaming answer: one announcement, not a live region.
export default definePost({
  title: 'Don’t read it aloud 40 times',
  highlightWord: '40 times',
  subtitle: 'A live region re-reads the whole answer at every chunk. Announce the end instead.',
  layout: 'pitfall',
  quote: 'For a screen reader, a stream needs a beginning and an end, not every step.',
  layoutData: {
    trap: {
      title: 'Make the answer a live region',
      body: 'The obvious fix for “a screen reader should know about new text”: mark the text as live.',
    },
    consequence: {
      title: 'The answer, again and again',
      body: 'A live region is re-announced when it changes. A streamed answer changes at every chunk.',
    },
    fix: {
      title: 'One announcement, at the end',
      body: '“Answer ready”, or “The assistant stopped responding”, once. A Stop isn’t announced: the user did it.',
    },
  },
  linkedInCaption: `Project 13 • Post 5/5 — NoteMind (Flutter)

A blind user asks NoteMind's assistant for a summary. The answer streams in over a few seconds. What should their screen reader say?

🔴 The trap
The usual advice for dynamic content is a live region: mark the text, and the screen reader announces it when it changes.

🟠 The consequence
A streamed answer changes at every chunk. A live region re-announces it each time: "Here", then "Here is", then "Here is a"… An answer of 40 chunks is read, partly, 40 times. It's unusable, and it's the default outcome of doing the "accessible" thing without thinking about streams.

🟢 The fix
Treat the stream as a process with a beginning and an end, and announce the end:
→ The answer area is not a live region.
→ When an answer finishes, one announcement: "Answer ready". If it fails part-way: "The assistant stopped responding".
→ A Stop isn't announced at all. The user did it; they know.
→ Once complete, the answer is plain selectable text, read like any other.

The announcement comes from a BlocListener whose listenWhen fires only when the state moves from streaming to complete or failed.

The mutation pass found a weak spot here. A version that announced whenever the state was complete (not only when it became complete) still passed, because the test stopped at the end of the answer. The test now goes on to Copy and Save, with the state still complete, and expects no second announcement.

Sighted users get the same signal without motion: the status cross-fades from "Writing…" to "Done", and with reduced motion it simply switches.

That wraps Project 13. Next up: Project 14, WeatherNow: the fundamentals, done right.

🔗 Source code: link in the first comment.

Have you tested your app's streaming UI with a screen reader? 👇

#Flutter #Dart #FlutterDev #Accessibility #a11y #ScreenReader #AI #InclusiveDesign #LearningInPublic`,
});
