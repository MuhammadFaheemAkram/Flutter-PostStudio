# Concept ledger

**The hard rule: a concept is explained once in the whole series.** Each project's posts cover only what is new in that project. Check this file before writing a project, and update it after.

A concept may be *mentioned* again (a name in passing, a link back), but never explained again.

---

## Published

| Project | Posts | Concepts it owns |
|---|---:|---|
| 01 · Movie Explorer | 5 | The series opener (same app, third platform) · one-way data flow through the layers, errors as values (`Result`) · Cubit vs Bloc: choose by the shape of the input · Bloc event transformers: debounce + `restartable()` (no stale results) · debug vs release manifests (INTERNET only in debug) |
| 02 · ConnectHub | 8 | Auth gate owned by the router (`redirect` + `refreshListenable`, return address, open-redirect check) · session expiry: one `ApiGuard`, a late 401 can't sign out the wrong user, tokens in secure storage · optimistic updates with rollback · cursor vs offset pagination · tested drift migrations (`make-migrations`, every upgrade path) · idempotent retries with client-made ids, ordered sends · an accessibility tour as a test, stacking past 130 % text |

---

## Reserved (planned, from each repo's focus)

Tentative: confirmed when the project is written. The notes say what to steer around.

| Project | Its own concepts | Steer around |
|---|---|---|
| 07 · FlutterCleanStarter | The stack, package by package (the pubspec); folder structure; a template you can rename and strip, checked | |
| 08 · ModularHub | A pub workspace of 16 packages; boundaries the compiler enforces; a dependency checker | Not folder structure (07) |
| 09 · RoamReady | Single source of truth; an explicit cache policy (Fresh / Stale / Expired / Empty); single-flight, all-or-nothing sync | Not cursor paging (02) |
| 10 · TrackLite | Designing an SDK: the public API as a promise; a persistent event queue; batching, retries with backoff | Not idempotency (02) unless the angle is new |
| 11 · FlagKit | Typed flag reads that never fail; deterministic percentage rollouts; targeting rules | |
| 12 · ConnectHub Riverpod | Providers as the dependency graph (no service locator); `AsyncValue`; families and auto-dispose; the same app, another state library | Not the features (02): only what Riverpod changes |
| 13 · NoteMind | A streamed answer with exactly one owner: stop, replace, retry | |
| 14 · WeatherNow | Units converted only for display; night from sunrise and sunset | Not time zones (06 owns instants + zones: at most a mention); not "a slow response never wins" (01); not accessibility tours (02) |
| 15 · CryptoTracker | Stream operators as screens: `combineLatest`, `switchMap`, `scan` | Not debounce (01) |
| 16 · PhotoGallery | The event loop and isolates for CPU work; cancellation tokens; a bounded pool; reference-counted shared jobs | Not the OS-started background isolate or a database shared across isolates (05) |

Still unassigned: CI. Mutation testing and the limits of a fixed test clock went to 06; later projects may mention their mutation counts, not explain them again.

Also taken, so steer around them later: notification plans + diffs and background isolates (05); `INSERT OR REPLACE` vs upsert (04); joins over the user's rows (04's catalog/user split); `Stream` settling/debounce of writes (05, in passing).
