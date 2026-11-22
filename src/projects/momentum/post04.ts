import { definePost } from '../../lib/factories';

// 4 — Notifications as a plan: diff it against what's pending.
export default definePost({
  title: 'Plan a week, apply the diff',
  highlightWord: 'the diff',
  subtitle: 'A pure planner turns habits into a week of reminders. The sync changes only what’s different.',
  layout: 'truthTable',
  quote: 'Treat notifications like data: plan them, compare them, then touch the OS.',
  layoutData: {
    columns: ['in the plan', 'on the phone', 'the sync'],
    rows: [
      { cells: ['yes', 'no', 'schedules it'] },
      { cells: ['yes', 'yes, but different', 'schedules it again'] },
      { cells: ['no', 'yes', 'cancels it'], highlighted: true },
      { cells: ['yes', 'yes, the same', 'leaves it: no call at all'], highlighted: true },
    ],
    note: '7 days ahead, at most 60: iOS keeps only the 64 soonest and drops the rest silently. Each id is a hash of kind | habit | day, so the same reminder keeps its id.',
  },
  linkedInCaption: `Project 05 • Post 4/6 — Momentum (Flutter)

The simple way to remind someone about a habit is a repeating notification: "every day at 20:00".

It can't do what a habit app needs:
→ skip a day you've already done
→ follow Mon/Wed/Fri, or "3 times a week"
→ say "2 of 5 left today"

So Momentum doesn't schedule repeating notifications. It plans.

1️⃣ A pure function turns habits and logs into the exact list of notifications for the next 7 days: reminders, an evening nudge, a daily summary. Pure, so it's tested without a phone.

2️⃣ Each planned notification gets a stable id: a hash of its kind, habit and day. The same reminder always has the same id.

3️⃣ A sync compares the plan with what's pending on the phone:
→ planned, not pending → schedule it
→ pending, no longer planned → cancel it
→ both, but changed → schedule it again
→ both, the same → leave it alone

A test proves an unchanged plan makes no system calls at all.

Two platform details that shaped it:
→ iOS keeps only the 64 soonest pending notifications and silently drops the rest. The plan stops at 60.
→ Times are wall-clock times in the user's zone, so 20:00 stays 20:00 across a daylight-saving change.

Next post: the "Mark done" button in the notification, and the second isolate behind it.

🔗 Source code: link in the first comment.

Repeating notifications or planned ones: what does your app use? 👇

#Flutter #Dart #FlutterDev #Notifications #iOSDev #AndroidDev #MobileDevelopment #SoftwareArchitecture #LearningInPublic`,
});
