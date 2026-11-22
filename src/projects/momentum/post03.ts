import { definePost } from '../../lib/factories';

// 3 — Achievements as pure rules, each unlock a dated row, recorded once.
export default definePost({
  title: 'Badges are moments',
  highlightWord: 'moments',
  subtitle: 'The rule is a pure function. Only the unlock is stored: once, with its date.',
  layout: 'versus',
  quote: 'An achievement is a moment, not a state.',
  layoutData: {
    left: {
      title: 'A flag',
      tag: 'both native specs',
      points: ['unlocked: true / false', 'Says now, not when', 'Recompute it, and it can flip back'],
    },
    right: {
      title: 'A dated row',
      tag: 'this edition',
      points: [
        '10 rules, pure functions of the history',
        'Unlocked once: a row with its date',
        '“7-day streak, 12 Oct” stays true',
      ],
    },
    favor: 'right',
    verdict: 'Rules decide when a badge is earned. The database remembers that it was.',
  },
  linkedInCaption: `Project 05 • Post 3/6 — Momentum (Flutter)

You hit a 7-day streak, and a badge unlocks. A week later you miss a day. What happens to the badge?

If a badge is a flag computed from your current numbers, it flips back to locked. You earned it, and the app takes it away.

Both native specs model badges as an "unlocked" flag. Momentum splits the idea in two:

🧮 The rule is a pure function. Ten badges (First step, 7-day streak, Perfect week, Century, Comeback…), each one line in a single exhaustive switch over your history. Easy to test at the edge: 6 days vs 7, 99 vs 100, a score of 79 vs 80.

📅 The unlock is a fact. When a rule is met for the first time, one row is written: the badge and the day. It's never written again, and never deleted.

So "7-day streak, unlocked 12 Oct" stays true after the streak ends, because it was true on 12 Oct.

Two details:
→ The app and a background task both check badges. Unlocks are recorded in one transaction that reads what's there and inserts only the rest, so a badge is recorded once, whoever sees it first.
→ A burst of writes (loading the demo) waits 300 ms to settle, so its badges are celebrated together, not one by one.

Next post: reminders, planned a week at a time.

🔗 Source code: link in the first comment.

Should apps ever take a badge away? 👇

#Flutter #Dart #FlutterDev #Gamification #DomainModeling #DataModeling #MobileDevelopment #CleanCode #LearningInPublic`,
});
