import { definePost } from '../../lib/factories';

// 1 — The opener: a feature flag SDK, the second SDK in the series.
export default definePost({
  title: 'FlagKit, flags that never fail',
  highlightWord: 'never fail',
  subtitle: 'A feature flag SDK for Flutter: an answer at once, offline, and able to say why.',
  layout: 'projectHero',
  quote: 'The code that answers “is this on?” runs on every screen. It can’t be clever there.',
  layoutData: {
    description:
      'Like a small Firebase Remote Config or LaunchDarkly, with a sample shop app and a dashboard that explains every flag.',
    editions: [
      { platform: 'Android', stack: 'Kotlin library' },
      { platform: 'iOS', stack: 'Swift package' },
      { platform: 'Flutter', stack: 'a Dart package', current: true },
    ],
    features: [
      'Reads: synchronous, typed, never throw',
      'One evaluation order, written down',
      'Rollouts: same bucket on every device',
      'Targeting that fails closed',
      '“Why am I seeing this?” on every read',
      '525 tests, 248 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 11 — FlagKit (Flutter)

A feature flag decides, while the app runs, what a user sees: the new home or the old one, a checkout rolled out to a quarter of users, a feature switched off in seconds when it breaks.

FlagKit is a small feature flag and remote config SDK for Flutter: a simplified Firebase Remote Config, LaunchDarkly or Statsig, small enough to read end to end. It's the second SDK in the series, after TrackLite.

Its one rule:

A flag read is synchronous, never throws, never waits for the network, and always returns a value. And every read can say where its value came from, and why.

So everything clever happens elsewhere: at a refresh, or when the user changes. The read itself is a lookup in memory.

The next posts:
→ the evaluation order: the first step that applies decides
→ rollouts that put a user in the same bucket on every device
→ targeting that fails closed
→ why expired flags are still served
→ flag keys that live in one file
→ a config version that never changed

The sample is a small shop: a home screen whose look is targeted by country, a checkout rolled out to 25 %, and a "Why am I seeing this?" line under each, down to the user's bucket.

🔗 Source code: link in the first comment.

Do you ship features behind flags? What do you use? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #RemoteConfig #SDK #MobileDevelopment #ContinuousDelivery #LearningInPublic`,
});
