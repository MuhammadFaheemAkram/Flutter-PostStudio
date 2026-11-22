import { definePost } from '../../lib/factories';

// 2 — Derived, never stored: no balance or "spent" column.
export default definePost({
  title: 'There’s no balance column',
  highlightWord: 'no balance column',
  subtitle: 'Both native editions store a balance and a “spent” figure. This one derives them, live.',
  layout: 'versus',
  quote: 'A stored total is a second copy of the truth, and copies drift apart.',
  layoutData: {
    left: {
      title: 'Stored',
      tag: 'Android and iOS editions',
      points: [
        'accounts.balance, budgets.spent',
        'Every add, edit, delete, undo must update them',
        'One missed path: wrong forever',
      ],
    },
    right: {
      title: 'Derived',
      tag: 'this edition',
      points: [
        'Only transactions are stored',
        'Balance = opening + income − expenses',
        'A query, re-run when the data changes',
      ],
    },
    favor: 'right',
    verdict: 'Store the facts. Compute the figures. Nothing can fall out of step.',
  },
  linkedInCaption: `Project 03 • Post 2/6 — SpendWise (Flutter)

Both native editions of SpendWise store an account's balance in a column. And a budget's "spent" amount in another.

That feels efficient. It's actually a promise: every single write must keep those columns in step.
→ add a transaction → update the balance
→ edit its amount → update it again
→ change its account → update two balances
→ delete it, undo the delete, import a file…

Miss one path, once, and the balance is wrong. Forever. Nothing will ever correct it.

The Flutter edition has no balance column and no "spent" column. The only things stored are the facts: the transactions, each account's opening balance, each budget's limit.

Everything else is derived when it's read:
→ balance = opening balance + income − expenses
→ budget progress = what was spent in this category this month
→ "Close to limit" from 80 %, "Over by $X" past 100 %

Each figure is a database query that drift re-runs whenever the tables change, so every screen is always current. No refresh button, no sync logic, no "recalculate" bug.

A nice side effect: when balances became derived, the demo data showed a cash account ending $969.90 below zero. The seed had been wrong all along; the stored number had been hiding it.

Next post: why money in SpendWise is an int.

🔗 Source code: link in the first comment.

Do you store totals, or compute them? 👇

#Flutter #Dart #FlutterDev #DataModeling #SoftwareArchitecture #Fintech #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
