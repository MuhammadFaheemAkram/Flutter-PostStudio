import { definePost } from '../../lib/factories';

// 6 — Text dates sort only to the millisecond: a 1 µs ordering bug.
export default definePost({
  title: 'Wrong order, by 1 µs',
  highlightWord: '1 µs',
  subtitle: 'Two goals created a microsecond apart came back from the database in the wrong order.',
  layout: 'pitfall',
  quote: 'If two rows can tie, the sort needs a tie-breaker. Even when you think they can’t.',
  layoutData: {
    trap: {
      title: 'Dates stored as ISO-8601 text',
      body: '3 fraction digits when the microseconds are zero (…00.000Z), 6 otherwise (…00.000001Z).',
    },
    consequence: {
      title: '“Z” sorts after “0”',
      body: '…00.000Z sorts after …00.000001Z, so the earlier row came second. Text dates sort by time only to the millisecond.',
    },
    fix: {
      title: 'Break ties with the id',
      body: 'Every ordered read sorts by the date, then the id. A round-trip test pins it.',
    },
  },
  linkedInCaption: `Project 05 • Post 6/6 — Momentum (Flutter)

A test created two goals, one microsecond apart, and read them back newest first. They came back in the wrong order.

The cause is a lovely little trap.

🔴 The trap
drift was storing DateTimes as ISO-8601 text. Dart's toIso8601String() writes:
→ 3 fraction digits when the microseconds are zero: …00.000Z
→ 6 digits otherwise: …00.000001Z

🟠 The consequence
Text sorts character by character. Compare the two at the point they differ: "Z" against "0". "Z" comes after "0", so …00.000Z sorts after …00.000001Z, even though it's earlier.

So dates stored as text sort correctly only to the millisecond. Below that, the order is whatever the characters say.

🟢 The fix
Every read that orders by a date now breaks ties with the id. A round-trip test (write two rows 1 µs apart, read them back) pins it.

Real users rarely create two goals in the same millisecond. But tests do, imports do, and demo data does. The bug was real; it just hid below the resolution anyone looks at.

That wraps Project 05. Next up: Project 06, Evently.

🔗 Source code: link in the first comment.

What's the smallest unit of time that has bitten you? 👇

#Flutter #Dart #FlutterDev #drift #SQLite #DateTime #Debugging #Testing #LearningInPublic`,
});
