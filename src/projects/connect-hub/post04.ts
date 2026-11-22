import { definePost } from '../../lib/factories';

// 4 — Optimistic likes: apply at once, keep the old state, roll back on refusal.
export default definePost({
  title: 'Like first, ask later',
  highlightWord: 'ask later',
  subtitle: 'The heart fills before the server answers. If it says no, the tap is undone, and the app says so.',
  layout: 'fork',
  quote: 'Optimistic UI isn’t guessing. It’s remembering what to put back.',
  layoutData: {
    trigger: { title: 'tap ♥', detail: 'on the Feed, a post, search, bookmarks' },
    immediate: {
      title: 'applyLike()',
      detail: 'the cached row changes: heart filled, count + 1. The old state is kept.',
    },
    question: 'the server answers',
    outcomes: [
      { tone: 'ok', title: 'accepted', detail: 'store the server’s count: it includes everyone else’s likes' },
      { tone: 'fail', title: 'refused', detail: 'write the old state back, and a SnackBar says it didn’t go through' },
    ],
    note: 'One request per post at a time: a second tap while the first is in flight is ignored.',
  },
  linkedInCaption: `Project 02 • Post 4/8 — ConnectHub (Flutter)

Tap a heart in ConnectHub and it fills instantly. The server hasn't answered yet.

That's an optimistic update: show the result you expect, before it's confirmed. It makes an app feel fast. It also makes it easy to lie to the user, unless you plan for the "no".

Here's the whole flow:

1️⃣ The tap writes to the local database at once: heart filled, count + 1. Every screen showing that post updates, because they all read the same cached row.

2️⃣ The method keeps the state from before the tap. That's the important line.

3️⃣ The request goes to the server.

✅ Accepted → store the server's count, not ours. Other people liked it too in the meantime.
❌ Refused → write the old state back, and tell the user with a SnackBar. No silent failure, no heart that lies.

A detail that bites if you skip it: tap the heart twice quickly and you get two requests racing each other. ConnectHub allows one request per post at a time; a tap while one is in flight is ignored.

And where it's not used: a new comment isn't optimistic. It needs an id and a timestamp only the server can give, so it appears once the server accepts it.

Next post: why the feed pages by cursor, and why both native editions got this wrong.

🔗 Source code: link in the first comment.

Optimistic updates: always, never, or only for some actions? 👇

#Flutter #Dart #FlutterDev #OptimisticUI #UXDesign #OfflineFirst #MobileDevelopment #SoftwareArchitecture #LearningInPublic`,
});
