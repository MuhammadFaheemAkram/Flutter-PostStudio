import { definePost } from '../../lib/factories';

// 1 — The opener: the same app, another state library.
export default definePost({
  title: 'ConnectHub again, in Riverpod',
  highlightWord: 'in Riverpod',
  subtitle: 'The same domain, data and screens as Project 02. Only state and dependency injection change.',
  layout: 'projectHero',
  quote: 'Hold everything else still, and the comparison is honest.',
  layoutData: {
    description:
      'The feed, a post with comments, create, search, notifications, profiles and settings, on the same fake server and drift tables. Rebuilt with Riverpod 3: no flutter_bloc, no get_it, no injectable.',
    editions: [
      { platform: 'Android', stack: 'ConnectHub-MVI' },
      { platform: 'iOS', stack: 'ConnectHub-TCA' },
      { platform: 'Flutter', stack: 'Riverpod 3', current: true },
    ],
    features: [
      'One graph of 88 providers',
      'Auto-dispose by default, keepAlive justified',
      'Families: a post, a profile, a query',
      'Debounce with no stream library',
      'A Bloc vs Riverpod write-up, screen by screen',
      '498 tests, the real graph in flows',
    ],
  },
  linkedInCaption: `🚀 Project 12 — ConnectHub Riverpod (Flutter)

"Bloc or Riverpod?" is one of the most argued questions in Flutter. Most comparisons use a counter app or a to-do list. Neither shows you much.

So I rebuilt a real app twice.

Project 02, ConnectHub, is a social app built with Bloc and get_it + injectable. This edition takes its core (the feed, post details and comments, creating a post, search, notifications, profiles and settings) and rewrites only two things:
→ the state management
→ the dependency injection

Everything else stays the same: the domain, the use cases, the repositories, the drift tables, the fake server, the screens and the seed data. So every difference you see is Riverpod's.

What changes:
→ 88 providers form one graph that holds both the objects and the state, with no service locator
→ Notifier and AsyncNotifier replace Cubits, with AsyncValue for loading, error and data
→ screens' state is auto-disposed by default, and families give one instance per post, profile or query
→ search is debounced with no stream library

And a write-up in the repo compares the two editions screen by screen: code taken from both repos, with line counts and an honest list of trade-offs.

It's the Flutter counterpart of the native architecture editions: ConnectHub-MVI on Android, ConnectHub-TCA on iOS.

🔗 Source code: link in the first comment.

Bloc or Riverpod: which do you use, and why? 👇

#Flutter #Dart #FlutterDev #Riverpod #Bloc #StateManagement #DependencyInjection #MobileArchitecture #LearningInPublic`,
});
