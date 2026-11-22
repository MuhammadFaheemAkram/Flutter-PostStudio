import { definePost } from '../../lib/factories';

// 5 — The demo calendar: a bug invisible to tests because their clock never moves.
export default definePost({
  title: 'The bug a fixed clock hid',
  highlightWord: 'a fixed clock',
  subtitle: 'Every test ran on the same Wednesday. The bug only happened on the next day.',
  layout: 'pitfall',
  quote: 'A fixed clock makes tests repeatable. It also hides everything that happens tomorrow.',
  layoutData: {
    trap: {
      title: 'The seed counted from today',
      body: '“In 3 days at 18:30, in London”: the fake server rendered each event from the current date.',
    },
    consequence: {
      title: 'A new day moved every event',
      body: 'The next day’s refresh shifted them all, so change detection would alert every ticket as “moved”. Tests never saw it: their clock is fixed.',
    },
    fix: {
      title: 'Count from an anchor',
      body: 'The first fetch saves a calendar anchor, shared by both isolates. Reset demo data starts it again. Tested a day later.',
    },
  },
  linkedInCaption: `Project 06 • Post 5/6 — Evently (Flutter)

Every Evently test runs at the same moment: Wednesday 21 October 2026, 14:00 UTC. That's what makes them repeatable. It's also what hid this bug.

🔴 The trap
Evently has no backend; a fake server plays one. Its demo events are written the way people plan: "in 3 days at 18:30, in London". The fake rendered them from today's date, so the demo never goes stale.

🟠 The consequence
Open the app tomorrow, refresh, and every event moves one day later. Evently compares each refresh with the cache to alert you when an event you're going to moves. So every ticket you held would have been alerted as "moved".

No test could see it: in tests, tomorrow never comes. It turned up on the simulator, a day after the first launch.

🟢 The fix
The fake server counts from an anchor: the moment of its first fetch, saved in preferences so the app and the background isolate share it. The demo now ages like real data. Reset demo data starts it again from today.

And the tests learned to move time: the anchor is checked as kept, shared with another isolate, restarted, and read once, even with the clock a day later.

The lesson: a fixed clock answers "is this right now?". Some bugs need "is it still right tomorrow?", so give at least one test a clock that moves.

Next post, the last on Evently: 175 bugs, planted on purpose.

🔗 Source code: link in the first comment.

What has a frozen test clock hidden from you? 👇

#Flutter #Dart #FlutterDev #Testing #Debugging #TimeZones #SoftwareEngineering #MobileDevelopment #LearningInPublic`,
});
