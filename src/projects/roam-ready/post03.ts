import { definePost } from '../../lib/factories';

// 3 — The cache policy, with defined boundaries.
export default definePost({
  title: 'Stale needs a number',
  highlightWord: 'a number',
  subtitle: 'The native specs name Fresh, Stale and Expired. This edition says where each one ends.',
  layout: 'truthTable',
  quote: 'If two people can disagree about whether data is stale, the policy isn’t written yet.',
  layoutData: {
    columns: ['age since the last sync', 'status', 'the screen'],
    rows: [
      { cells: ['nothing cached, or never synced', 'Empty', 'Download the guide'] },
      { cells: ['under 1 day', 'Fresh', 'no banner'] },
      { cells: ['1 day, up to 4', 'Stale', '“Synced 2 days ago” · Refresh'], highlighted: true },
      { cells: ['4 days or more', 'Expired', '“may be out of date” · Refresh'] },
    ],
    note: 'One setting (“stale after”, a day by default); expired is 4×. Half-open: exactly 1 day is stale. A sync time in the future counts as fresh.',
  },
  linkedInCaption: `Project 09 • Post 3/6 — RoamReady (Flutter)

Both native specs for this app say: show whether data is Fresh, Stale or Expired. Neither says where one ends and the next begins.

That gap is where bugs live. Is data synced exactly 24 hours ago fresh or stale? What if the phone's clock moved backwards? What if the cache was cleared but the log still remembers a sync?

So RoamReady writes the policy down, as one pure function with every edge tested:

→ Empty: nothing cached, or cached but never synced (nothing vouches for it)
→ Fresh: younger than "stale after"
→ Stale: from "stale after" up to 4 × that
→ Expired: 4 × "stale after" or older

The rules at the edges:
1️⃣ Half-open intervals. Exactly one day old is already stale; exactly four is already expired.
2️⃣ A sync time in the future (the clock moved back) counts as age zero: fresh, never a negative age.
3️⃣ Nothing cached is Empty, whatever the log says.

"Stale after" is one setting: 1 minute (for demos), 1 hour, 6 hours, a day (the default) or 3 days. The rule is shown in words in Settings and the Sync Center, and every status has an icon and a word, never only a colour.

The tests sit on every edge: a millisecond under, exactly at, a time in the future, an empty cache with an old log.

Next post: two taps, one sync.

🔗 Source code: link in the first comment.

How does your app decide data is too old? 👇

#Flutter #Dart #FlutterDev #Caching #OfflineFirst #DomainModeling #Testing #MobileArchitecture #LearningInPublic`,
});
