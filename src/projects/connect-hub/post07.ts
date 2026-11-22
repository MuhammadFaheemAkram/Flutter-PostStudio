import { definePost } from '../../lib/factories';

// 7 — Chat: the id is made on the phone, so a retry can't double-post.
export default definePost({
  title: 'A retry can’t post twice',
  highlightWord: 'twice',
  subtitle: 'The message id is made on the phone, and the server keeps it.',
  layout: 'sequence',
  quote: 'Make the retry safe, and you can let the user retry anything.',
  layoutData: {
    actors: ['Chat', 'Repository', 'Server'],
    steps: [
      { from: 'Chat', to: 'Repository', label: 'send “On my way”' },
      { from: 'Repository', to: 'Repository', label: 'row m-42', detail: 'shown at once: “Sending…”' },
      { from: 'Repository', to: 'Server', label: 'POST m-42' },
      { from: 'Server', to: 'Repository', label: 'stored, but the answer is lost', tone: 'fail' },
      { from: 'Repository', to: 'Chat', label: '“Not sent · Tap to retry”', tone: 'fail' },
      { from: 'Chat', to: 'Repository', label: 'retry' },
      { from: 'Repository', to: 'Server', label: 'POST m-42, again' },
      { from: 'Server', to: 'Repository', label: 'already have m-42: here it is', tone: 'ok' },
    ],
    note: 'Sends go one at a time, under a lock, so messages reach the server in the order they were written.',
  },
  linkedInCaption: `Project 02 • Post 7/8 — ConnectHub (Flutter)

The scariest bug in a chat isn't a message that fails. It's a message that fails, gets retried, and shows up twice.

How it happens:
→ the app sends a message
→ the server stores it
→ the answer never makes it back (bad network, timeout)
→ the app shows "Not sent", the user taps Retry
→ a naive retry creates a second message

ConnectHub makes that impossible with one decision: the message id is created on the phone, not on the server.

1️⃣ You tap Send. A local row with id m-42 is written at once, so the message appears immediately with "Sending…".
2️⃣ The request carries m-42.
3️⃣ If the answer is lost, the row becomes "Not sent · Tap to retry".
4️⃣ The retry sends m-42 again. The server recognizes the id and returns the message it already has.

One message, however many times the network fails. The retry is safe, so the app can offer it freely.

Ordering gets the same care: sends run one at a time, under a lock, so messages reach the server in the order you wrote them, even if you send three quickly.

Next post, the last on ConnectHub: a test that visits every screen, and the five bugs it found.

🔗 Source code: link in the first comment.

Client-generated ids or server-generated: which do you prefer, and why? 👇

#Flutter #Dart #FlutterDev #Idempotency #Messaging #APIDesign #DistributedSystems #MobileDevelopment #LearningInPublic`,
});
