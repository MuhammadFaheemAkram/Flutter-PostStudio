import { definePost } from '../../lib/factories';

// 1 — The opener: the fundamentals, done right.
export default definePost({
  title: 'WeatherNow, the basics done right',
  highlightWord: 'done right',
  subtitle: 'The entry-level project: one screen, one loop, and the details beginners usually miss.',
  layout: 'projectHero',
  quote: 'Simple apps are where the small mistakes hide in plain sight.',
  layoutData: {
    description:
      'Current weather, the next 24 hours and 7 days for a few saved cities. An API, a repository, a Cubit: loading, loaded, empty or error. Fourteen correctness rules, each with tests.',
    editions: [
      { platform: 'Android', stack: 'Compose · StateFlow' },
      { platform: 'iOS', stack: 'SwiftUI · @Observable' },
      { platform: 'Flutter', stack: 'Cubits · Material 3', current: true },
    ],
    features: [
      'Units converted only for display',
      'Rounded once, never “−0°”',
      'Night from the city’s sunrise and sunset',
      'Readable text on every sky, tested',
      'Temperatures read aloud as words',
      '295 tests, 96 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 14 — WeatherNow (Flutter)

After an SDK, a streaming assistant and two state libraries, a weather app. On purpose.

WeatherNow is the series' entry-level project: the loop every app starts with. One screen loads data from an API, through a repository, into a Cubit, and shows loading, loaded, empty or error.

That loop is easy to make work, and easy to get slightly wrong in ways nobody notices for months. So around it, the app sets out 14 correctness rules, each with tests. A few:
→ pull to refresh keeps the data on screen
→ units convert only for display, from the exact value, rounded once
→ a city's hours are the city's own, not the phone's
→ night looks like night, from the city's sunrise and sunset
→ temperatures are read aloud as words, and text stays readable on every sky
→ no network permission in the release build (the weather is simulated, from bundled JSON)

The next posts go into the ones beginners get wrong most often:
→ converting and rounding numbers
→ deciding when it's night
→ proving that text is readable on a gradient

No database, on purpose: the saved cities are a short list of ids, which preferences hold well. Choosing not to add something is part of doing the basics right.

It's the Flutter counterpart of the Android edition (Compose, StateFlow) and the iOS one (SwiftUI, @Observable).

🔗 Source code: link in the first comment.

What's a "basic" bug you still see in shipped apps? 👇

#Flutter #Dart #FlutterDev #Bloc #MobileDevelopment #CleanCode #Beginners #Accessibility #LearningInPublic`,
});
