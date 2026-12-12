import { definePost } from '../../lib/factories';

// 5 — Grapheme clusters: lengths counted the way people read.
export default definePost({
  title: '80 characters, as people count',
  highlightWord: 'as people count',
  subtitle: 'String.length counts UTF-16 code units. A title limit should count what a reader sees.',
  layout: 'truthTable',
  quote: 'Measure text the way your users read it, not the way the machine stores it.',
  layoutData: {
    columns: ['the text', 'String.length', 'characters.length'],
    rows: [
      { cells: ['Buy milk', '8', '8'] },
      { cells: ['👩‍💻', '5', '1'], highlighted: true },
      { cells: ['🇵🇰', '4', '1'], highlighted: true },
      { cells: ['é (e + accent)', '2', '1'] },
    ],
    note: 'TaskRules counts titles (80) and notes (1,000) with package:characters, and the form, the use cases and the mapper all share it.',
  },
  linkedInCaption: `Project 07 • Post 5/6 — Clean Starter (Flutter)

Quick quiz. In Dart, what's "👩‍💻".length?

It's 5.

String.length counts UTF-16 code units, not characters. The woman-technologist emoji is a woman (2 units), a zero-width joiner (1) and a laptop (2), drawn as one symbol. A flag is two regional-indicator letters, 4 units. An accented letter can be an "e" plus a combining accent: 2 units, one letter on screen.

So a title limit of "80 characters" checked with .length is wrong in a way users can feel: a title with a few emoji hits the limit long before 80.

Clean Starter counts with package:characters, which splits text into grapheme clusters, the units a reader sees:

→ "👩‍💻".characters.length is 1
→ titles: at most 80, notes: at most 1,000, both counted that way
→ one rule (TaskRules), used by the form to show the error, by the use cases to refuse it, and by the mapper to check the server's data

Tests check both limits at their edges, counted in grapheme clusters.

It's the kind of thing a template should get right once, so no app built on it has to rediscover it.

Next post, the last on Clean Starter: the template failed its own guide. Three times.

🔗 Source code: link in the first comment.

Have you been bitten by String.length? 👇

#Flutter #Dart #FlutterDev #Unicode #Emoji #Validation #Internationalization #MobileDevelopment #LearningInPublic`,
});
