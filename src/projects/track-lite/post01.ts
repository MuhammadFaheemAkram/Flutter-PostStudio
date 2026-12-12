import { definePost } from '../../lib/factories';

// 1 — The opener: an SDK, written for other developers.
export default definePost({
  title: 'TrackLite, an SDK, not an app',
  highlightWord: 'an SDK',
  subtitle: 'A small analytics SDK for Flutter apps: written for other developers, living inside their apps.',
  layout: 'projectHero',
  quote: 'An app is written for its users. An SDK is written for other developers.',
  layoutData: {
    description:
      'track(), flush(), a user id: the shape of Firebase Analytics or Mixpanel, small enough to read. Plus a sample shop app that integrates it, and a debug dashboard.',
    editions: [
      { platform: 'Android', stack: 'Kotlin library' },
      { platform: 'iOS', stack: 'Swift package' },
      { platform: 'Flutter', stack: 'a Dart package', current: true },
    ],
    features: [
      'Six everyday calls, nothing more',
      'Stored before anything else happens',
      'Uploads in batches, claimed atomically',
      'Backoff that depends on the error',
      'At least once: never lost',
      '389 tests, 236 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 10 — TrackLite (Flutter)

Every project so far has been an app. This one is a library that lives inside someone else's app.

TrackLite is a small analytics SDK for Flutter: track events, identify users, upload in batches. Think of a simplified Firebase Analytics, Mixpanel or PostHog SDK, small enough to read end to end. Next to it, a sample shop app integrates it, with a debug dashboard showing the queue live.

Writing for other developers changes the rules:
→ the public API is a promise: once someone uses a name, changing it breaks their app
→ every dependency you add becomes theirs
→ a crash in your code is a crash in their app
→ a lost event is invisible: nobody sees what never arrived

The SDK keeps one rule above all: an event is written to its own database before anything else happens, and nothing is deleted until the server has accepted it.

The next posts:
→ code that runs inside someone else's app
→ every public name as a promise
→ the event's path from track() to the server
→ failures that decide what happens to a batch
→ at least once, never lost
→ a retry loop that ran at full speed

🔗 Source code: link in the first comment.

Have you ever built a library for other developers? What surprised you? 👇

#Flutter #Dart #FlutterDev #SDK #Analytics #APIDesign #PackageDevelopment #OpenSource #LearningInPublic`,
});
