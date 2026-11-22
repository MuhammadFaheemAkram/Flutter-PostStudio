import { definePost } from '../../lib/factories';

// 5 — "Mark done" from the notification, in a background isolate.
export default definePost({
  title: 'Done, without opening the app',
  highlightWord: 'without opening',
  subtitle: '“Mark done” runs the same business rules in a second isolate, and the open screen updates live.',
  layout: 'sequence',
  quote: 'A background task is a second app. Give it the same rules, and one database.',
  layoutData: {
    actors: ['Notification', 'Background', 'drift', 'Habit screen'],
    steps: [
      { from: 'Notification', to: 'Background', label: '“Mark done”', detail: 'an entry-point function' },
      { from: 'Background', to: 'Background', label: 'open a small graph', detail: 'getIt is empty here' },
      { from: 'Background', to: 'drift', label: 'markDone(habit)' },
      { from: 'drift', to: 'Habit screen', label: 'stream re-emits', tone: 'ok' },
      { from: 'Background', to: 'Background', label: 'syncNotifications()', detail: 'the plan, re-diffed' },
    ],
    note: 'drift’s shareAcrossIsolates: one server owns the only connection, so the isolates never write at once and each sees the other’s changes.',
  },
  linkedInCaption: `Project 05 • Post 5/6 — Momentum (Flutter)

A reminder says "Read for 20 minutes". You already did it. Tap "Mark done" right in the notification, and it's logged, without opening the app.

That tap doesn't run in your app's main isolate. Flutter starts a separate one, with its own memory, and calls a top-level function marked @pragma('vm:entry-point'). Three things make it work:

1️⃣ Same rules, no service locator. get_it is empty in that isolate. So it builds a small dependency graph by hand from the same classes the app uses: the same "mark done" use case, the same repositories, the same notification sync.

2️⃣ One database, two isolates. drift's shareAcrossIsolates runs one database server that owns the only connection. Both isolates talk to it, so they never write the file at once, and each one's streams see the other's writes. That's why the open habit screen updates live when the notification is tapped.

3️⃣ Preferences don't share. SharedPreferencesWithCache keeps a cache per isolate, so a stale copy could overwrite the other's change. The app writes only the keys that changed, and reloads on resume.

The same setup runs a periodic background task (via workmanager, about every 6 hours): record new badges, back up, re-plan notifications.

Checked on a real flow: on an Android 16 emulator, "Mark done" in the shade completed the habit while its open page updated.

Next post, the last on Momentum: two rows, one microsecond apart, in the wrong order.

🔗 Source code: link in the first comment.

Have you shared a database between isolates? 👇

#Flutter #Dart #FlutterDev #Isolates #BackgroundTasks #drift #Notifications #MobileDevelopment #LearningInPublic`,
});
