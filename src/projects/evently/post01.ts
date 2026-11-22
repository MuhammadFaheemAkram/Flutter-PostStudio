import { definePost } from '../../lib/factories';

// 1 — The opener: events in four cities, told on the right clock.
export default definePost({
  title: 'Evently, events on local time',
  highlightWord: 'local time',
  subtitle: 'Discover events, book a ticket, and read every time on the clock it belongs to.',
  layout: 'projectHero',
  quote: 'An event happens at one moment everywhere, and is told on one place’s clock.',
  layoutData: {
    description:
      'Events in four cities and online: discover, search, RSVP, tickets with a QR, agendas, reminders, and alerts when an event moves.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Tickets only when the server says yes',
      'Venue time, with “Your time” below',
      'Codes that catch a mistyped character',
      'Works offline, from a drift cache',
      '900 tests, 175 bugs planted on purpose',
      'Every screen at 200 % text',
    ],
  },
  linkedInCaption: `🚀 Project 06 — Evently (Flutter)

A meetup in London at 18:30. You're in Lahore. Which time should the app show you?

Both, it turns out, and that's only one of the decisions inside an events app.

Evently is an event discovery and RSVP app: 25 events across London, Berlin, New York and Lahore, some online. Discover, search with filters, save, book a ticket, carry a QR code, browse an agenda, follow organizers, and get alerted when an event you're going to moves or is cancelled.

What's new in this one:

→ a ticket appears only after the server confirms it (no optimistic UI, on purpose)
→ every time is told on one of three clocks
→ ticket codes that catch a typo before any lookup
→ a bug that only existed because the test clock never moved
→ 175 bugs planted on purpose, to prove the 900 tests can fail

Eight phases, each checked on an iPhone simulator, with notifications, the background worker and a release build also run on an Android 16 emulator.

🔗 Source code: link in the first comment.

What's the most confusing event time you've seen in an app? 👇

#Flutter #Dart #FlutterDev #MobileDevelopment #EventApp #TimeZones #OfflineFirst #OpenSource #LearningInPublic`,
});
