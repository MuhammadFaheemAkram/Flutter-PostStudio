import { definePost } from '../../lib/factories';

// 3 — Boundaries the tools enforce: analyzer errors and a dependency checker.
export default definePost({
  title: 'The tools say no',
  highlightWord: 'say no',
  subtitle: 'Every shortcut across a boundary fails somewhere: in the editor, or in CI.',
  layout: 'truthTable',
  quote: 'A rule a tool checks is a rule. Everything else is a wish.',
  layoutData: {
    columns: ['the shortcut', 'stopped by'],
    rows: [
      { cells: ['import a package you didn’t declare', 'the analyzer, as an error'] },
      { cells: ['import another package’s lib/src/', 'the analyzer, as an error'] },
      { cells: ['declare one feature in another', 'the checker: “ask AppNavigator”'], highlighted: true },
      { cells: ['add Flutter to the domain', 'the checker: pure stays pure'] },
      { cells: ['ship core_testing', 'the checker: dev only'] },
      { cells: ['change a pubspec, not the graph doc', 'the checker: the doc is stale'], highlighted: true },
    ],
    note: 'tool/check_dependencies.dart reads every pubspec.yaml, in CI, on every push.',
  },
  linkedInCaption: `Project 08 • Post 3/7 — ModularHub (Flutter)

Packages only help if crossing a boundary actually fails. In ModularHub, every shortcut is stopped, at one of two layers.

🔴 The analyzer, in the editor. Two lints are raised to errors:
→ depend_on_referenced_packages: a package can only import what its pubspec.yaml declares
→ implementation_imports: never another package's lib/src/
Together they make the declared dependencies the real ones.

🟠 A dependency checker, in CI. tool/check_dependencies.dart is plain Dart. It reads every pubspec.yaml in the workspace and checks:
→ each package's dependencies against a rules table
→ no feature on a feature, no feature on a data package
→ the four pure packages never name the Flutter SDK, even in their tests
→ core_testing appears only under dev_dependencies
→ every package folder is in the workspace, and there's no cycle

Its errors say what to do instead. Add feature_articles to feature_bookmarks and it answers: ask AppNavigator (core_navigation) to go there instead.

🟢 And the picture can't lie. The checker also generates the Mermaid dependency graph in the docs from the pubspecs, and CI fails when the committed doc differs.

How do I know the checks work? The checker's 19 tests break a copy of the real workspace one rule at a time. And the final pass broke the boundaries in the real workspace and watched CI's commands fail.

Next post: so how does Bookmarks open an article?

🔗 Source code: link in the first comment.

Do you enforce architecture rules in CI? 👇

#Flutter #Dart #FlutterDev #Modularization #StaticAnalysis #CI #SoftwareArchitecture #CodeQuality #LearningInPublic`,
});
