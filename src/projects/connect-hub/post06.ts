import { definePost } from '../../lib/factories';

// 6 — Four schema versions, every upgrade path tested.
export default definePost({
  title: 'Four schemas, zero lost rows',
  highlightWord: 'zero lost rows',
  subtitle: 'The cache grew with every feature. Every upgrade path, from any version to any later one, is tested.',
  layout: 'timeline',
  quote: 'A migration you haven’t run from every old version is a migration you’re hoping works.',
  layoutData: {
    entries: [
      { tag: 'v1', title: 'The feed', detail: 'users, posts, the feed window, bookmarks' },
      { tag: 'v2', title: 'Comments', detail: 'with a count that agrees on every screen' },
      { tag: 'v3', title: 'Recent searches', detail: 'the first table only the app owns' },
      { tag: 'v4', title: 'Chat and activity', detail: 'conversations, messages, notifications', highlighted: true },
    ],
    note: 'drift_dev make-migrations exports each schema and generates the steps. One test runs all 6 paths (1→2 … 3→4); three more check that no cached row is lost.',
  },
  linkedInCaption: `Project 02 • Post 6/8 — ConnectHub (Flutter)

ConnectHub's local database changed four times as features arrived:

v1 → the feed: users, posts, bookmarks
v2 → comments
v3 → recent searches (the first data only the app owns)
v4 → chat and notifications

Every change is a migration, and migrations are where apps quietly lose data. Someone on v1 who skips two updates jumps straight to v4. Did anyone test that path?

Here, yes. drift has the tooling for it:

→ drift_dev make-migrations exports a snapshot of every schema version to the repo.
→ It generates the migration steps, and each step only sees the tables as they were at its version. So an old step keeps working, however much later versions change.
→ It generates a test that upgrades from every old version to every newer one: 1→2, 1→3, 1→4, 2→3, 2→4, 3→4. A new version adds its paths automatically.
→ Three more tests fill the old database with data and check every row survives the upgrade.

One more lesson from this phase: SQLite ships with foreign keys switched off, per connection. Without PRAGMA foreign_keys = ON at open, every ON DELETE CASCADE in the schema is silently ignored.

Next post: a chat where a retry can never post the same message twice.

🔗 Source code: link in the first comment.

Do you test your database migrations, or do you trust them? 👇

#Flutter #Dart #FlutterDev #drift #SQLite #DatabaseMigrations #Testing #MobileDevelopment #LearningInPublic`,
});
