import { definePost } from '../../lib/factories';

// 5 — Cursor pagination, against the offsets both native editions used.
export default definePost({
  title: 'Cursors, not page numbers',
  highlightWord: 'Cursors',
  subtitle: 'Both native editions paged by offset. In a live feed, that shows posts twice.',
  layout: 'versus',
  quote: 'An offset describes the list as it is now. A cursor survives the list changing.',
  layoutData: {
    left: {
      title: 'Offset',
      tag: 'Android and iOS editions',
      points: [
        '“Page 2” means “skip the first 6”',
        'A new post on top shifts every page',
        'The last post of page 1 shows up again',
      ],
    },
    right: {
      title: 'Cursor',
      tag: 'this edition',
      points: [
        '“After this post” names a position',
        'New posts land above it; pages never shift',
        'No repeats, no gaps, endless scroll',
      ],
    },
    favor: 'right',
    verdict: 'Each page ends with an opaque cursor; the next request asks for the posts after it.',
  },
  linkedInCaption: `Project 02 • Post 5/8 — ConnectHub (Flutter)

Infinite scroll has a bug that's easy to miss in testing and easy to see in production: the same post, twice.

Here's how it happens with offset paging (which both native editions of this app used):
→ You load page 1: posts 1–6.
→ Someone publishes a new post. It goes to the top.
→ You scroll, and the app asks for "skip 6, take 6".
→ But everything moved down by one. Your old post 6 is now number 7, and it comes back on page 2.

An offset describes the list as it is right now. In a live feed, "now" keeps changing.

ConnectHub pages by cursor instead:
→ every page ends with an opaque cursor from the server
→ the next request asks for "the posts after this cursor"
→ new posts land above it, so pages never shift: no repeats, no gaps

Two related details:
→ Pull to refresh starts a new window, and load-more only ever continues the window its cursor came from.
→ Refresh and load-more take turns. Without that, a slow load-more could append page 3 to a brand-new page 1.

Plus honest footers: a Retry when a page fails, and "You're all caught up" at the end.

Next post: the database grew four times. How do you change a schema without losing a single cached row?

🔗 Source code: link in the first comment.

Offset or cursor: which does your API use, and has it bitten you? 👇

#Flutter #Dart #FlutterDev #Pagination #APIDesign #InfiniteScroll #MobileDevelopment #BackendDevelopment #LearningInPublic`,
});
