import { definePost } from '../../lib/factories';

// 3 — FTS5, kept in sync by triggers: no Dart code writes the index.
export default definePost({
  title: 'An index that can’t go stale',
  highlightWord: 'can’t go stale',
  subtitle: 'Full-text search with SQLite FTS5. Triggers keep it in sync, so no Dart code ever writes to it.',
  layout: 'code',
  quote: 'The best way to keep two things in sync is to let the database do it.',
  layoutData: {
    language: 'sql',
    filename: 'search.drift',
    code: [
      'CREATE VIRTUAL TABLE search_index USING fts5(',
      '  kind UNINDEXED,',
      '  ref_id UNINDEXED,',
      '  title,',
      '  body,',
      "  tokenize = 'unicode61 remove_diacritics 2'",
      ');',
      '',
      'CREATE TRIGGER search_roadmaps_update AFTER UPDATE ON roadmaps BEGIN',
      "  DELETE FROM search_index WHERE kind = 'roadmap' AND ref_id = old.id;",
      '  INSERT INTO search_index (kind, ref_id, title, body)',
      "    VALUES ('roadmap', new.id, new.title, new.description);",
      'END;',
    ].join('\n'),
    highlightLines: [6, 9],
    notes: [
      '“café” finds “cafe”: diacritics are folded away.',
      'Insert, update and delete on each of 5 tables: 15 triggers.',
    ],
  },
  linkedInCaption: `Project 04 • Post 3/6 — DevJourney (Flutter)

Search across roadmaps, topics, notes, resources and challenges, as you type, ranked by relevance. On the phone, offline.

DevJourney does it with FTS5, the full-text search engine built into SQLite (drift enables it with one line in build.yaml).

The index is one virtual table: a title, a body, and which row it points to. The interesting part is how it stays current:

→ 15 triggers: insert, update and delete on each of the five content tables.
→ Add a note: a trigger indexes it. Edit it: the trigger replaces the entry. Delete it: gone from the index.
→ No Dart code ever writes to the index, so no code path can forget to.

The query side:
→ bm25() ranks results, with the title weighted 10× the body
→ highlight() and snippet() mark the matches, so the UI can bold them
→ the tokenizer folds accents, so "café" finds "cafe"
→ results are watched like any drift query: edit a note and the results update

And one deliberate gap: challenge hints aren't indexed. Searching for an answer shouldn't hand you the answer.

Both native specs asked for a "debounced search". This one is a search engine.

Next post: why the text you type into a search box is code, and how to make it safe.

🔗 Source code: link in the first comment.

Have you used SQLite's FTS5 in a mobile app? 👇

#Flutter #Dart #FlutterDev #SQLite #FullTextSearch #FTS5 #drift #MobileDevelopment #LearningInPublic`,
});
