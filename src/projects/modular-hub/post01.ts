import { definePost } from '../../lib/factories';

// 1 — The opener: a small app, deliberately split into packages.
export default definePost({
  title: 'ModularHub, one app, 16 packages',
  highlightWord: '16 packages',
  subtitle: 'A small knowledge hub, split into packages so the tools, not good intentions, keep features apart.',
  layout: 'projectHero',
  quote: 'A boundary that depends on everyone remembering it is a suggestion.',
  layoutData: {
    description:
      'Browse articles, read one, bookmark it, pick a theme. One Dart pub workspace: an app, four features, a pure-Dart domain and ten core packages.',
    editions: [
      { platform: 'Android', stack: 'Gradle modules' },
      { platform: 'iOS', stack: 'Swift packages' },
      { platform: 'Flutter', stack: 'a pub workspace', current: true },
    ],
    features: [
      'One resolution, one lockfile',
      'Features never import each other',
      'Boundaries checked by the analyzer and CI',
      'A dependency graph that can’t go stale',
      'Each package tests on its own',
      '360 tests, 123 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 08 — ModularHub (Flutter)

In one Flutter package, any file can import any other file. "Features don't touch each other" holds only as long as everyone remembers it, and it erodes one convenient import at a time.

ModularHub is a small knowledge hub (browse articles, read one, bookmark it, choose a theme) built to show the alternative: split the app into packages, and let the tools enforce the boundaries.

16 packages in one Dart pub workspace:
→ the app: routes, theme, the composition root
→ 4 features: Home, Articles, Bookmarks, Settings
→ a pure-Dart domain: use cases and repository contracts
→ 10 core packages: models, navigation, design system, network, database, preferences, data, test helpers

A pub workspace (Dart 3.6+) gives them one resolution: one pub get at the root, one pubspec.lock, the same version of every library everywhere. Plus one analysis and one code-generation run (build_runner --workspace), with melos running each package's tests from its own folder.

The app is small on purpose, so the structure is easy to read end to end. The next posts:
→ the one direction every dependency points
→ the imports the tools refuse
→ how a feature opens another feature's screen without knowing it exists
→ fakes that can't drift from the real thing
→ dependency injection, one module per package
→ and when you shouldn't do any of this

🔗 Source code: link in the first comment.

Monorepo with packages, or one big lib/? 👇

#Flutter #Dart #FlutterDev #Modularization #SoftwareArchitecture #Monorepo #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
