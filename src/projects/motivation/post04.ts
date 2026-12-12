import { definePost } from '../../lib/factories';

// 4 — The quality bar: how every app was built and checked.
export default definePost({
  title: 'The bar every app cleared',
  highlightWord: 'every app',
  subtitle: 'Not just “it runs”: phased, tested, run on devices, written up.',
  layout: 'stats',
  quote: 'Done means a stranger can clone it, run it, and trust it.',
  layoutData: {
    stats: [
      { value: '16', label: 'apps' },
      { value: '95', label: 'phases' },
      { value: '8,000+', label: 'tests' },
    ],
    points: [
      'Built phase by phase, each reviewed before the next',
      'Rules broken on purpose, to prove the tests catch it',
      'Run on an iPhone simulator and an Android emulator',
      'No backend: a fake API with delays and failures',
      'A write-up per phase, with the Android and iOS comparison',
    ],
  },
  linkedInCaption: `Project 00 • Post 4/4 — Modern Flutter in Practice

"It runs on my phone" was never the bar for these 16 apps.

Every one of them was built the same way:

1️⃣ In phases. A phase is one slice of the app: the data layer, a screen, notifications. Each one was reviewed before the next began. 95 phases across the series.

2️⃣ Tested. More than 8,000 tests in total: the rules, the database, every screen's states, app-level flows on the real dependency graph.

3️⃣ Tested again, from the other side. In most apps, important rules were broken on purpose, one at a time, to prove some test would fail. A test that can't fail proves nothing.

4️⃣ Checked on devices. Every app ran on an iPhone simulator (light, dark, large text) and on an Android emulator, not only in tests.

5️⃣ No real backend. A fake API with real delays and real failures, so offline, slow and broken networks are part of the design, not an afterthought.

6️⃣ Written up. Every phase has a summary: what was built, why, what broke on the way, and how Android and iOS solved the same problem.

That's what the series will draw from: real decisions, real bugs, and the tests that pinned them.

Project 01, Movie Explorer, starts next.

🔗 All repos: link in the first comment.

What's your definition of "done" for a side project? 👇

#Flutter #Dart #FlutterDev #Testing #SoftwareQuality #CleanCode #MobileDevelopment #OpenSource #LearningInPublic`,
});
