import { definePost } from '../../lib/factories';

// 4 — Targeting compares by kind and fails closed.
export default definePost({
  title: 'Rules that fail closed',
  highlightWord: 'fail closed',
  subtitle: 'Compare by kind, and when a rule can’t be evaluated, it doesn’t match.',
  layout: 'truthTable',
  quote: 'A rule you can’t evaluate must never widen an audience.',
  layoutData: {
    columns: ['the rule', 'the user', 'match?'],
    rows: [
      { cells: ['app version at least 2.9.0', '2.10.0', 'yes: versions, not text'], highlighted: true },
      { cells: ['country in PK, AE', 'pk', 'yes: case ignored'] },
      { cells: ['country not in PK', 'no country set', 'no: missing never matches'], highlighted: true },
      { cells: ['app version at least 2.0.0', '2.x', 'no: malformed'] },
      { cells: ['an operator it doesn’t know', 'anyone', 'no, and logged'] },
    ],
    note: 'Every rule on a flag must match. A miss gives the flag’s off value, never the caller’s default.',
  },
  linkedInCaption: `Project 11 • Post 4/7 — FlagKit (Flutter)

Your flag targets "app version 2.9.0 or later". A user on 2.10.0 opens the app. Do they get the feature?

Compared as text, no: "2.10.0" sorts before "2.9.0". Targeting rules hide a few of these traps, so FlagKit compares by kind:

→ Versions as versions. 2.10.0 comes after 2.9.0.
→ Numbers as numbers.
→ Countries without regard to case: "pk" is in [PK, AE].

Then the rule that matters most: fail closed.

→ A missing attribute never matches. Even for "not in": a user with no country set is not "not in Pakistan". We don't know where they are, so the rule doesn't match.
→ A malformed version ("2.x") never matches.
→ An operator the SDK doesn't know (a server newer than the app) never matches, and is logged.

Why so strict? Because the failure modes aren't symmetric. A rule that fails closed hides a feature from a few users who should have had it. A rule that fails open shows an unfinished feature, or a country-specific price, to people it was never meant for. An unevaluable rule must never widen an audience.

Every rule on a flag must match, and a miss gives the flag's off value. The dashboard shows each rule and whether it matched, and "Try a user" evaluates every flag for any id without changing who the app is for.

Next post: why FlagKit keeps serving flags it calls expired.

🔗 Source code: link in the first comment.

Fail open or fail closed: which does your code do by accident? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #Targeting #SDK #DefensiveProgramming #SoftwareEngineering #LearningInPublic`,
});
