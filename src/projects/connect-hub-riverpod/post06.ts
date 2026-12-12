import { definePost } from '../../lib/factories';

// 6 — The trade-offs, from two editions of the same app.
export default definePost({
  title: 'Bloc or Riverpod, honestly',
  highlightWord: 'honestly',
  subtitle: 'Measured on the same app, not a counter. Neither wins everywhere.',
  layout: 'truthTable',
  quote: 'This app would be fine with either. The reasons to choose are elsewhere.',
  layoutData: {
    columns: ['', 'Bloc + get_it', 'Riverpod'],
    rows: [
      { cells: ['code per screen', 'Feed 178 · Search 312 lines', 'Feed 144 · Search 168'], highlighted: true },
      { cells: ['why did it change?', 'an event on one class', 'follow ref.watch edges'] },
      { cells: ['concurrency', 'restartable, droppable…', 'disposal, guards, ref.mounted'] },
      { cells: ['lifetimes', 'explicit: creator closes', 'automatic: easy to drop early'] },
      { cells: ['a missing dependency', 'a run-time error', 'a compile error'], highlighted: true },
    ],
    note: 'Bloc: every change an explicit, loggable event; rich concurrency rules. Riverpod: lots of derived state; one tool for DI and state.',
  },
  linkedInCaption: `Project 12 • Post 6/6 — ConnectHub Riverpod (Flutter)

After building the same app with Bloc and with Riverpod, here's my honest comparison. The numbers come from the two repos.

📏 Code per screen
Riverpod needs fewer classes: Feed went from 178 lines to 144, Search from 312 to 168, Settings from 115 to 74. But the DI wiring it saves you from annotating is written by hand: 384 lines.

🔍 Traceability
In Bloc, every change is an event or a method on one class, and a BlocObserver logs them all. In Riverpod, changes flow along ref.watch edges; a ProviderObserver logs updates, but why a provider rebuilt takes more reading.

🚦 Concurrency
Bloc has event transformers: restartable, droppable, sequential. Riverpod has disposal, guards and ref.mounted. For rich rules (sequential uploads, drop a double submit), Bloc is clearer.

⏳ Lifetimes
Bloc: whoever creates it closes it. Riverpod: automatic, and pleasant, until something is disposed too early because nothing was listening.

🧩 Safety
A missing get_it registration fails at run time. A provider is a symbol: it can't be missing.

📚 Learning curve
Both have small APIs. Riverpod has more rules to learn: watch vs read vs listen, old dependencies kept until a rebuild completes (last post), and ref being unusable after disposal.

When I'd pick which:
→ Bloc, when the team wants every change to be an explicit, loggable event, when concurrency rules are rich, or when it comes from MVI or Redux.
→ Riverpod, when much of the state is derived from other state (a profile per id, search over live results), and when one tool for DI and state is a plus.

This app would be fine with either. The clearest wins were Riverpod's families and debounce through disposal, and Bloc's explicitness in search.

That wraps Project 12. Next up: Project 13, NoteMind: an assistant whose answers stream in.

🔗 Source code: link in the first comment.

Which trade-off matters most on your team? 👇

#Flutter #Dart #FlutterDev #Riverpod #Bloc #StateManagement #SoftwareArchitecture #TechDecisions #LearningInPublic`,
});
