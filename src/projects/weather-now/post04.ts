import { definePost } from '../../lib/factories';

// 4 — Contrast as a test: WCAG AA on both ends of every gradient.
export default definePost({
  title: 'Readable on every sky, proven',
  highlightWord: 'proven',
  subtitle: 'Text sits on a gradient. A test checks both ends of it.',
  layout: 'code',
  quote: 'Don’t eyeball contrast. Compute it.',
  layoutData: {
    language: 'dart',
    filename: 'weather_backdrop_test.dart · simplified',
    code: [
      'double contrast(Color a, Color b) {',
      '  final (x, y) = (a.computeLuminance(), b.computeLuminance());',
      '  return (max(x, y) + 0.05) / (min(x, y) + 0.05);',
      '}',
      '// text on every backdrop meets AA (4.5:1)',
      '// for every Brightness, for every WeatherScene:',
      "test('${brightness.name} ${scene.name}', () {",
      '  final c = WeatherBackdropColors.of(scene, brightness);',
      '  for (final end in [c.top, c.bottom]) {',
      '    expect(contrast(c.foreground, end), greaterThanOrEqualTo(4.5));',
      '  }',
      '});',
    ].join('\n'),
    highlightLines: [3, 10],
    notes: [
      'WCAG’s ratio: (lighter + 0.05) / (darker + 0.05), 1:1 to 21:1.',
      '6 skies × 2 themes: 12 gradients, both ends of each.',
    ],
  },
  linkedInCaption: `Project 14 • Post 4/4 — WeatherNow (Flutter)

WeatherNow draws the temperature, in a 96-point number, straight onto the sky: a gradient that changes with the weather, the time of day and the theme. A light blue morning, a grey storm, a dark night with a moon.

Can you read the text on all of them? "It looked fine on my phone" isn't an answer. So it's a test.

1️⃣ A small function computes the WCAG contrast ratio between two colors, from their relative luminance: from 1:1 (invisible) to 21:1 (black on white).

2️⃣ A test loops over every sky (clear day, clear night, cloudy, rain, snow, storm) in both themes: 12 gradients.

3️⃣ For each, the text color is checked against both ends of the gradient, top and bottom. A gradient is only as readable as its worst end.

4️⃣ The bar is WCAG AA for normal text: 4.5:1.

Change a color, and the test names the sky that broke: "light snow", "dark clearNight". The whole check runs in milliseconds, with no screenshots and no device.

The same care goes into how the weather sounds:
→ Temperatures are read as words ("18 degrees"), not as a number and a symbol.
→ Each hour and each day is one item for a screen reader, not five fragments.
→ The big number grows with the text size, but not without limit, so it never pushes the rest off screen.

That wraps Project 14. Next up: Project 15, CryptoTracker: live prices, built from stream operators.

🔗 Source code: link in the first comment.

Do you test contrast, or check it by eye? 👇

#Flutter #Dart #FlutterDev #Accessibility #a11y #WCAG #UIDesign #Testing #LearningInPublic`,
});
