import { definePost } from '../../lib/factories';

// 2 — Units only at display: convert the exact value, then round once.
export default definePost({
  title: 'Convert first, round once',
  highlightWord: 'round once',
  subtitle: 'The app keeps Celsius and km/h. One file converts, from the exact value, then rounds.',
  layout: 'truthTable',
  quote: 'Round at the very end, and only once.',
  layoutData: {
    columns: ['stored', 'shown', 'why'],
    rows: [
      { cells: ['0.3 °C, in °F', '33°', '32.54, rounded once (round first: 32°)'], highlighted: true },
      { cells: ['21.5 °C, in °F', '71°', '70.7 (round first: 72°)'], highlighted: true },
      { cells: ['−2.5 °C', '−3°', 'half away from zero'] },
      { cells: ['−0.4 °C', '0°', 'an int has no “−0”'] },
      { cells: ['10 km/h, in mph', '6 mph', '6.21, from the exact value'] },
    ],
    note: 'Only units_format.dart converts, and an architecture test makes sure of it. Switching units re-renders; nothing reloads.',
  },
  linkedInCaption: `Project 14 • Post 2/4 — WeatherNow (Flutter)

It's 0.3 °C outside, and the user prefers Fahrenheit. What does the screen show?

If the app rounds first: 0.3 °C → 0 °C → 32 °F.
If it converts first: 0.3 °C → 32.54 °F → 33 °F.

One degree off, for no reason. And it compounds: 21.5 °C shows as 72° when rounded first, but the true value is 70.7, so 71°.

WeatherNow's rule: units are applied only for display, from the exact value, rounded once.

1️⃣ The domain keeps Celsius and km/h, as doubles, everywhere: the API's data, the Cubits, the states.

2️⃣ One file converts: core/formatting/units_format.dart. Every number on screen passes through it on its way out. An architecture test checks that nothing else converts.

3️⃣ Convert the exact value, then round, once.

4️⃣ Rounding is half away from zero: 21.5 → 22, −2.5 → −3. That's what Dart's num.round() does; no custom rounding.

5️⃣ The result is an int, and an int has no negative zero. −0.4 °C shows as "0°", never "−0°", which is a classic bug when you format a rounded double.

A bonus of converting only at the edge: switching from Metric to Imperial in Settings needs no reload. The state never changed; every screen just renders it again through the formatter.

The same function also produces the words a screen reader says ("18 degrees", "1 degree"), so the spoken and the shown value can never disagree.

Next post: deciding when it's night.

🔗 Source code: link in the first comment.

Where does your app convert units: in the data, or at the screen? 👇

#Flutter #Dart #FlutterDev #CleanCode #DomainModeling #Formatting #MobileDevelopment #Beginners #LearningInPublic`,
});
