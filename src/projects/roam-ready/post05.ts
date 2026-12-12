import { definePost } from '../../lib/factories';

// 5 — User data as a copy: no foreign key to the server's cache.
export default definePost({
  title: 'Saved places outlive the cache',
  highlightWord: 'outlive the cache',
  subtitle: 'A saved place is the user’s own copy, with no foreign key to the server’s data.',
  layout: 'versus',
  quote: 'What the user made shouldn’t depend on what the server still lists.',
  layoutData: {
    left: {
      title: 'A foreign key',
      tag: 'to the cache',
      points: ['CASCADE: Clear cache deletes your saves', 'RESTRICT: Clear cache fails', 'A place the server drops takes your trip stop'],
    },
    right: {
      title: 'A copy',
      tag: 'the user’s own',
      points: ['Survives Clear cache', 'Survives a place the server drops', 'Refreshed by a sync while it’s still listed'],
    },
    favor: 'right',
    verdict: 'Trip stops do cascade, from saved places: a stop is a saved place. Unsave one, and Undo restores both.',
  },
  linkedInCaption: `Project 09 • Post 5/6 — RoamReady (Flutter)

You save a café in Paris and add it to Saturday's trip. A week later the server stops listing it. Or you tap Clear cache to free some space. What happens to your trip?

With the obvious schema, saved_places.place_id is a foreign key to places. Then you pick your poison:
→ ON DELETE CASCADE: Clear cache, or a server that drops the place, silently deletes your saved place, and its trip stops with it.
→ RESTRICT: Clear cache fails, and so does the sync's "delete what the server dropped".

Neither is acceptable, because they mix two kinds of data:
→ the cache: the server's, disposable, replaced by every sync
→ saved places and trips: the user's, made by them, never disposable

So in RoamReady a saved place is a copy. It keeps everything the Saved tab and a trip need (name, description, category, rating, photo, city) and has no foreign key to the cache at all.

→ Clear cache deletes cities and places. Saved places and trips stay.
→ The server drops a place. Your copy stays.
→ While the server still lists it, every sync refreshes your copy in the same transaction (one UPDATE … FROM places).

Foreign keys still matter, inside the user's own data: a trip stop is a saved place, so unsaving one removes its stops in one statement, and Undo brings both back.

Next post, the last on RoamReady: data that goes stale while nobody's looking.

🔗 Source code: link in the first comment.

Do you separate user data from cached server data? 👇

#Flutter #Dart #FlutterDev #OfflineFirst #DatabaseDesign #SQLite #DataModeling #drift #LearningInPublic`,
});
