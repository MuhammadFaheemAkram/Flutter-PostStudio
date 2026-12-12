import { definePost } from '../../lib/factories';

// 7 — The honest ending: the costs, and when not to modularize.
export default definePost({
  title: 'Don’t split a small app',
  highlightWord: 'small app',
  subtitle: 'ModularHub is small so the structure is readable. Your small app probably shouldn’t copy it.',
  layout: 'reflection',
  quote: 'Modules are a tool for teams and time. Without either, they’re overhead.',
  layoutData: {
    statement: 'Packages turn boundaries into errors. They also turn one decision into many.',
    points: [
      '16 pubspecs and 16 public API files to keep in step',
      'Code generation configured in six packages',
      'Moving a type across a boundary: exports, imports, maybe a rule',
      'A screen opened through an interface, not an import',
      'Worth it with several teams, long-lived features, or reusable packages',
    ],
  },
  linkedInCaption: `Project 08 • Post 7/7 — ModularHub (Flutter)

Six posts on splitting an app into 16 packages. Here's the part architecture posts usually skip: most apps shouldn't.

The costs are real:

→ More files in step. 16 pubspec.yaml files, 16 public API files, a build configuration per package that generates code.

→ Code generation everywhere. freezed, json_serializable, drift and injectable run in six packages: one command, six configurations.

→ Refactors take more steps. Moving a type from a feature to core_model means changing exports, imports, and possibly the rules table.

→ Indirection. A feature opens another feature's screen through an interface instead of a direct import. Clean, but one more hop to follow when reading.

→ Every new dependency is a decision, written down, with a reason.

ModularHub accepts all of that on purpose: the app is small so the structure is easy to read. But the structure pays off for different reasons:
→ several teams, each owning packages with a contract at the edge
→ long-lived features that must not tangle
→ packages worth reusing in another app
→ test suites that run per package

For a solo app with four screens, clean folders and import rules are plenty. Reach for packages when the boundaries keep breaking, not before.

That wraps Project 08. Next up: Project 09, RoamReady: offline-first done properly.

🔗 Source code: link in the first comment.

At what size did modularizing pay off for you? 👇

#Flutter #Dart #FlutterDev #Modularization #SoftwareArchitecture #TechDebt #EngineeringLeadership #MobileDevelopment #LearningInPublic`,
});
