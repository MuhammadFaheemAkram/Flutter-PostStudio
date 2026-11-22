import { definePost } from '../../lib/factories';

// 4 — A check character (Luhn mod N) on ticket codes.
export default definePost({
  title: 'Typos caught at the door',
  highlightWord: 'at the door',
  subtitle: 'A check character catches typos: Luhn mod N, over 32 characters.',
  layout: 'code',
  quote: 'Validate at the edge: a typo caught by arithmetic never reaches a lookup.',
  layoutData: {
    language: 'dart',
    filename: 'ticket_codes.dart · simplified',
    code: `const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // 32
int _luhnSum(String chars, {required bool doubleFirst}) {
  var sum = 0, double = doubleFirst;
  for (var i = chars.length - 1; i >= 0; i--) {
    var addend = alphabet.indexOf(chars[i]);
    if (double) {
      addend *= 2;
      addend = addend ~/ 32 + addend % 32; // a permutation
    }
    sum += addend;
    double = !double;
  }
  return sum; // valid when sum % 32 == 0
}`,
    highlightLines: [1, 8],
    notes: [
      'No 0, O, 1 or I: codes are read aloud and typed from screenshots.',
      'Doubled, then folded back into 0–31: no two values collide.',
    ],
  },
  linkedInCaption: `Project 06 • Post 4/6 — Evently (Flutter)

A ticket code gets read aloud at a door, or typed from a screenshot. Sooner or later someone types a K for an X.

Evently's codes look like EVT-K7QM-4XNG. The last character is a check character over the seven before it, so a mistyped code is rejected by arithmetic before any lookup.

Two decisions:

🔤 A 32-character alphabet without 0, O, 1 and I. Those are the pairs people confuse.

🧮 Luhn mod N for the check: the same idea as the last digit of a card number, generalised from 10 digits to 32 characters. From the right, every other value is doubled, then folded back into range, and the total must be a multiple of 32. It catches every single mistyped character, and nearly every swap of two neighbours.

The first version wasn't Luhn. It was a weighted sum: position × value, mod 32. It looked fine, until an exhaustive test (every character, at every position, replaced by every other) found a hole: with an even weight, two characters 16 apart give the same result mod 32. "K" became "3" and the code still passed.

Luhn's doubling avoids that because it stays a permutation: no two values become the same. The exhaustive test now passes, and a mutation that removes the doubling fails it.

Only the (fake) server generates codes; the app only checks them.

Next post: the bug a fixed test clock hid.

🔗 Source code: link in the first comment.

Have you ever designed an ID humans have to type? 👇

#Flutter #Dart #FlutterDev #Algorithms #Validation #Testing #SoftwareEngineering #MobileDevelopment #LearningInPublic`,
});
