import { definePost } from '../../lib/factories';

// 6 — The host app's own port: flag keys and defaults live in one file.
export default definePost({
  title: 'Flag keys live in one file',
  highlightWord: 'one file',
  subtitle: 'Screens ask by meaning. One file knows the keys, and a test keeps it so.',
  layout: 'code',
  quote: 'A string key in ten files is ten chances for a typo nobody sees.',
  layoutData: {
    language: 'dart',
    filename: 'sample_app · simplified',
    code: [
      '// domain: the app asks by meaning',
      'abstract interface class AppFlags {',
      '  bool get newCheckout;',
      '}',
      '// data: the one file with the keys',
      'abstract final class AppFlagKeys {',
      "  static const newCheckout = 'new_checkout';",
      '}',
      '// test/architecture',
      "test('flag keys are written in one place', () {",
      "  final files = Directory('lib').listSync(recursive: true)",
      '      .whereType<File>().where(mentionsAKey).map((f) => f.path);',
      "  expect(files, ['lib/data/flags/app_flag_keys.dart']);",
      '});',
    ].join('\n'),
    highlightLines: [3, 13],
    notes: [
      'A Cubit reads flags.newCheckout: no key, no default, no SDK import.',
      'Write a key anywhere else in lib/, and this test fails.',
    ],
  },
  linkedInCaption: `Project 11 • Post 6/7 — FlagKit (Flutter)

Most apps read flags like this, all over the code:

if (remoteConfig.getBool('new_chekout')) …

Spot the typo? Nobody does. The key doesn't exist, so the read quietly returns the default, and the new checkout never shows for anyone. No crash, no warning, no test failing.

The sample app that integrates FlagKit never writes a flag key in a screen. Three pieces:

1️⃣ A port in the app's domain, by meaning. AppFlags has getters: newCheckout, feedPageSize, homeTheme. A Cubit reads flags.newCheckout. It doesn't know there's a key, a default, or an SDK.

2️⃣ One adapter that knows. AppFlagKeys and AppFlagDefaults are the one place keys and defaults are written. Each default is the app's behaviour before the flag existed, so switching a flag off on the server can only bring the app back to it. "No flag" becomes a reviewed decision.

3️⃣ A test that keeps it so. It scans lib/ for a key string and expects exactly one file. Another test checks that only the adapters and the DI module import the SDK.

What it buys:
→ A typo in a key is impossible outside one file, and that file is tested key by key.
→ Screens and Cubits test with a fake AppFlags: no SDK, no database, no network.
→ Swapping FlagKit for another flag service changes one adapter.

Next post, the last on FlagKit: a config version that never changed.

🔗 Source code: link in the first comment.

Where do the flag keys live in your codebase? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #CleanArchitecture #Testing #SoftwareDesign #MobileArchitecture #LearningInPublic`,
});
