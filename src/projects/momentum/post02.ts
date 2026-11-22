import { definePost } from '../../lib/factories';

// 2 — Schedule-aware streaks: a day that wasn't due can't break a run.
export default definePost({
  title: 'Tuesday can’t break a streak',
  highlightWord: 'Tuesday',
  subtitle: 'A streak counts the days a habit was due. Not every day of the calendar.',
  layout: 'weekStrip',
  quote: 'A streak is a promise kept on the days you promised. Nothing more.',
  layoutData: {
    dayLabels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    resultLabel: 'streak',
    rows: [
      {
        label: 'Morning run',
        detail: 'Mon · Wed · Fri',
        days: ['done', 'notDue', 'done', 'notDue', 'done', 'notDue', 'notDue'],
        result: '9',
      },
      {
        label: 'Plan tomorrow',
        detail: 'weekdays',
        days: ['done', 'done', 'skipped', 'done', 'done', 'notDue', 'notDue'],
        result: '9',
      },
      {
        label: 'Read',
        detail: 'every day',
        days: ['done', 'done', 'missed', 'done', 'done', 'done', 'open'],
        result: '3',
        broken: true,
      },
    ],
    note: 'Days not due and skipped days are passed over. Today only adds: at 9:00 you haven’t failed today. N-times-a-week habits count weeks that met their target.',
  },
  linkedInCaption: `Project 05 • Post 2/6 — Momentum (Flutter)

You go running on Monday, Wednesday and Friday. On Tuesday you don't run. Should your streak break?

Of course not. Yet a surprising number of habit apps count streaks as "consecutive calendar days", and a Mon/Wed/Fri runner sees zero every Tuesday.

In Momentum a habit has a schedule: every day, chosen weekdays, or N times a week. Every rule reads it:

→ A day the habit wasn't due is passed over. Tuesday doesn't count, for or against.
→ A skipped day (ill, travelling) is passed over too. You chose it; it isn't a failure.
→ A missed due day resets the run.
→ Today can only add to a streak, never reset it. At 9:00 you haven't failed today.
→ "3 times a week" counts weeks that met their target, and the current week never breaks the run.

The same schedule drives "perfect days" (nothing due was missed, something was done) and the consistency score (the last 30 days, the last 7 counted twice).

The rules are pure functions over the log, so the edges are cheap to test: a weekly habit's empty Tuesday is never a miss, and today pending never breaks a streak.

Next post: badges that, once earned, stay earned.

🔗 Source code: link in the first comment.

Should a skipped day break a streak? 👇

#Flutter #Dart #FlutterDev #HabitTracking #ProductDesign #DomainModeling #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
