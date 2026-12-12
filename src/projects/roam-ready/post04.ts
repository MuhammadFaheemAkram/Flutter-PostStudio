import { definePost } from '../../lib/factories';

// 4 — Single-flight sync with a shared Future, and the whenComplete trap.
export default definePost({
  title: 'Two taps, one sync',
  highlightWord: 'one sync',
  subtitle: 'A sync asked for while one runs joins it: one shared Future.',
  layout: 'code',
  quote: 'Don’t start the same work twice. Hand out the Future you already have.',
  layoutData: {
    language: 'dart',
    filename: 'sync_coordinator.dart · simplified',
    code: [
      'Future<Result<SyncReport>>? _catalogRun;',
      'final _placesRuns = <String, Future<Result<int>>>{};',
      'Future<Result<SyncReport>> syncAll(SyncTrigger trigger) =>',
      '    _catalogRun ??= _tracked(_syncAll(trigger))',
      '        .whenComplete(() => _catalogRun = null);',
      'Future<Result<int>> refreshPlaces(String cityId, SyncTrigger t) =>',
      '    _placesRuns[cityId] ??= _tracked(_refreshPlaces(cityId, t))',
      '        .whenComplete(() {',
      '          // A block, not `=> remove(…)`: remove returns',
      '          // this very future, and whenComplete would',
      '          // wait for it, forever.',
      '          _placesRuns.remove(cityId);',
      '        });',
    ].join('\n'),
    highlightLines: [4, 9],
    notes: [
      'Running? Return the same Future. Idle? Start one, and forget it when it ends.',
      'remove() returns the removed value: this Future. whenComplete waits for it. Deadlock.',
    ],
  },
  linkedInCaption: `Project 09 • Post 4/6 — RoamReady (Flutter)

The app resumes and starts an auto sync. You pull to refresh. Two syncs, two sets of requests, two transactions racing to write the same rows?

No: one. RoamReady's sync is single-flight.

The trick is small. The coordinator keeps the Future of the sync that's running:
→ syncAll() does _catalogRun ??= start(): if a sync is running, you get its Future; if not, one starts
→ whenComplete clears it, so the next call starts fresh
→ a city's places get the same treatment, one Future per city

So a pull during an auto sync, a double tap, or a city screen and its places screen both fetching a never-synced city: one request, one write, one log entry, and every caller gets the same result.

And the trap, found by a test that hung.

For the per-city map, the obvious cleanup is .whenComplete(() => _placesRuns.remove(cityId)).

But Map.remove returns the removed value, which is this very Future. An arrow function returns it, and whenComplete waits for a Future returned by its callback. So the Future waits for itself to complete. Forever.

The fix is a block body: { _placesRuns.remove(cityId); }. Same line, no return value, no deadlock. The comment stays in the code so nobody "simplifies" it back.

Next post: why your saved places aren't linked to the cache.

🔗 Source code: link in the first comment.

Have you been bitten by an arrow function's return value? 👇

#Flutter #Dart #FlutterDev #AsyncProgramming #Futures #Concurrency #OfflineFirst #Debugging #LearningInPublic`,
});
