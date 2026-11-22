import { definePost } from '../../lib/factories';

// 2 — Server-confirmed writes: the opposite of ConnectHub's optimistic likes.
export default definePost({
  title: 'No optimistic tickets',
  highlightWord: 'No optimistic',
  subtitle: 'A like can be shown at once. A ticket waits for the server: it’s a promise only the server can make.',
  layout: 'versus',
  quote: 'Be optimistic about what the user owns. Wait for what only the server can promise.',
  layoutData: {
    left: {
      title: 'Optimistic',
      tag: 'a like · Project 02',
      points: ['Shown at once', 'Rolled back if the server says no', 'Wrong for a second: harmless'],
    },
    right: {
      title: 'Server-confirmed',
      tag: 'a ticket · this app',
      points: [
        'Nothing written until the server answers',
        'Ticket + place counts: one transaction',
        'A failure leaves nothing behind',
      ],
    },
    favor: 'right',
    verdict: 'A unique index (one active ticket per event) is the last guard against a double booking.',
  },
  linkedInCaption: `Project 06 • Post 2/6 — Evently (Flutter)

In Project 02, a like appeared the instant you tapped, and rolled back if the server refused. For tickets, Evently does the opposite. On purpose.

Why not show the ticket at once? Because a ticket is a promise of a place, and only the server can make it. An optimistic ticket would be on screen, QR code and all, before it exists. Someone screenshots it, the server says "sold out", and the rollback comes too late.

So the booking waits:

1️⃣ The RSVP form sends the request. Nothing is written yet.
2️⃣ The (fake) server checks everything again: cancelled, already started, sold out, already going.
3️⃣ Its answer is checked too: an answer for a different event is refused.
4️⃣ Then one drift transaction writes the ticket and the event's new place counts together. Either both land or neither does; a test proves the ticket disappears when the event write is refused.
5️⃣ A partial unique index allows one active ticket per event: the database's own last guard against a double booking.

Both native specs fake the confirmation inside the app. Here the decision lives on the server side, which is the shape a real backend needs.

Saves and bookmarks still work offline: they're the user's own notes. Bookings wait for the network.

Next post: one event, three clocks.

🔗 Source code: link in the first comment.

Where do you draw the line between optimistic and confirmed? 👇

#Flutter #Dart #FlutterDev #drift #SQLite #OfflineFirst #MobileArchitecture #SoftwareEngineering #LearningInPublic`,
});
