import { definePost } from '../../lib/factories';

// 6 — Freshness moves with time: a ticker as the source of the combined stream.
export default definePost({
  title: 'Stale while nobody looks',
  highlightWord: 'nobody looks',
  subtitle: 'Data ages without changing. A screen built only on database streams never notices.',
  layout: 'pitfall',
  quote: 'Time is an input. If the UI depends on it, something has to tell the UI it moved.',
  layoutData: {
    trap: {
      title: 'Status recomputed on data changes',
      body: 'Combine what’s stored, the network and the settings, and recompute whenever one of them emits.',
    },
    consequence: {
      title: '“Fresh”, forever',
      body: 'Ageing data doesn’t change, so no query emits. A screen opened while fresh would never turn stale.',
    },
    fix: {
      title: 'A minute ticker, as the source',
      body: 'MinuteTicker emits “now” each minute, first in the combineLatest. Single-subscription, so its timer stops when the screen closes.',
    },
  },
  linkedInCaption: `Project 09 • Post 6/6 — RoamReady (Flutter)

Leave RoamReady's Explore screen open overnight. In the morning, should it still say the data is fresh?

Obviously not. But a reactive UI can get this wrong in a very natural way.

🔴 The trap
The sync status combines everything it depends on: what's stored, online or offline, Simulate offline, whether a sync is running, the settings. Whenever one of those streams emits, the status is recomputed.

🟠 The consequence
Ageing data doesn't change. No row is written, so no query emits, so nothing recomputes. A screen opened while the data was fresh would say "fresh" forever, and its "2 h ago" labels would never move.

Time is an input too. It just never announces itself.

🟢 The fix
A MinuteTicker that emits "now" once a minute, as one more input to the combination. Now the screen turns stale, then expired, on its own, and the labels keep up.

Two details made it right:
→ The ticker is the source of the combineLatest, and it's a single-subscription stream. When the screen closes, the subscription is cancelled and the ticker's timer stops. A broadcast ticker would have kept its timer running after the screen was gone.
→ The ticker runs on the injected Clock, so tests move time instead of waiting for it.

That wraps Project 09. Next up: Project 10, TrackLite: an analytics SDK, built for other developers' apps.

🔗 Source code: link in the first comment.

What else does your UI depend on that never emits? 👇

#Flutter #Dart #FlutterDev #Streams #ReactiveProgramming #OfflineFirst #Caching #MobileDevelopment #LearningInPublic`,
});
