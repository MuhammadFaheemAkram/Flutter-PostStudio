import { definePost } from '../../lib/factories';

// 1 — The opener: a catalog from the server, progress that's yours.
export default definePost({
  title: 'DevJourney, a learning tracker',
  highlightWord: 'learning',
  subtitle: 'Roadmaps from a server, progress that stays yours, and search across all of it.',
  layout: 'projectHero',
  quote: 'What the server sends and what the user does are different data. Store them that way.',
  layoutData: {
    description:
      'Roadmaps broken into topics, progress and streaks, notes, goals, coding challenges and resources. Offline-first: a fake API delivers the catalog, everything you do stays on the device.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'A catalog sync that never touches progress',
      'Full-text search with SQLite FTS5',
      'Five tabs and a navigation drawer',
      'Daily reminders, Material You colors',
      'Notes, goals and coding challenges',
      '534 tests, 11 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 04 — DevJourney (Flutter)

DevJourney is an app for developers who are learning: follow roadmaps broken into topics, track your progress, keep notes, set goals, work through coding challenges.

Its data comes in two kinds, and almost every interesting decision in it comes from keeping them apart:
→ the catalog (roadmaps, topics, resources) comes from a server and gets updated
→ your progress, notes and bookmarks are yours, and must survive every update

The next posts, one concept each:
→ the one SQL word that would have wiped every user's progress on sync
→ full-text search with SQLite FTS5, where the index can't go stale
→ why search input is code, and how "NEAR(a b)" didn't break anything
→ the day two database triggers vanished without a single warning
→ five tabs plus a navigation drawer, in go_router

The native editions asked for a "debounced search". This one has a real search engine, inside SQLite.

🔗 Source code: link in the first comment.

How do you track what you're learning? 👇

#Flutter #Dart #FlutterDev #SQLite #OfflineFirst #MobileDevelopment #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
