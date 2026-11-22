import { definePost } from '../../lib/factories';

// 5 — drift silently dropped two triggers; a probe found it.
export default definePost({
  title: 'Two triggers vanished',
  highlightWord: 'vanished',
  subtitle: 'The code compiled, the tests passed, and topics were never searchable.',
  layout: 'pitfall',
  quote: 'Test what a trigger does, not that it exists.',
  layoutData: {
    trap: {
      title: 'A nested replace() in a trigger',
      body: 'The topic triggers turned a JSON list into text with replace() calls. drift’s parser read REPLACE as the SQL keyword.',
    },
    consequence: {
      title: 'Both triggers left out, silently',
      body: 'No error, no warning: the generated code just didn’t have them. A probe found seven catalog rows and four in the index.',
    },
    fix: {
      title: 'json_each, and a test per trigger',
      body: 'The text is built with json_each. Each trigger is tested by what it does: write a row, search for it.',
    },
  },
  linkedInCaption: `Project 04 • Post 5/6 — DevJourney (Flutter)

Search worked. The tests passed. And topics, the main thing people search for, were never in the index.

What happened:

🔴 The trap
A topic's search text includes its objectives, stored as a JSON list. The trigger that indexed topics turned that list into plain text with nested replace() calls.

🟠 The consequence
drift parses the SQL in .drift files to generate code. Its parser read REPLACE in replace( as the SQL keyword (as in INSERT OR REPLACE), and quietly left both topic triggers out of the generated code.

No build error. No warning. The other 13 triggers worked, so search returned results, just never a topic.

It was found by a probe, not a test: a quick count of catalog rows versus index entries. Seven rows, four indexed.

🟢 The fix
→ The text is now built with json_each, which needs no replace() at all.
→ More importantly, every trigger is tested by its behaviour: insert a row, search for it, update it, search again, delete it, check it's gone.

A test that a trigger exists would have passed. Only a test of what it does caught this.

Next post, the last on DevJourney: five tabs and a navigation drawer.

🔗 Source code: link in the first comment.

What's the sneakiest "silently does nothing" bug you've hit? 👇

#Flutter #Dart #FlutterDev #SQLite #drift #Debugging #Testing #MobileDevelopment #LearningInPublic`,
});
