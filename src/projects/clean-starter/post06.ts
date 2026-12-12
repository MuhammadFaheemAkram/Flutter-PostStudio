import { definePost } from '../../lib/factories';

// 6 — The template's own checks: rename and strip, run on fresh copies.
export default definePost({
  title: 'It failed its own guide',
  highlightWord: 'its own guide',
  subtitle: 'Renaming and removing the sample were run on fresh copies. Three things broke.',
  layout: 'truthTable',
  quote: 'A template’s README is a claim. Run it on a fresh copy, and it becomes a fact.',
  layoutData: {
    columns: ['the step', 'what broke', 'the fix'],
    rows: [
      { cells: ['remove the sample', 'an empty drift database: a warning, so CI fails', 'ignore it in generated code, with a comment'] },
      { cells: ['rename', 'dart fix --apply rewrote test stubs', 'only --code=directives_ordering'], highlighted: true },
      { cells: ['rename', 'the script’s tests named the old package', 'read the names from the project'] },
    ],
    note: 'Now proven: the renamed copy analyzes, passes all 385 tests and builds on Android and iOS; a second run changes nothing.',
  },
  linkedInCaption: `Project 07 • Post 6/6 — Clean Starter (Flutter)

A starter template makes two promises: "rename it with this script" and "delete the sample like this". Most templates never check either.

For Clean Starter, both were run on fresh copies of the repo, by the guide's exact steps, with a script so they repeat. Both failed the first time.

1️⃣ Removing the sample. With no tables left, drift's generated database code keeps an unused field. That's a warning, and the template treats warnings as failures, so CI went red. Fix: build.yaml ignores unused_field in generated code only, with a comment saying why.

2️⃣ Renaming, part one. A new package name changes the import order, so the guide said "run dart fix --apply". That applied every available fix, including one that rewrote async {} test stubs into return null;, which another lint then flagged. Fix: run only the fix the rename needs, --code=directives_ordering.

3️⃣ Renaming, part two. The rename script's own tests hard-coded the template's names, so after a rename they failed. Fix: they read the current names from the project, exactly as the script does. That also makes the script safe to run twice: a second run changes nothing.

Now it's proven, not promised:
→ the rename changes 111 files; the copy analyzes cleanly, passes all 385 tests and builds for Android and iOS as "My Tasks"
→ the stripped copy has no file named task*, analyzes cleanly and passes its remaining 138 tests

That wraps Project 07. Next up: Project 08, ModularHub, the same idea taken further: an app split into 16 packages.

🔗 Source code: link in the first comment.

Have you ever run your own README's steps on a clean machine? 👇

#Flutter #Dart #FlutterDev #DeveloperExperience #StarterTemplate #Tooling #CI #OpenSource #LearningInPublic`,
});
