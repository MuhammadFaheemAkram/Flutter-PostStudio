import { definePost } from '../../lib/factories';

// 1 — The opener: habits that follow a schedule.
export default definePost({
  title: 'Momentum, habits on a schedule',
  highlightWord: 'on a schedule',
  subtitle: 'A habit app where every rule (streaks, badges, reminders) follows each habit’s own schedule.',
  layout: 'projectHero',
  quote: 'A habit app is a rules engine with a nice face.',
  layoutData: {
    description:
      'Habits every day, on chosen weekdays, or N times a week. Streaks and perfect days, routines, goals, achievements, analytics, and reminders you can answer from the notification.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Streaks that respect the schedule',
      'Badges recorded once, with a date',
      'A week of reminders, planned as data',
      '“Mark done” from the notification',
      'Background work in a second isolate',
      '667 tests, 53 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 05 — Momentum (Flutter)

Every habit app shows a streak. Very few get it right for habits that aren't daily.

Momentum is a habit and productivity app: habits that run every day, on chosen weekdays, or N times a week, with streaks, perfect days, routines, goals, achievements, analytics and reminders.

Under the friendly screens it's a rules engine, and every rule has to follow each habit's own schedule. That's what the next posts are about:

→ why a Tuesday can't break a Mon/Wed/Fri streak
→ badges as moments, not states
→ reminders planned a week ahead, with only the difference applied
→ "Mark done" from a notification, handled in a second isolate
→ the bug where two rows came back in the wrong order, by one microsecond

All of those rules are pure Dart functions: 134 tests, together with the notification planner, run without a device.

🔗 Source code: link in the first comment.

What's the habit you're building right now? 👇

#Flutter #Dart #FlutterDev #HabitTracking #MobileDevelopment #SoftwareArchitecture #CleanArchitecture #OpenSource #LearningInPublic`,
});
