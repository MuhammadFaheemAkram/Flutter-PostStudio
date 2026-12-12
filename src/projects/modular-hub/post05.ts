import { definePost } from '../../lib/factories';

// 5 — Contract tests: one suite run against the fakes and the real repositories.
export default definePost({
  title: 'Fakes that can’t drift',
  highlightWord: 'can’t drift',
  subtitle: 'Features test on fakes. One shared suite proves the fakes behave like the real thing.',
  layout: 'broadcast',
  quote: 'A fake is a second implementation. Test it like one.',
  layoutData: {
    source: { title: 'runKnowledgeHubContract', detail: '18 tests: what any implementation must do' },
    listeners: [
      { title: 'core_testing’s fakes', detail: 'in memory: what every feature tests on' },
      { title: 'core_data’s repositories', detail: 'on drift: what ships' },
    ],
    note: 'Both pass the same 18 tests. A fake that answers differently from drift fails, before a feature test can trust it.',
  },
  linkedInCaption: `Project 08 • Post 5/7 — ModularHub (Flutter)

Here's a trap modularization sets for you.

A feature package can't see the data packages. That's the point. So feature tests run on fakes: in-memory repositories from core_testing.

But a fake is a second implementation of the same contract. If it sorts bookmarks in another order, or accepts something the real repository refuses, every feature test passes against behaviour the real app doesn't have.

ModularHub closes that gap with contract tests:

1️⃣ runKnowledgeHubContract is one suite of 18 tests describing what any implementation of the domain's repositories must do.

2️⃣ It runs twice: once against core_testing's fakes, once against core_data's real repositories on an in-memory drift database.

3️⃣ Both must pass. A fake that behaves differently from drift fails here, before any feature test leans on it.

So the layers of testing line up:
→ pure packages: plain dart test, no Flutter
→ features: their Cubits and views, on fakes the contract keeps honest
→ data: the real repositories, on drift, against the same contract
→ the app: every package together, on the real graph, plus an accessibility tour

Each package's suite also passes on its own, from its own folder. 360 tests in total.

Next post: dependency injection when every package registers its own classes.

🔗 Source code: link in the first comment.

Do you test your fakes? 👇

#Flutter #Dart #FlutterDev #Testing #ContractTesting #TestDoubles #Modularization #SoftwareQuality #LearningInPublic`,
});
