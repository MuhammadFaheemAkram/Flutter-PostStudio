import { definePost } from '../../lib/factories';

// 2 — SDK rules vs app rules.
export default definePost({
  title: 'Code inside someone else’s app',
  highlightWord: 'someone else’s app',
  subtitle: 'The habits that are fine in an app become bugs in a library other people ship.',
  layout: 'versus',
  quote: 'An analytics SDK must never be the reason an app crashes or stutters.',
  layoutData: {
    left: {
      title: 'In an app',
      tag: 'your code, your users',
      points: ['Throw, catch, show an error', 'Add any package you like', 'Log what helps you debug'],
    },
    right: {
      title: 'In an SDK',
      tag: 'their app, their users',
      points: ['track() never throws, never waits', 'Seven dependencies, each theirs too', 'Silent, unless debugMode'],
    },
    favor: 'right',
    verdict: 'The one exception: a bad config fails fast at initialize, in development, never on a user’s phone.',
  },
  linkedInCaption: `Project 10 • Post 2/7 — TrackLite (Flutter)

When you write an app, a thrown exception is your problem. When you write an SDK, it's someone else's crash report.

TrackLite runs inside apps it knows nothing about, so it follows different rules:

1️⃣ The host never waits. track(), setUserId() and clearUser() are plain void methods: they validate, stamp, queue and return. No await, no disk, no network.

2️⃣ The host never catches. Those calls never throw. A developer's mistake at a call (an event name of 70 characters, a DateTime as a property) is refused, counted and logged in debug mode. flush() returns a FlushResult (Uploaded, Offline, Failed…) instead of throwing.

3️⃣ One exception, on purpose. A broken configuration (batchSize: 0, a blank key) makes initialize throw one ArgumentError naming every broken rule. It fails on the developer's machine, never on a user's phone.

4️⃣ Every dependency is theirs. Seven of them (drift, drift_flutter, uuid, clock, connectivity_plus, workmanager, meta), on caret ranges, never pinned. No DI container, no state management: those are the app's choices.

5️⃣ Its own storage. Events live in tracklite.sqlite, never in the app's database or its migrations.

6️⃣ Quiet by default. Without debugMode it logs nothing, and the API key is masked if the config is ever printed.

7️⃣ Nothing lost before start. Calls made before initialize finishes are kept (up to 100) and replayed with their original times.

Next post: why every public name is a promise.

🔗 Source code: link in the first comment.

What's the worst thing a third-party SDK has done to your app? 👇

#Flutter #Dart #FlutterDev #SDK #APIDesign #ErrorHandling #PackageDevelopment #SoftwareEngineering #LearningInPublic`,
});
