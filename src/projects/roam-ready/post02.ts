import { definePost } from '../../lib/factories';

// 2 — The one rule: the API only writes to drift; screens only read drift.
export default definePost({
  title: 'The network never drives a screen',
  highlightWord: 'never drives',
  subtitle: 'The API updates the database. The database updates the screens. Nothing skips a step.',
  layout: 'pipeline',
  quote: 'Offline-first isn’t a cache in front of the network. It’s the network behind the database.',
  layoutData: {
    steps: [
      { label: 'FakeTravelApi', detail: '800 ms; offline, it fails at once', layer: 'network' },
      { label: 'SyncCoordinator', detail: 'the only writer: every request first, every record checked', layer: 'sync' },
      { label: 'one drift transaction', detail: 'upsert, delete what was dropped, refresh saved copies, times', layer: 'database' },
      { label: 'every screen', detail: 'watches drift streams, online or not', layer: 'UI' },
    ],
    note: 'A failure writes nothing but a log row. A screen never shows a cache that’s half old, half new.',
  },
  linkedInCaption: `Project 09 • Post 2/6 — RoamReady (Flutter)

Most apps that "support offline" are online apps with a cache bolted on. The screen calls the API; if that fails, it falls back to what it stored last time.

RoamReady turns that around. One rule:

Screens observe the local database. The API never drives a screen.

1️⃣ The fake API serves cities and places after 800 ms. Offline, it fails at once: no request, no spinner timing out.

2️⃣ SyncCoordinator is the only code that writes the server's data. It makes every request first and checks every record before touching the database.

3️⃣ Then one transaction: upsert cities and places, delete what the server dropped, refresh your saved copies, record the sync times.

4️⃣ drift notices the write, and every screen watching it updates.

What that buys:
→ Offline and online screens are the same code. There's no "fallback" path to forget to test.
→ All-or-nothing: a failed request or a damaged record writes nothing but a log entry. You never see half old, half new.
→ "Last synced" is a query on the sync log, not a value kept separately that could fall out of step.
→ Errors never hide data. A failed sync shows a banner above the cached cities, not an error screen instead of them.

One honest detail: connectivity_plus reports a transport (Wi-Fi, mobile data), not proof that the internet works. So "online" can still mean a failed sync, and the "Couldn't sync" banner covers exactly that.

Next post: when exactly does cached data become "stale"?

🔗 Source code: link in the first comment.

Is your app offline-first, or online with a cache? 👇

#Flutter #Dart #FlutterDev #OfflineFirst #drift #SingleSourceOfTruth #MobileArchitecture #SQLite #LearningInPublic`,
});
