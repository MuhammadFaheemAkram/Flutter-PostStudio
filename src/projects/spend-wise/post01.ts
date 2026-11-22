import { definePost } from '../../lib/factories';

// 1 — The opener: a finance app where no figure is stored.
export default definePost({
  title: 'SpendWise, every figure live',
  highlightWord: 'every figure live',
  subtitle: 'A personal finance tracker where balances, budgets and reports are queries, not columns.',
  layout: 'projectHero',
  quote: 'In a money app, being off by one cent is the same as being wrong.',
  layoutData: {
    description:
      'Income and expenses, accounts, budgets, reports and recurring bills. Local-first: the phone’s database is the truth.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Balances with no balance column',
      'Money as whole cents, never doubles',
      'Days that don’t move with time zones',
      'Totals summed by SQL, streamed live',
      'Recurring bills, created exactly once',
      '509 tests, an accessibility tour',
    ],
  },
  linkedInCaption: `🚀 Project 03 — SpendWise (Flutter)

A money app has one job: the numbers must be right. Not "right after a refresh". Not "right unless you edited something". Right.

SpendWise is a personal finance tracker: income and expenses, categories, accounts, monthly budgets, reports with charts, and recurring transactions. It's local-first, so the database on the phone is the source of truth.

Building it the third time (after Android and iOS), I made a few decisions the native editions didn't. The next five posts are about them:

→ there is no balance column, anywhere
→ money is a whole number of cents, never a double
→ a transaction happens on a day, not at an instant
→ the totals are summed in SQL, and one word decides whether a budget disappears
→ recurring bills are created exactly once, without a background job

Each one removes a whole class of "the numbers are slightly off" bugs.

🔗 Source code: link in the first comment.

What's the worst money bug you've seen in an app? 👇

#Flutter #Dart #FlutterDev #Fintech #MobileDevelopment #SoftwareArchitecture #LocalFirst #OpenSource #LearningInPublic`,
});
