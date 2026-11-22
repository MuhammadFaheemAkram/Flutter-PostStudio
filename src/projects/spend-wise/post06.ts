import { definePost } from '../../lib/factories';

// 6 — Recurring transactions, exactly once, without a scheduler.
export default definePost({
  title: 'Exactly once, no scheduler',
  highlightWord: 'Exactly once',
  subtitle: 'Recurring bills are created when the app opens. A week away is caught up; a second run adds nothing.',
  layout: 'pipeline',
  quote: 'If running it twice is harmless, you can run it whenever you like.',
  layoutData: {
    steps: [
      { label: 'launch · resume', layer: 'trigger', detail: 'AppLifecycleListener: no background job' },
      { label: 'dueOccurrences()', layer: 'domain', detail: 'every date since the rule’s last run, up to today' },
      { label: 'INSERT OR IGNORE', layer: 'data', detail: 'UNIQUE (recurring_id, date): a date exists once' },
      { label: 'lastGeneratedOn = today', layer: 'data', detail: 'all in one transaction' },
    ],
    note: 'Monthly dates count from the start date: 31 Jan → 28 Feb → 31 Mar. Counting from the last one would stick at the 28th for good.',
  },
  linkedInCaption: `Project 03 • Post 6/6 — SpendWise (Flutter)

Rent on the 1st. A subscription on the 15th. Recurring transactions sound simple, until you ask: when do they get created?

The native specs planned a background job (WorkManager on Android, BGTaskScheduler on iOS) "if practical". Background jobs are not guaranteed to run, and when they do, they're hard to test.

SpendWise doesn't need one. It creates what's due when the app opens or comes back to the foreground:

1️⃣ For each active rule, work out every date due since its last run, up to today. Away for a week? All seven days are caught up.
2️⃣ Insert each occurrence with INSERT OR IGNORE, against a UNIQUE (rule, date) index. A date can only exist once.
3️⃣ Record today as the rule's last run.
4️⃣ All of it in one transaction.

The result is idempotent: run it twice, ten times, on every resume, and nothing is duplicated. That's what makes "just run it on launch" safe.

Two details that matter:
→ Delete an occurrence and it stays deleted: the last-run date has moved past it.
→ Monthly dates are always counted from the start date: 31 Jan → 28 Feb → 31 Mar. Count from the previous occurrence instead and you'd be stuck on the 28th forever.

And a bug the tests found: the run reported how many inserts it attempted, not how many the index let through. It now counts real inserts, and a test pins it.

That wraps Project 03. Next up: Project 04, DevJourney.

🔗 Source code: link in the first comment.

Background job, or catch-up on launch: what's your default? 👇

#Flutter #Dart #FlutterDev #Idempotency #SQLite #BackgroundTasks #Fintech #MobileDevelopment #LearningInPublic`,
});
