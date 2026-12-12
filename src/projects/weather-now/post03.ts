import { definePost } from '../../lib/factories';

// 3 — Day and night from the city's sunrise and sunset, in its local time.
export default definePost({
  title: 'Night comes from the sun',
  highlightWord: 'from the sun',
  subtitle: 'Not from the phone’s clock: from the city’s sunrise and sunset, in the city’s time.',
  layout: 'truthTable',
  quote: 'Night isn’t 6 PM. It’s whenever the sun says.',
  layoutData: {
    columns: ['Tokyo, local time', 'day?', 'the sky'],
    rows: [
      { cells: ['05:07', 'no: before sunrise', 'a clear night, with a moon'] },
      { cells: ['06:15, sunrise', 'yes: sunrise counts as day', 'a clear day'], highlighted: true },
      { cells: ['16:30', 'yes', 'a clear day'] },
      { cells: ['16:31, sunset', 'no: sunset is night', 'a clear night'], highlighted: true },
      { cells: ['rain, after sunset', 'no', 'rain: the same by day and night'] },
    ],
    note: 'Sunrise 06:15, sunset 16:31, from the seed. Day is [sunrise, sunset), compared in the city’s own minutes.',
  },
  linkedInCaption: `Project 14 • Post 3/4 — WeatherNow (Flutter)

When does a weather app switch to its night look?

The quick answers are all wrong somewhere:
→ "After 6 PM": in Tokyo in November, the sun sets at 16:31. In summer in the north, it's light at 10 PM.
→ "When the phone's clock says night": a phone in London has no idea it's 5 AM in Tokyo.

WeatherNow's rule: day and night come from the city's sunrise and sunset, in the city's local time.

Each hour in the forecast carries its own isDay, which the (fake) API computes for the city:
→ the city's wall time, in minutes since midnight
→ day from sunrise (inclusive) to sunset (exclusive)
→ so 06:15 in Tokyo is day, and 16:31 is already night

Then the sky follows:
→ Clear splits into a clear day and a clear night (with a moon).
→ Cloudy, rain, snow and storm look the same by day and night. A test checks both sides of that rule.
→ The night sky is darker than the day sky in the light theme too. A test compares their luminance.

The tests sit on the edges: the minute before sunrise, sunrise itself, the minute before sunset, sunset itself.

And because the screen shows a clock ("Tokyo, 5:07 AM"), it rebuilds on the minute from an injected clock, so tests can fix the time and walk it past the boundaries.

(The time-zone side of this, instants versus a city's wall time, was Project 06's story. Here it's only the sun.)

Next post, the last on WeatherNow: proving that text is readable on every sky.

🔗 Source code: link in the first comment.

How does your app decide it's night? 👇

#Flutter #Dart #FlutterDev #UIDesign #DarkMode #DateTime #Testing #MobileDevelopment #LearningInPublic`,
});
