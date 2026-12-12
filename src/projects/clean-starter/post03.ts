import { definePost } from '../../lib/factories';

// 3 — Three models per record: DTO, domain, row, with mappers that check.
export default definePost({
  title: 'Three models for one task',
  highlightWord: 'Three models',
  subtitle: 'The API’s JSON, the app’s model and the table’s row change for different reasons.',
  layout: 'pipeline',
  quote: 'Put a mapper where things change for different reasons. That’s where the change stops.',
  layoutData: {
    steps: [
      { label: 'TaskDto', detail: 'the server’s JSON, decoded with checked: true', layer: 'network' },
      { label: 'toTask()', detail: 'every rule checked; one bad record refuses the whole answer', layer: 'mapper' },
      { label: 'Task', detail: 'the app’s model: freezed, pure Dart', layer: 'domain' },
      { label: 'TaskRow', detail: 'drift’s row, with CHECKs as the last guard', layer: 'database' },
    ],
    note: 'A renamed JSON field or a new column stops at a mapper. Screens only ever see Task.',
  },
  linkedInCaption: `Project 07 • Post 3/6 — Clean Starter (Flutter)

One task, three classes: TaskDto, Task and TaskRow. Isn't that just boilerplate?

It is more code. But the three change for different reasons:
→ TaskDto changes when the API changes: a renamed field, a new format.
→ TaskRow changes when the table changes: a new column, a migration.
→ Task changes when the app's rules change.

With one class doing all three jobs, a renamed JSON field ripples into the database and every screen. With a mapper between each, the change stops at the mapper.

The mapper is also where the server's data gets checked, before anything is stored:

1️⃣ TaskDto is decoded by json_serializable with checked: true, so a damaged field fails with its name.
2️⃣ toTask() applies the app's own rules: an id and a title, lengths within limits, a due date that's a real day, times in UTC, an update not before the creation.
3️⃣ One broken record, or two with the same id, refuses the whole answer. Nothing is written; the user sees "the server's data looks damaged" instead of half a list.
4️⃣ The table's CHECK constraints are the last guard.

The same rules are used by the form (to show errors) and the use cases (to refuse), so a title the form rejects can't arrive from the server either.

Next post: a SnackBar that shows exactly once.

🔗 Source code: link in the first comment.

One model per layer, or one model everywhere: where do you land? 👇

#Flutter #Dart #FlutterDev #CleanArchitecture #DataModeling #SoftwareArchitecture #MobileDevelopment #CleanCode #LearningInPublic`,
});
