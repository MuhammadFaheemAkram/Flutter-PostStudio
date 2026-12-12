import { definePost } from '../../lib/factories';

// 5 — Expired flags are still served: status decides effort, never answers.
export default definePost({
  title: 'Expired still beats a default',
  highlightWord: 'beats a default',
  subtitle: 'An old answer from the server is better than none. The cache’s age changes how hard to refresh.',
  layout: 'versus',
  quote: 'Status decides effort, never answers.',
  layoutData: {
    left: {
      title: 'Expired → defaults',
      tag: 'drop old flags',
      points: ['Two days offline: the kill switch is forgotten', 'A 25 % rollout snaps back', 'The app flips between two behaviours'],
    },
    right: {
      title: 'Expired → still served',
      tag: 'FlagKit',
      points: ['The server’s last word stands', 'A refresh at every trigger', 'Defaults only when nothing is cached'],
    },
    favor: 'right',
    verdict: 'Fresh, stale, expired, empty: the status only decides when to refresh. Reads use whatever is cached.',
  },
  linkedInCaption: `Project 11 • Post 5/7 — FlagKit (Flutter)

FlagKit's cache has a status: fresh, stale, expired or empty. So what should a read return when the cache is expired?

The tempting answer: expired means untrustworthy, so fall back to the defaults the app shipped with.

Walk through what that does. A payment provider fails, and the team flips a kill switch off for the new payment flow. A user is offline on a long trip, and after a day their cached flags expire. The SDK falls back to the shipped default: on. The broken flow comes back, exactly where nobody can refresh.

The same goes for rollouts and targeting: a user in the classic 75 % suddenly gets the default, and the app flips between two behaviours depending on the cache's age.

So FlagKit's rule: the status decides effort, never answers.
→ Fresh (under an hour, by default): no refresh.
→ Stale: served, and refreshed at the next trigger (launch, resume, reconnect, the cache turning stale).
→ Expired (a day or more): still served. It only means "try harder": a refresh at every trigger, and a warning on the dashboard.
→ Empty: the only status that reads the callers' defaults (a first launch, or after Clear cache). With nothing cached, initialize can wait briefly for the first fetch (startupWait).

The server's last word, however old, is more recent than anything compiled into the app.

One more rule makes it safe: a refresh that fails changes nothing. The cache is replaced only by a valid config, in one transaction.

Next post: why the sample app never writes a flag key.

🔗 Source code: link in the first comment.

Would your app fall back to defaults here? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #Caching #OfflineFirst #SDK #Resilience #LearningInPublic`,
});
