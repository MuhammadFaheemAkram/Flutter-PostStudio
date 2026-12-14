import { definePost } from '../../lib/factories';

// 1 — The announcement: the Android and iOS series are done, the Flutter edition starts.
export default definePost({
  title: 'Android and iOS done. Flutter next.',
  highlightWord: 'Flutter next.',
  subtitle: 'The same 16 apps, built again from the same specs, in the framework I know best.',
  layout: 'projectHero',
  quote: 'Finishing a series is the best reason to start the next one.',
  layoutData: {
    description:
      'Sixteen apps, from a movie browser to an analytics SDK. Same features and specs as the Android and iOS editions, a fake backend, one Flutter codebase.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      '16 open-source apps, one at a time',
      'One new idea per post, never repeated',
      'The “why” behind every decision',
      'Each app run on iOS and Android',
      '8,000+ tests across the series',
      'Offline, slow and failing networks',
    ],
  },
  linkedInCaption: `🚀 Project 00 — Modern Flutter in Practice

The Android and iOS series are done. Starting today: the Flutter edition.

Over the past months I built 16 apps twice, in Kotlin with Jetpack Compose and in Swift with SwiftUI, and shared what I learned, one concept at a time. Thank you to everyone who read, commented and pushed back. It made the work better.

Now the same 16 apps, from the same specs, in a third framework: Flutter.

Same features. Same fake backend. Same rules: a budget still has to add up, a streak still has to survive a rest day, a ticket still needs the server's yes. What changes is the framework, and that's exactly what makes it interesting.

What to expect:
→ 16 open-source apps, posted one project at a time
→ one new idea per post, and no idea explained twice
→ the "why" behind each decision, not only the "how"
→ every app runs on Android and iOS from one codebase
→ code in every repo, linked in the first comment

Before the first app, three short posts: why rebuild apps I've already built, what the 16 projects cover, and the bar every one of them had to clear.

Project 01 starts right after.

🔗 The Android and iOS series, and all repos: link in the first comment.

Which of the 16 apps are you most curious to see in Flutter? 👇

#Flutter #Dart #FlutterDev #MobileDevelopment #AndroidDev #iOSDev #CrossPlatform #OpenSource #LearningInPublic`,
});
