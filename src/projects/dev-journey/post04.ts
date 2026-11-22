import { definePost } from '../../lib/factories';

// 4 — FTS5 has a query language: user input must be quoted.
export default definePost({
  title: 'Search input is code',
  highlightWord: 'is code',
  subtitle: 'FTS5 has its own query language. Pass the user’s text straight in, and a stray word breaks the search.',
  layout: 'truthTable',
  quote: 'Anything you pass to a query language is code. Quote it.',
  layoutData: {
    columns: ['they type', 'FTS5 gets'],
    rows: [
      { cells: ['strea', '"strea"*  (a prefix: finds “streams”)'] },
      { cells: ['stream AND "rx', '"stream" "AND" "rx"*'], highlighted: true },
      { cells: ['NEAR(a b)', '"NEAR(a" "b)"*'], highlighted: true },
      { cells: ['-', 'nothing: no search at all'] },
    ],
    note: 'Each word quoted, quotes inside removed, a * after the last word. Always a bound parameter. A test throws AND, NEAR(a b), ", a*b, x OR, - and NOT at the real index.',
  },
  linkedInCaption: `Project 04 • Post 4/6 — DevJourney (Flutter)

Here's a bug that hides in almost every search box built on a query language.

FTS5 doesn't just match words. Its query syntax has operators: AND, OR, NOT, NEAR, *, ^, -, :, parentheses, quotes. A search for

NEAR(a b)

isn't text to FTS5. It's a command. Type an unbalanced quote and you get a syntax error. Type "x OR" and you get a different search than you meant.

So in DevJourney, user input never reaches FTS5 as typed. One small pure function rewrites it first:

→ every word goes in double quotes, which makes it a plain string
→ quotes inside a word are removed
→ the last word gets a * outside its quotes, a prefix match, so results appear while you type ("strea" finds "streams")
→ words with no letter or digit are dropped ("-" alone searches nothing)
→ the result is always a bound parameter, never pasted into SQL

stream AND "rx → "stream" "AND" "rx"*

A test then throws the nastiest inputs I could think of at the real index: AND, NEAR(a b), a lone quote, a*b, x OR, -, NOT. None errors, and each finds what a person would expect.

It's the same lesson as SQL injection, one level up: anything you hand to a query language is code.

Next post: the day two triggers vanished without a warning.

🔗 Source code: link in the first comment.

What's the strangest thing a user typed into your search box? 👇

#Flutter #Dart #FlutterDev #SQLite #FTS5 #Security #InputValidation #MobileDevelopment #LearningInPublic`,
});
