import { definePost } from '../../lib/factories';

// 4 — A transaction happens on a day: CalendarDate, not DateTime.
export default definePost({
  title: 'A day, not a moment',
  highlightWord: 'a day',
  subtitle: 'A coffee bought at 23:30 in Karachi belongs to that day, wherever the report is read.',
  layout: 'pitfall',
  quote: 'If the user picked a day, store a day.',
  layoutData: {
    trap: {
      title: 'A DateTime for “the day I paid”',
      body: 'An instant carries a time zone. 23:30 in Karachi (UTC+5) is 18:30 UTC, but 00:30 tomorrow for a reader in UTC+6.',
    },
    consequence: {
      title: 'Expenses move between days, and months',
      body: 'Daily totals shift, and a payment on the 31st can land in next month’s budget.',
    },
    fix: {
      title: 'CalendarDate: a yyyymmdd int',
      body: '20261014 is 14 October everywhere. Invalid dates can’t be built; a month’s range is a plain SQL BETWEEN.',
    },
    note: 'Same extension-type trick as Money: its own type, a plain int at runtime.',
  },
  linkedInCaption: `Project 03 • Post 4/6 — SpendWise (Flutter)

When you log an expense, you pick a day. "I bought this on the 14th."

Most apps store that as a DateTime. And a DateTime is not a day: it's an instant, a point on the global timeline.

That difference bites in a finance app:
→ A coffee at 23:30 in Karachi is 18:30 in UTC. Read the same instant in a zone just one hour further east and it's 00:30 the next day.
→ Daily totals shift. A payment on the 31st slides into next month's budget.
→ Travel, or a server in another time zone, and the user's "14th" isn't the 14th any more.

SpendWise stores a calendar date instead, another Dart 3 extension type:

CalendarDate(2026, 10, 14) → the int 20261014

→ It's 14 October in every time zone, because it has no time zone.
→ The constructor refuses dates that don't exist (31 April, 29 February 2027).
→ Date maths runs in UTC, which has no daylight-saving jumps. Adding a month clamps: 31 January + 1 month = 28 February.
→ In SQL, "this month" is just date BETWEEN 20261001 AND 20261031.

Same rule as money: store what the user means, not a lossy approximation of it.

Next post: the totals, summed by SQL, and the one word that can make a budget disappear.

🔗 Source code: link in the first comment.

Have you been bitten by a date that moved between days? 👇

#Flutter #Dart #FlutterDev #DateTime #TimeZones #Dart3 #Fintech #MobileDevelopment #LearningInPublic`,
});
