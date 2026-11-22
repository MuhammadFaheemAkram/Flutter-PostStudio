import { definePost } from '../../lib/factories';

// 5 — Totals in SQL, and the ON-vs-WHERE trap in the budget query.
export default definePost({
  title: 'One clause hides a budget',
  highlightWord: 'One clause',
  subtitle: 'Budget progress is one SQL query. Filters in WHERE break it.',
  layout: 'code',
  quote: 'Let the database add up the rows. It already has them, and the indexes.',
  layoutData: {
    language: 'dart',
    filename: 'budgets_dao.dart',
    code: [
      'final spent = transactions.amount.sum();',
      'final query = select(budgets).join([',
      '  innerJoin(categories, categories.id.equalsExp(budgets.categoryId)),',
      '  leftOuterJoin(',
      '    transactions,',
      '    transactions.categoryId.equalsExp(budgets.categoryId) &',
      '        transactions.type.equalsValue(TransactionType.expense) &',
      '        transactions.date.isBetweenValues(from, to),',
      '    useColumns: false,',
      '  ),',
      '])',
      '  ..addColumns([spent])',
      '  ..groupBy([budgets.id]);',
      'return query.watch(); // spent ?? 0: SUM of no rows is NULL',
    ].join('\n'),
    highlightLines: [1, 7],
    notes: [
      'SUM runs in SQLite: one integer comes back, not every row.',
      'Filters in the LEFT JOIN’s ON. In WHERE, a budget with no spending would vanish.',
    ],
  },
  linkedInCaption: `Project 03 • Post 5/6 — SpendWise (Flutter)

Every figure in SpendWise is a query (post 2). So the queries had better be right.

Budget progress is a good example. For each budget, how much was spent in its category this month?

The tempting version loads the month's transactions into Dart and loops over them. SpendWise asks SQLite instead:
→ budgets JOIN categories
→ LEFT JOIN this month's expenses in that category
→ SUM(amount) per budget
→ watch(): re-run whenever the tables change

One integer per budget comes back, computed where the data and the indexes already are, with exact integer sums.

Now the trap, and it's one word.

The conditions "it's an expense" and "it's this month" could go in two places:
→ WHERE: filters the joined rows. A budget with no spending this month has no matching rows at all, so it disappears from the screen.
→ ON (inside the LEFT JOIN): decides which transactions join. A budget with none still appears, with nothing spent.

Same conditions, same results for busy budgets, and one silently missing card for the quiet ones. In a budgeting app, the quiet budget is exactly the one you want to see.

One more SQL fact that bites: SUM of no rows is NULL, not 0. Every read here defaults it to zero.

Next post, the last on SpendWise: recurring bills, created exactly once, with no background job.

🔗 Source code: link in the first comment.

Ever lost rows to a filter in the wrong clause? 👇

#Flutter #Dart #FlutterDev #SQL #SQLite #drift #Database #MobileDevelopment #LearningInPublic`,
});
