import { definePost } from '../../lib/factories';

// 3 — Instants + a venue's IANA zone; three clocks, each with one job.
export default definePost({
  title: 'Three clocks, one event',
  highlightWord: 'Three clocks',
  subtitle: 'An event is two UTC instants plus its venue’s zone. Each clock answers a different question.',
  layout: 'truthTable',
  quote: 'Store the instant. Choose the clock when you tell it.',
  layoutData: {
    columns: ['the clock', 'comes from', 'decides'],
    rows: [
      { cells: ['the venue’s', 'the event’s IANA zone', 'an in-person event’s time, the agenda’s days'] },
      { cells: ['yours', 'the phone’s zone', '“Today”, online events, date filters'], highlighted: true },
      { cells: ['now', 'an injected Clock, in UTC', 'started, ended, still bookable'] },
    ],
    note: 'Midnight Code Jam, Mon 23:30 in New York, is Tue 08:30 in Lahore: Discover lists it under Tomorrow, and the card still says “Mon 11:30 PM EDT”.',
  },
  linkedInCaption: `Project 06 • Post 3/6 — Evently (Flutter)

A meetup at 18:30 in London. Your phone is in Lahore. Is it today or tomorrow?

Dart's DateTime can't even hold the question. It's either UTC or the device's zone, so "18:30 in New York" on a phone in Lahore has nowhere to live.

Evently stores an event as two UTC instants (start and end) plus the venue's IANA zone, like 'Europe/London'. The instants are the truth; the zone says how to tell it. Then three clocks, each with one job:

🏛️ The venue's clock tells an in-person event's time and the agenda's days. A Berlin conference has a "Sat 7 Nov" tab, wherever your phone is.

📱 Your clock decides "Today" and "Tomorrow", online events (you join from where you are), and the date filters.

⏱️ Now, an injected Clock in UTC, decides what has started, what has ended and what can still be booked. None of that moves when the phone changes zone.

So a New York event at 23:30 on Monday is 08:30 on Tuesday in Lahore. Discover lists it under Tomorrow; the card says "Mon 11:30 PM EDT". When the two clocks differ, the event page adds "Your time" underneath.

The demo straddles both autumn clock changes (London on 25 October, New York on 1 November), and tests pin times in four zones across both.

Next post: a ticket code that catches its own typos.

🔗 Source code: link in the first comment.

Which clock does your app show for events? 👇

#Flutter #Dart #FlutterDev #TimeZones #DateTime #MobileDevelopment #DomainModeling #Testing #LearningInPublic`,
});
