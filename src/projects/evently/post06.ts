import { definePost } from '../../lib/factories';

// 6 — Mutation testing, by hand, in every phase.
export default definePost({
  title: '175 bugs, planted on purpose',
  highlightWord: 'on purpose',
  subtitle: 'In every phase, rules were broken one at a time. Each time, some test had to fail.',
  layout: 'stats',
  quote: 'A test that has never failed hasn’t proved anything yet.',
  layoutData: {
    stats: [
      { value: '175', label: 'bugs planted' },
      { value: '900', label: 'tests' },
      { value: '8', label: 'phases' },
    ],
    points: [
      'A transaction removed from the booking',
      '“Upcoming” ending at the start, not the end',
      'Luhn without its doubling',
      'The fake server counting from today',
      'Missed at first: an answer for another event accepted. A test was added',
    ],
  },
  linkedInCaption: `Project 06 • Post 6/6 — Evently (Flutter)

900 tests, all green. How do you know they'd catch a bug?

Coverage can't tell you: a line can run in a test that checks nothing about it. So in every phase of Evently, I broke the code on purpose and watched the tests.

That's mutation testing, done by hand:

1️⃣ Pick a rule the app depends on.
2️⃣ Break it, one change at a time: remove a condition, drop a transaction, reverse a sort, make an index non-unique.
3️⃣ Run the suite. Some test must fail.
4️⃣ If none does, that rule was never really tested. Write the test, then try again.

175 mutations across 8 phases, every one caught in the end. A few examples:
→ the booking written outside its transaction
→ "upcoming" ending at an event's start instead of its end
→ Luhn without the doubling
→ online events shown on the organizer's clock
→ the fake server counting from today

The ones that survived at first are the point. In the final pass, "a booking answer for another event is accepted" passed every test: nothing checked it. Two more survived because their tests were too weak, and those tests were strengthened.

The last phase broke every correctness rule again, against the whole suite and the final code. Tests rot too; this is how you find out.

That wraps Project 06. Next up: Project 07, FlutterCleanStarter.

🔗 Source code: link in the first comment.

Have you tried breaking your code to test your tests? 👇

#Flutter #Dart #FlutterDev #Testing #MutationTesting #SoftwareQuality #TDD #SoftwareEngineering #LearningInPublic`,
});
