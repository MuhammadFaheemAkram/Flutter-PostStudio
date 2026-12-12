import { definePost } from '../../lib/factories';

// 1 — The opener: offline-first, done properly.
export default definePost({
  title: 'RoamReady, built for no signal',
  highlightWord: 'no signal',
  subtitle: 'An offline-first travel guide that keeps working without a connection, and says how fresh its data is.',
  layout: 'projectHero',
  quote: '“Works offline” is easy to claim and hard to get right.',
  layoutData: {
    description:
      'Browse cities and places, save the ones you like, plan trips, and keep using all of it in a tunnel, on a plane, or abroad without data.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Every screen reads the local database',
      'Fresh, Stale, Expired: with real edges',
      'A sync that’s all-or-nothing',
      'One banner that never hides your data',
      'Saved places that outlive the cache',
      '580 tests, 145 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 09 — RoamReady (Flutter)

A travel app is used exactly where connections are worst: in a tunnel, on a plane, abroad without a data plan. So "works offline" can't be a feature you add later.

RoamReady is an offline-first travel guide. Browse cities and places, save the ones you like, plan trips with drag-to-reorder stops, and keep using all of it with no connection at all.

Plenty of apps claim offline support. This one is built to show the parts that make it real:

→ the network never drives a screen; it only updates the database
→ Fresh, Stale and Expired, with boundaries that are actually defined
→ a sync that's all-or-nothing, and shared when two things ask at once
→ your saved places and trips, which outlive the cache
→ data that turns stale while nobody touches it

Plus a Sync Center that tells the truth: online or offline and why, how old the data is and the rule behind it, every sync in a log, and a Simulate offline switch the whole app obeys.

🔗 Source code: link in the first comment.

What's the worst offline experience you've had in an app? 👇

#Flutter #Dart #FlutterDev #OfflineFirst #MobileArchitecture #drift #SQLite #MobileDevelopment #LearningInPublic`,
});
