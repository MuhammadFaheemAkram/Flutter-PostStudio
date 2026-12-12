import { definePost } from '../../lib/factories';

// 2 — Dependency injection: a service locator vs a provider graph.
export default definePost({
  title: 'A locator, or a graph',
  highlightWord: 'a graph',
  subtitle: 'get_it finds objects at run time. Riverpod builds them from each other, as symbols you import.',
  layout: 'versus',
  quote: 'If a dependency can be missing at run time, one day it will be.',
  layoutData: {
    left: {
      title: 'get_it + injectable',
      tag: 'Project 02',
      points: ['121 annotations, wiring generated', 'Unregistered? A run-time error', 'Tests reset one global locator'],
    },
    right: {
      title: 'Providers',
      tag: 'this edition',
      points: ['384 lines of wiring, by hand', 'A provider is a symbol: it can’t be missing', 'A container per test, overrides in it'],
    },
    favor: 'right',
    verdict: 'In both, the domain and data classes are plain Dart with constructors. They never know which DI built them.',
  },
  linkedInCaption: `Project 12 • Post 2/6 — ConnectHub Riverpod (Flutter)

Riverpod is usually sold as a state management library. In this app it replaces two packages: flutter_bloc and get_it.

Here's the dependency injection side, with numbers from both repos.

get_it + injectable (Project 02):
→ you annotate classes (@injectable, @lazySingleton): 121 annotations
→ the wiring is generated
→ pages call getIt<FeedCubit>() (in 19 files)
→ forget to register something, and you find out at run time, when getIt<T>() throws
→ tests register fakes into one global locator, and reset it after each test

Riverpod providers (this edition):
→ every object is a provider built from others: FeedRepositoryImpl(ref.watch(feedApiServiceProvider), …)
→ that wiring is written by hand: 384 lines. Yes, more code.
→ a provider is a symbol you import, so "not registered" can't happen. It's a compile error.
→ each test builds its own container with overrides, and nothing is global. An override reaches everything built on it in that container, and nowhere else (a test checks this).

Lifetimes move too. get_it has singletons and factories; Riverpod has keepAlive and auto-dispose per provider, and disposal is automatic. Auto-dispose is the default here, and every keepAlive has a comment saying why.

What didn't change: the repositories and use cases are plain Dart classes with constructors. They don't know which DI built them, which is why they could be shared between the two editions untouched.

Next post: state that lives exactly as long as its screen.

🔗 Source code: link in the first comment.

Service locator or provider graph: which do you trust more? 👇

#Flutter #Dart #FlutterDev #Riverpod #DependencyInjection #getit #SoftwareArchitecture #Testing #LearningInPublic`,
});
