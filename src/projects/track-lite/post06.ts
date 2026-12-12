import { definePost } from '../../lib/factories';

// 6 — Delivery guarantee: at least once, plus deduplication by id.
export default definePost({
  title: 'At least once, never lost',
  highlightWord: 'never lost',
  subtitle: 'The phone and the server can’t commit together. One of them has to go first.',
  layout: 'fork',
  quote: 'Exactly once is at least once, plus a server that remembers what it has seen.',
  layoutData: {
    trigger: { title: 'A batch is sent, and the server stores it', detail: 'the events are “sending”, with a claim' },
    immediate: { title: 'The app is killed', detail: 'before the reply is written down' },
    question: 'when is it marked sent?',
    outcomes: [
      { title: 'Before the server confirms', detail: 'the crash loses the batch: at most once', tone: 'fail' },
      { title: 'After it confirms (TrackLite)', detail: 'the claim expires after 5 min, it’s sent again, the server drops duplicates by id', tone: 'ok' },
    ],
  },
  linkedInCaption: `Project 10 • Post 6/7 — TrackLite (Flutter)

A batch of 20 events reaches the server. The server stores it. And before the reply comes back, the user swipes the app away.

Were those events delivered? The server says yes. The phone has no idea.

That's the core problem of any upload queue: the device and the server can't commit together over a network. One of them has to go first.

🔴 Mark the events sent before the server confirms, and a crash in between loses them. At most once.

🟢 Mark them sent after the server confirms, and a crash in between sends them again. At least once.

TrackLite never loses an event, so it chooses the second and makes the duplicate harmless:

1️⃣ An upload claims its batch: status sending, a token, a time.
2️⃣ The app dies. The events stay "sending".
3️⃣ On the next run, claims older than 5 minutes go back to pending. Five minutes is longer than any request takes (a batch is at most 100 events), and short enough that a crash costs one interval.
4️⃣ They're sent again. Every event has an id, and the server keeps each id once: it answers "20 duplicates", and the phone marks them sent.

Exactly-once delivery isn't something a network gives you. It's at-least-once plus deduplication.

Seen for real while taking the screenshots: relaunching the app mid-upload left "Sending 2" on the dashboard until the claim expired.

Next post, the last on TrackLite: a retry loop that ran as fast as the server failed.

🔗 Source code: link in the first comment.

At most once or at least once: which does your app need? 👇

#Flutter #Dart #FlutterDev #DistributedSystems #Reliability #SDK #Analytics #SoftwareEngineering #LearningInPublic`,
});
