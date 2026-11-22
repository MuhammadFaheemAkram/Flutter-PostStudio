import { definePost } from '../../lib/factories';

// 1 — The opener: this time, the app talks to a server.
export default definePost({
  title: 'ConnectHub, a social app',
  highlightWord: 'social',
  subtitle: 'Feed, comments, search, profiles, chat and notifications, all talking to a fake server.',
  layout: 'projectHero',
  quote: 'The interesting part of a social app isn’t the feed. It’s every way the server can say no.',
  layoutData: {
    description:
      'A LinkedIn-style app with a feed and messaging. The server is fake and in memory, but it behaves like a real one: latency, expired tokens, refusals, a realtime channel.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'A sign-in gate the router owns',
      'An offline-first feed, paged by cursor',
      'Likes that land before the server answers',
      'Comments, bookmarks, search, profiles',
      'A realtime chat with typing',
      '737 tests and an accessibility tour',
    ],
  },
  linkedInCaption: `🚀 Project 02 — ConnectHub (Flutter)

Movie Explorer only read from a fake API. ConnectHub has to talk to one.

It's a LinkedIn-style social app: a feed, comments, search, profiles, a chat and notifications. Like before, the backend is fake (in memory, no keys), but this time it behaves like a real server:
→ every request takes time
→ tokens expire
→ requests get refused
→ the other person in a chat replies, and types first

That changes the questions completely. Not "how do I show a list?", but "what does the app do when the server says no?".

Over the next seven posts, one concept each:
→ a sign-in gate that no screen has to think about
→ what happens when a token expires mid-request
→ likes that land before the server answers, and roll back when it refuses
→ why the feed pages by cursor, not by page number
→ growing a database four times without losing a row
→ a chat retry that can never post a message twice
→ the accessibility test that found real bugs

It's the biggest project in the series so far: 7 phases and 737 tests.

🔗 Source code: link in the first comment.

What's the hardest part of building against a real backend, in your experience? 👇

#Flutter #Dart #FlutterDev #MobileDevelopment #SoftwareArchitecture #APIDesign #OfflineFirst #OpenSource #LearningInPublic`,
});
