import { definePost } from '../../lib/factories';

// 2 — The stack, package by package: each one a new app is likely to keep.
export default definePost({
  title: 'Every package earns its place',
  highlightWord: 'earns its place',
  subtitle: 'A short list: every package here becomes every app’s.',
  layout: 'pubspec',
  quote: 'A template’s dependency is every app’s dependency.',
  layoutData: {
    groups: [
      {
        title: 'ui',
        packages: [
          { name: 'material_ui', why: 'Material 3; cupertino_ui for iOS touches' },
        ],
      },
      { title: 'state', packages: [{ name: 'flutter_bloc', why: 'a Cubit per screen, one for settings' }] },
      { title: 'navigation', packages: [{ name: 'go_router', why: 'typed routes: a typo won’t compile' }] },
      {
        title: 'di',
        packages: [{ name: 'injectable', why: 'get_it, with a generated composition root' }],
      },
      {
        title: 'data',
        packages: [
          { name: 'drift', why: 'SQLite, typed queries, streams' },
          { name: 'shared_preferences', why: 'settings, before the first frame' },
        ],
      },
      {
        title: 'small, sharp',
        packages: [
          { name: 'clock', why: 'an injectable “now” for tests' },
          { name: 'characters', why: 'limits counted as people read' },
        ],
      },
    ],
    note: 'No HTTP client: a fake API sits behind an interface a real dio client drops into.',
  },
  linkedInCaption: `Project 07 • Post 2/6 — Clean Starter (Flutter)

A starter template's pubspec isn't a list of favourites. Every package in it becomes a dependency of every app that starts from it. So the rule was: only packages a new app is likely to keep.

What made the list, and why:

🎨 material_ui and cupertino_ui. Material 3 as a standalone package, plus the iOS touches people notice: alert dialogs, the date wheel, switches.

🧠 flutter_bloc. A Cubit per screen and one app-wide Cubit for settings. A Cubit, not a Bloc: nothing here needs event transformers.

🧭 go_router with go_router_builder. Typed routes, so a typo in a path is a compile error, not a blank screen.

💉 get_it with injectable. The composition root is generated: one place chooses every implementation.

💾 drift and shared_preferences. SQLite with typed queries and streams for data; preferences for settings, read before the first frame so the theme never flashes.

🔧 Two small ones that pull their weight: clock (an injectable "now", so tests can fix the time) and characters (lengths counted the way people read them; post 5).

And what's deliberately missing: an HTTP client. The fake API sits behind an interface, and a real dio client drops in when an app needs one. Onboarding, auth, notifications, background work, flavors and localization are left out too; the guide points to the sibling project that shows each.

Next post: why one task has three models.

🔗 Source code: link in the first comment.

Which package is always in your pubspec? 👇

#Flutter #Dart #FlutterDev #pubdev #Bloc #drift #GoRouter #MobileDevelopment #LearningInPublic`,
});
