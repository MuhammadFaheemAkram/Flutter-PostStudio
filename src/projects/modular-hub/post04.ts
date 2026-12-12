import { definePost } from '../../lib/factories';

// 4 — The navigation contract: features open each other without importing each other.
export default definePost({
  title: 'Features that never meet',
  highlightWord: 'never meet',
  subtitle: 'A feature asks a pure-Dart interface to go somewhere. Only the app knows where that is.',
  layout: 'code',
  quote: 'Depend on what you need done, not on who does it.',
  layoutData: {
    language: 'dart',
    filename: 'three packages',
    code: [
      '// core_navigation: pure Dart, owned by no feature',
      'abstract interface class AppNavigator {',
      '  void openArticle(String articleId);',
      '  void openArticles();',
      '  void openBookmarks();',
      '  void openSettings();',
      '}',
      '',
      '// feature_bookmarks: “Browse articles”',
      'onPressed: () => context.read<AppNavigator>().openArticles(),',
      '',
      '// modular_hub (the app): the only package with routes',
      'void openArticles() => _router.go(const ArticlesRoute().location);',
    ].join('\n'),
    highlightLines: [10, 13],
    notes: [
      'Bookmarks asks for “articles”. It doesn’t know which package shows them.',
      'The app implements the contract with its typed routes.',
    ],
  },
  linkedInCaption: `Project 08 • Post 4/7 — ModularHub (Flutter)

Bookmarks has an empty state with a "Browse articles" button. The Articles screen lives in another package, and Bookmarks isn't allowed to depend on it. So how does the button work?

Through a contract.

1️⃣ core_navigation is a tiny pure-Dart package with one interface, AppNavigator: openArticle, openArticles, openBookmarks, openSettings. No Flutter, no go_router, owned by no feature.

2️⃣ A feature asks at tap time: context.read<AppNavigator>().openArticles(). It says what it wants, not which package or which route.

3️⃣ The app implements it. GoRouterAppNavigator turns each call into a typed route, and is provided above MaterialApp.router. A tab is a place, so it uses go; an article is a step, so it's pushed above the tabs.

Why routes live only in the app: a route's build returns a feature's page, so whoever holds the routes must depend on every feature. Only the app does.

The same idea covers the platform. The Settings feature never calls a plugin: the app reads the wallpaper's colors and the version, and hands them to the page as parameters. So no feature carries a plugin, and no feature test needs a platform channel.

And in tests, a feature gets RecordingAppNavigator: tap the button, then check what it asked for. No router, no other feature.

Next post: how features can test on fakes without the fakes drifting from the real thing.

🔗 Source code: link in the first comment.

How do your features navigate to each other? 👇

#Flutter #Dart #FlutterDev #Modularization #Navigation #GoRouter #SoftwareArchitecture #DependencyInversion #LearningInPublic`,
});
