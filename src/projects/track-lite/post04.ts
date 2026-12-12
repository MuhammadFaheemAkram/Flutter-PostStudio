import { definePost } from '../../lib/factories';

// 4 — The persistent event queue: stored first, uploaded in claimed batches.
export default definePost({
  title: 'Stored before anything else',
  highlightWord: 'Stored',
  subtitle: 'An event is on disk before it’s anywhere else, and leaves only when the server accepts it.',
  layout: 'pipeline',
  quote: 'Write it down first. Then try to send it.',
  layoutData: {
    steps: [
      { label: 'track()', detail: 'validates, stamps, queues; returns at once', layer: 'host' },
      { label: 'the write queue', detail: 'a frame’s calls: one transaction, in call order', layer: 'SDK' },
      { label: 'tracklite.sqlite', detail: 'its own file; oldest unsent dropped past 10,000, counted', layer: 'storage' },
      { label: 'claim a batch', detail: 'pending → sending in one statement: never sent twice at once', layer: 'upload' },
      { label: 'settle', detail: 'sent, or whatever the error says', layer: 'upload' },
    ],
    note: 'Uploads start on their own: every 30 s, on a full batch of 20, going to the background, on reconnect, when a retry is due.',
  },
  linkedInCaption: `Project 10 • Post 4/7 — TrackLite (Flutter)

The simplest analytics SDK calls the server inside track(). Then the phone is offline, or the app is killed mid-request, and the event is gone. Nobody ever notices, because nobody sees what never arrived.

TrackLite's rule: an event is written to its own database before anything else happens, and nothing is deleted until the server has accepted it.

1️⃣ track() validates and stamps the event (a UUID, the time in UTC, the identity at the moment of the call), queues it and returns. The host never waits.

2️⃣ A write queue drains in a microtask, after the current frame's code: a burst of 100 track() calls in one frame is one transaction, in call order, not 100 writes.

3️⃣ The events land in tracklite.sqlite. Past 10,000 unsent, the oldest are dropped and counted: an SDK must not fill someone's disk because a server is down for a month.

4️⃣ An upload claims a batch with one SQL UPDATE: pending → sending, with a token. A second uploader (another trigger, or the background task) running the same statement gets the next events, never these.

5️⃣ Then it settles: sent, or whatever the error decides (next post).

Order is the insertion sequence, never the timestamp: two events can share a millisecond, and a phone's clock can move backwards.

And the app never has to call flush(). Uploads start every 30 seconds in the foreground, on a full batch of 20, when the app goes to the background (its last chance), on reconnect, and when a retry is due.

Next post: not every failure is a retry.

🔗 Source code: link in the first comment.

Fire-and-forget, or queue-first: what does your analytics do? 👇

#Flutter #Dart #FlutterDev #SDK #Analytics #OfflineFirst #SQLite #drift #LearningInPublic`,
});
