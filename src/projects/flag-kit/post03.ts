import { definePost } from '../../lib/factories';

// 3 — Deterministic rollouts: FNV-1a over "key:unit", never hashCode.
export default definePost({
  title: 'Same user, same bucket, everywhere',
  highlightWord: 'same bucket',
  subtitle: 'A 25 % rollout must pick the same users on every device.',
  layout: 'code',
  quote: 'Never hashCode for anything stored, sent or shared.',
  layoutData: {
    language: 'dart',
    filename: 'fnv1a.dart · rollout.dart · simplified',
    code: [
      'int fnv1a32(String text) {',
      '  var hash = 0x811c9dc5;                 // offset basis',
      '  for (final byte in utf8.encode(text)) {',
      '    hash ^= byte;',
      '    hash = (hash * 0x01000193) & 0xffffffff;   // FNV prime',
      '  }',
      '  return hash;',
      '}',
      'int bucketOf(String flagKey, String unit) =>',
      "    fnv1a32('$flagKey:$unit') % 10000;",
      'bool rolloutIncludes(int basisPoints, int bucket) =>',
      '    bucket < basisPoints;',
    ].join('\n'),
    highlightLines: [10, 12],
    notes: [
      'The flag key is in the hash: a different first 10 % for every flag.',
      'bucket < threshold: raising 10 % to 25 % only adds users.',
    ],
  },
  linkedInCaption: `Project 11 • Post 3/7 — FlagKit (Flutter)

new_checkout is rolled out to 25 % of users. Which 25 %?

It has to be the same users every time: the same user on their phone and their tablet, today and after an app update. A user who sees the new checkout on Monday and the old one on Tuesday files a bug, and your experiment's numbers mean nothing.

So the bucket can't be random, and it can't be String.hashCode either. Dart doesn't promise that hashCode is the same across runs, isolates or platforms. Fine for a Map; wrong for anything stored, sent or shared.

FlagKit uses FNV-1a, a 32-bit hash that's a few lines long:
→ the same in every language, so a server could compute the same bucket
→ pinned by its published test vectors in the tests, so it can never change by accident (changing it would reshuffle every user of every rollout)

Then:
1️⃣ bucket = FNV-1a("flagKey:unit") % 10,000
2️⃣ the unit is the user id, or the install's anonymous id when signed out
3️⃣ in the rollout if bucket < percentage × 100

Each detail does a job:
→ The flag key is in the hash. Without it, the same users would be first in every rollout. A test counts the overlap.
→ "Below the threshold" is monotonic by construction. Raising 10 % to 25 % only adds users; nobody who had the feature loses it.
→ Signed out, a user keeps their answer across launches; signed in, across devices.

The dashboard shows it to the bucket: "outside its 25 % rollout (bucket 2679 of 10,000, not below 2500)".

Next post: targeting rules that fail closed.

🔗 Source code: link in the first comment.

How does your team pick who gets a feature first? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #ABTesting #Hashing #SDK #Experimentation #LearningInPublic`,
});
