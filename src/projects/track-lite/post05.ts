import { definePost } from '../../lib/factories';

// 5 — The error table: the kind of failure decides the batch's fate.
export default definePost({
  title: 'Not every failure is a retry',
  highlightWord: 'a retry',
  subtitle: 'The transport says why an upload failed. The reason decides what happens to the events.',
  layout: 'truthTable',
  quote: 'Count only the failures that say something about the request.',
  layoutData: {
    columns: ['the failure', 'the events', 'attempt counted?'],
    rows: [
      { cells: ['unreachable: a tunnel, a timeout', 'back to pending', 'no'] },
      { cells: ['5xx: the server struggles', 'wait 1, 2, 4… min (max 1 h)', 'yes'], highlighted: true },
      { cells: ['401: the key is rejected', 'pending; auto uploads pause', 'no'] },
      { cells: ['400: the batch is refused', 'failed, kept with the reason', '—'], highlighted: true },
    ],
    note: 'Past maxRetries (5), an event is failed and kept, never deleted. retryFailed() puts it back as new.',
  },
  linkedInCaption: `Project 10 • Post 5/7 — TrackLite (Flutter)

"If the upload fails, retry with backoff." It sounds complete. It isn't, because failures aren't all the same.

TrackLite's transport reports why an upload failed, and the reason decides what happens to the batch:

📶 Unreachable (no route, DNS, a timeout). Back to pending, and the attempt is not counted. The server never saw the batch. If network blips counted, five tunnels on a train would kill events nothing was wrong with.

🔥 A server error (5xx). The attempt counts, and the events wait: 1, 2, 4, 8… minutes, capped at an hour. Per event, so one that failed three times waits longer than one that failed once. Past 5 attempts, it's marked failed.

🔑 A rejected key (401). It's about the key, not the events: every upload would fail the same way. Automatic uploads pause until the next initialize; the events wait, uncounted.

🚫 A refused batch (400). It's about the events: sending them again would be refused again. They're marked failed at once, kept with the server's reason, so a developer can see what to fix.

Every run stops at the first failure: a struggling server isn't sent more.

Two details:
→ Exponential backoff means that when a server struggles, every phone backs off further each time, instead of a flood that keeps it down.
→ The delay stops doubling once past the cap. Doubling a Duration 62 times would overflow a 64-bit int.

"Failed" is a dead end, but not a grave: failed events are kept, counted on the dashboard, and retryFailed() puts them back as new.

Next post: what happens when the app dies mid-upload.

🔗 Source code: link in the first comment.

Does your retry logic know why it's retrying? 👇

#Flutter #Dart #FlutterDev #RetryStrategy #ExponentialBackoff #Resilience #SDK #Networking #LearningInPublic`,
});
