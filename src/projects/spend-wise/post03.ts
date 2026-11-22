import { definePost } from '../../lib/factories';

// 3 — Money as integer minor units, an extension type.
export default definePost({
  title: 'Money is an int',
  highlightWord: 'an int',
  subtitle: 'Three editions, three money types. Only one adds 0.10 and 0.20 to exactly 0.30.',
  layout: 'truthTable',
  quote: 'Floats are for measurements. Money is counted.',
  layoutData: {
    columns: ['edition', 'money is', '0.10 + 0.20'],
    rows: [
      { cells: ['Android', 'Double', '0.30000000000000004'] },
      { cells: ['iOS', 'Decimal', '0.30, in a class'] },
      { cells: ['Flutter', 'Money(int minor)', '30 cents, a plain int'], highlighted: true },
    ],
    note: 'extension type const Money(int minor): its own type to the compiler, a plain int at runtime. "12.10" is parsed straight to 1210, never through a double.',
  },
  linkedInCaption: `Project 03 • Post 3/6 — SpendWise (Flutter)

Type 0.1 + 0.2 into almost any programming language. You get 0.30000000000000004.

That's fine for physics. It's not fine for a budget. Floating-point numbers can't represent most decimal fractions exactly, and the errors add up across thousands of transactions.

The three editions of SpendWise each chose differently:
→ Android: Double. Fast, and inexact.
→ iOS: Decimal. Exact, but a class with its own arithmetic.
→ Flutter: a whole number of cents.

In Dart 3 that last one is an extension type:

extension type const Money(int minor) { … }

Why that's a nice fit:
→ To the compiler, Money is its own type. You can't add an amount to a count, pass an id where money goes, or forget which unit you're in.
→ At runtime it's just an int. No wrapper object, no allocation, no cost.
→ Sums are exact, and SQLite stores and sums it as a plain INTEGER.
→ Parsing never touches a double: "12.10" becomes 12 × 100 + 10 = 1210.

Switching the display currency only changes the label; it never converts amounts.

Next post: the same trick for dates, and why a transaction happens on a day, not at a moment.

🔗 Source code: link in the first comment.

How do you represent money in your apps? 👇

#Flutter #Dart #FlutterDev #Dart3 #ExtensionTypes #Fintech #TypeSafety #MobileDevelopment #LearningInPublic`,
});
