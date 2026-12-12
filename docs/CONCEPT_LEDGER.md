# Concept ledger

**The hard rule: a concept is explained once in the whole series.** Each project's posts cover only what is new in that project. Check this file before writing a project, and update it after.

A concept may be *mentioned* again (a name in passing, a link back), but never explained again.

---

## Published

| Project | Posts | Concepts it owns |
|---|---:|---|
| 00 · The Motivation | 4 | The series trailer: Android done, Flutter next · why rebuild the same apps (a fixed spec makes every difference the framework) · the map of 16 projects · the quality bar (phases, 8,000+ tests, devices, write-ups). Names ideas only; explains none of them |
| 01 · Movie Explorer | 5 | The series opener (same app, third platform) · one-way data flow through the layers, errors as values (`Result`) · Cubit vs Bloc: choose by the shape of the input · Bloc event transformers: debounce + `restartable()` (no stale results) · debug vs release manifests (INTERNET only in debug) |
| 02 · ConnectHub | 8 | Auth gate owned by the router (`redirect` + `refreshListenable`, return address, open-redirect check) · session expiry: one `ApiGuard`, a late 401 can't sign out the wrong user, tokens in secure storage · optimistic updates with rollback · cursor vs offset pagination · tested drift migrations (`make-migrations`, every upgrade path) · idempotent retries with client-made ids, ordered sends · an accessibility tour as a test, stacking past 130 % text |
| 03 · SpendWise | 6 | Derived, never stored (no balance column; every figure a query) · money as integer minor units in an extension type · a day, not a moment (`CalendarDate`) · totals in SQL and the ON-vs-WHERE trap in a LEFT JOIN · recurring transactions exactly once, without a scheduler |
| 04 · DevJourney | 6 | The server's catalog kept apart from the user's progress (`INSERT OR REPLACE` would cascade; upsert instead) · FTS5 kept in sync by triggers · search input is code (quoting FTS5 queries) · drift silently dropping triggers, found by a probe · tabs plus a drawer with go_router |
| 05 · Momentum | 6 | Schedule-aware streaks · achievements as pure rules, each unlock a dated row · notifications as a plan, applied as a diff · "mark done" from a notification in a background isolate · text dates that sort only to the millisecond |
| 06 · Evently | 6 | Server-confirmed writes (the opposite of 02's optimistic likes) · instants plus a venue's IANA zone: three clocks, one job each · a check character (Luhn mod N) on ticket codes · the bug a fixed test clock hid · mutation testing by hand, every phase |
| 07 · Clean Starter | 6 | The stack, package by package (the pubspec) · three models per record, with mappers that check · one-time effects as a serial in the state · limits counted in grapheme clusters (`characters`) · a template checked on fresh copies: rename and strip, and the guide it failed |
| 08 · ModularHub | 7 | A pub workspace of 16 packages · a one-way package graph · boundaries enforced by the analyzer and a dependency checker · a navigation contract (features never import each other) · contract tests that keep fakes honest · one injectable micro-package module per package · when not to modularize. Mentions `lib/src` privacy only (10 owns the public API) |
| 09 · RoamReady | 6 | Offline-first: the network never drives a screen; one writer, all-or-nothing sync · a cache policy with defined edges (Empty / Fresh / Stale / Expired, half-open) · single-flight work by sharing a Future, and the `whenComplete` self-wait trap · user data as copies, no foreign key to the cache · time as a UI input (a ticker as the stream's source) |
| 10 · TrackLite | 7 | Writing an SDK: never throw at or block the host, every dependency is theirs, fail fast only on config · the public API as a promise (`show` exports, `@internal`, a test over every name) · a persistent, claimed event queue · the failure's kind decides the batch (backoff, pause, fail) · at-least-once plus dedup by id, claims that expire · a retry timer armed for a past time loops |
| 11 · FlagKit | 7 | An ordered evaluation (override → kill switch → targeting → rollout), each read explained · deterministic rollouts: FNV-1a of "key:unit", never `hashCode`, monotonic · targeting by kind that fails closed · expired flags still served ("status decides effort, never answers") · flag keys and defaults in one file, behind the app's own port, kept there by a test · conditional fetches need honest versions. SDK rules and the public API are 10's: mentions only |
| 12 · ConnectHub Riverpod | 6 | The same app, another state library (02's features held still) · DI as a provider graph vs a service locator · lifetimes by listeners: auto-dispose, families, justified keepAlive · debounce through disposal (a family per query, a never-completing wait) · Riverpod 3 keeps old dependencies until a rebuild completes · an honest Bloc vs Riverpod trade-off table |
| 13 · NoteMind | 5 | A streamed answer with one owner · `async*` generators: lazy, single-subscription, cancelled at the next `yield`, `finally` · Generate, Retry and Stop as one restartable "run" (Stop = restart with nothing to do), Save as a separate droppable family · deltas, not snapshots, and chunks that join back exactly · streaming and screen readers: one announcement, not a live region. `restartable()` itself is 01's |
| 14 · WeatherNow | 4 | The entry-level loop, done right (14 rules) · units only at display: convert the exact value, round once, no "−0" · day and night from sunrise and sunset, half-open, in the city's minutes · contrast as a test: WCAG AA against both ends of every gradient; temperatures read as words |

---

## Reserved (planned, from each repo's focus)

Tentative: confirmed when the project is written. The notes say what to steer around.

| Project | Its own concepts | Steer around |
|---|---|---|
| 15 · CryptoTracker | Stream operators as screens: `combineLatest`, `switchMap`, `scan` | Not debounce (01); not "streams combined with `ref.watch`" (12, in passing) or deltas vs snapshots (13) |
| 16 · PhotoGallery | The event loop and isolates for CPU work; cancellation tokens; a bounded pool; reference-counted shared jobs | Not the OS-started background isolate or a database shared across isolates (05); shared jobs only from the reference-counting and cancellation angle, not "join the running Future" (09); not `async*` cancellation at `yield` (13) |

Still unassigned: CI. Mutation testing and the limits of a fixed test clock went to 06; later projects may mention their mutation counts, not explain them again.

Also taken, so steer around them later: hashing for stable buckets and fail-closed rules (11); provider lifetimes and disposal (12); `async*` cancellation and streaming deltas (13); WCAG contrast math (14); Futures shared between callers and `whenComplete` (09); exponential backoff and at-least-once delivery (10); `connectivity_plus` as transport, not proof (09, in passing); notification plans + diffs and background isolates (05); `INSERT OR REPLACE` vs upsert (04); joins over the user's rows (04's catalog/user split); `Stream` settling/debounce of writes (05, in passing).
