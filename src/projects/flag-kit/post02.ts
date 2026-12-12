import { definePost } from '../../lib/factories';

// 2 — The evaluation order: the first step that applies decides.
export default definePost({
  title: 'The first step that applies wins',
  highlightWord: 'applies wins',
  subtitle: 'Every read walks the same order. The first step that applies decides.',
  layout: 'pipeline',
  quote: 'A flag system is an ordered list of reasons. The order is the product.',
  layoutData: {
    steps: [
      { label: 'a local override?', detail: 'a developer’s, from the dashboard', layer: 'override' },
      { label: 'unknown, or another type?', detail: 'the caller’s default', layer: 'flagNotFound' },
      { label: 'switched off?', detail: 'the off value: the kill switch beats all below', layer: 'off' },
      { label: 'a rule that doesn’t match?', detail: 'the off value', layer: 'targetingMiss' },
      { label: 'a rollout?', detail: 'the value for its share, the off value for the rest', layer: 'rollout' },
      { label: 'otherwise', detail: 'the value', layer: 'fallthrough' },
    ],
    note: 'Each read returns its value, source and reason: “Why am I seeing this?”.',
  },
  linkedInCaption: `Project 11 • Post 2/7 — FlagKit (Flutter)

"Is new_checkout on for this user?" sounds like one question. In a real flag system it's six, asked in a fixed order, and the first one that applies decides.

FlagKit's order:

1️⃣ A local override? A developer forced a value from the debug dashboard. It wins over everything, so you can test any branch.

2️⃣ No such flag, or another type? The caller's default. getInt('feed_page_size', 20) gets 20, never an exception.

3️⃣ Switched off? The off value. The kill switch sits above targeting and rollouts on purpose: when a feature breaks, nothing below can keep it on.

4️⃣ Targeting rules that don't all match? The off value.

5️⃣ A rollout? The value for that share of the eligible users, the off value for the rest.

6️⃣ Otherwise, the value.

Two design choices hide in that list:
→ Targeting before the rollout. Targeting decides who's eligible; the rollout picks a share of them. The other way round, "25 %" would quietly mean a different share depending on the rules.
→ Every flag has an off value, not just booleans. So "modern" for 25 % and "classic" for the rest works for a string, a number or JSON.

And every read can explain itself: the value, where it came from (override, remote, cache, default) and the step that decided, with the user's bucket for a rollout. The sample shows it as "Why am I seeing this?".

The tests go beyond "each step works": a test per pair whose order matters. The kill switch beats matching rules; an override beats the kill switch.

Next post: how a rollout picks the same users on every device.

🔗 Source code: link in the first comment.

Can your app explain why a user sees a feature? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #SDK #SoftwareDesign #Testing #MobileDevelopment #LearningInPublic`,
});
