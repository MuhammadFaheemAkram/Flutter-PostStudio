import { definePost } from '../../lib/factories';

// 1 — The opener: the same app, its third platform.
export default definePost({
  title: 'Movie Explorer, now in Flutter',
  highlightWord: 'Flutter',
  subtitle: 'The app I built on Android and iOS, rebuilt to learn how Flutter wants it done.',
  layout: 'projectHero',
  quote: 'Rebuild the same app on a new platform, and you see what the platform really believes.',
  layoutData: {
    description:
      'Trending, search, details, offline favorites and settings on a fake API. Same features as before; every architectural decision made again.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Trending grid with pull-to-refresh',
      'Search that cancels stale queries',
      'Favorites offline, in drift',
      'Light, dark and system themes',
      'A back stack for every tab',
      '160 tests and CI',
    ],
  },
  linkedInCaption: `🚀 Project 01 — Movie Explorer (Flutter)

I've built this exact app twice already: once in Kotlin + Jetpack Compose, once in Swift + SwiftUI.

Now it's Flutter's turn.

Why build the same app a third time?

Because when the features are fixed, the only thing left to look at is the architecture. Every decision has to be made again, the way the new framework wants it. That's where the learning is.

The app is deliberately simple:
→ trending movies, search, details, favorites, settings
→ a fake API (no key, no backend), so the focus stays on structure

Under the hood: Cubits and a Bloc, the repository pattern with use cases, get_it + injectable, drift, typed go_router, freezed, and 160 tests.

In the next four posts I'll cover what this project taught me first:
→ how data moves through the layers
→ when a Bloc beats a Cubit
→ a search that can't show stale results
→ the bug that only existed in the release build

Every later project in this series gets its own new concept. No repeats.

🔗 Source code: link in the first comment.

If you build for more than one platform: which one changed how you think about architecture the most? 👇

#Flutter #Dart #FlutterDev #MobileDevelopment #SoftwareArchitecture #CleanArchitecture #CrossPlatform #OpenSource #LearningInPublic`,
});
