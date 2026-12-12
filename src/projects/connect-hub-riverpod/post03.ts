import { definePost } from '../../lib/factories';

// 3 — Lifetimes: keepAlive, auto-dispose and families.
export default definePost({
  title: 'State that leaves with its screen',
  highlightWord: 'leaves with its screen',
  subtitle: 'Auto-dispose is the default. Families give one instance per id. Only a few providers live forever.',
  layout: 'widgetTree',
  quote: 'Every keepAlive is a decision. Write down why.',
  layoutData: {
    roots: [
      {
        label: 'ProviderScope',
        kind: 'root',
        note: '88 providers: 33 keepAlive, 55 auto-dispose',
        children: [
          {
            label: 'repositories · database · router',
            kind: 'keepAlive',
            note: 'the app’s lifetime, each with a reason',
          },
          {
            label: 'feedControllerProvider',
            kind: 'auto-dispose',
            note: 'gone when the feed’s last listener is',
            highlighted: true,
          },
          {
            label: 'postDetailControllerProvider(id)',
            kind: 'family',
            note: 'one per open post, each disposed alone',
            highlighted: true,
            children: [{ label: 'cachedPostProvider(id) · postCommentsProvider(id)', kind: 'streams' }],
          },
          {
            label: 'notificationsControllerProvider',
            kind: 'auto-dispose',
            note: 'kept by an empty ref.listen in the shell',
          },
        ],
      },
    ],
    note: 'Bloc scopes state in the widget tree (BlocProvider). Riverpod scopes it by who is listening.',
  },
  linkedInCaption: `Project 12 • Post 3/6 — ConnectHub Riverpod (Flutter)

Open a post, go back, open another. How many "post detail" states exist along the way, and when does each one go away?

In the Bloc edition, a BlocProvider in each page creates a Cubit, with the post id passed in, and the route closes it. Lifetimes follow the widget tree.

In Riverpod, lifetimes follow listeners:

1️⃣ Auto-dispose is the default. feedControllerProvider lives while something watches it. Leave the screen and it's disposed, with its subscriptions and timers (ref.onDispose).

2️⃣ Families give one instance per parameter. postDetailControllerProvider(postId) is a separate provider for each post. Each post gets its own state, disposed alone when its page goes. The same for a profile per user id, and search results per query.

3️⃣ keepAlive is the exception, and each one says why. 33 of the 88: repositories, the database, the router, settings. They're the app's lifetime by nature.

4️⃣ "Alive from launch" without keepAlive. The tab badge needs the notifications loaded at once. An empty ref.listen in the shell does it: the controller lives exactly as long as the shell, which is more precise than forever.

The trade-off, honestly: lifetimes are automatic, which is lovely until a provider is disposed too early because nothing was listening. Bloc's explicit "whoever creates it closes it" is harder to get wrong.

A full map of all 88 providers, what each watches and how long it lives, is in the repo.

Next post: debounce without a stream library.

🔗 Source code: link in the first comment.

Do your screens' states die with the screens? 👇

#Flutter #Dart #FlutterDev #Riverpod #StateManagement #MemoryManagement #MobileArchitecture #CleanCode #LearningInPublic`,
});
