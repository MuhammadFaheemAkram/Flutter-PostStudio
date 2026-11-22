import { definePost } from '../../lib/factories';

// 2 — Catalog apart from user state; INSERT OR REPLACE would cascade.
export default definePost({
  title: 'Syncs never touch progress',
  highlightWord: 'never touch',
  subtitle: 'The catalog and your progress live in different tables. One SQL word would still have wiped it.',
  layout: 'widgetTree',
  quote: 'In SQLite, REPLACE means delete, then insert. And delete cascades.',
  layoutData: {
    roots: [
      {
        label: 'catalog',
        kind: 'synced',
        note: 'updated by the server',
        children: [{ label: 'roadmaps' }, { label: 'topics' }, { label: 'resources · challenges' }],
      },
      {
        label: 'yours',
        kind: 'on device',
        highlighted: true,
        note: 'keyed by catalog ids',
        children: [
          { label: 'topic_progress', highlighted: true, note: 'a row per completed topic' },
          { label: 'notes · bookmarks' },
          { label: 'goals · challenge_states' },
        ],
      },
    ],
    note: 'The sync upserts with ON CONFLICT DO UPDATE, never INSERT OR REPLACE. A test completes a topic, adds a note, syncs again, and checks both are still there.',
  },
  linkedInCaption: `Project 04 • Post 2/6 — DevJourney (Flutter)

Both native specs of DevJourney store a roadmap's completion percentage on the roadmap row itself. The server's data and the user's data, mixed in one table.

The Flutter edition splits them:
📚 catalog tables (roadmaps, topics, resources) are the server's, and a sync may rewrite them at any time
👤 user tables (progress, notes, bookmarks, goals) are yours, and point at the catalog by id

So a sync can update the catalog freely. It never needs to merge anything with your progress. Completion is derived from your rows, so a new topic arriving lowers your percentage, as it should.

Clean. And still one word away from disaster.

The obvious way to "insert or update" a row in SQLite is INSERT OR REPLACE. But REPLACE doesn't update: it deletes the old row, then inserts a new one. And the user tables reference topics with ON DELETE CASCADE.

So every sync would have deleted every topic, cascaded the delete to your progress, notes and bookmarks, then re-inserted empty topics. No error. Just an empty app after a refresh.

The fix is the upsert that really updates: INSERT … ON CONFLICT(id) DO UPDATE (drift's insertOnConflictUpdate), in one transaction, parents first.

And a test that does exactly what a user would: complete a topic, write a note, sync again, check both survived. Swap in INSERT OR REPLACE and that test fails.

Next post: full-text search, where SQLite keeps the index in sync for you.

🔗 Source code: link in the first comment.

Have you used INSERT OR REPLACE thinking it was an update? 👇

#Flutter #Dart #FlutterDev #SQLite #SQL #DataModeling #OfflineFirst #MobileDevelopment #LearningInPublic`,
});
