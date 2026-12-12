import { definePost } from '../../lib/factories';

// 2 — The package graph: app → features → domain → core.
export default definePost({
  title: '16 packages, one direction',
  highlightWord: 'one direction',
  subtitle: 'Every dependency points down: app → features → domain → core. Nothing points back up.',
  layout: 'widgetTree',
  quote: 'Draw the arrows first. The folders follow.',
  layoutData: {
    roots: [
      {
        label: 'modular_hub',
        kind: 'app',
        note: 'routes, theme, DI: the only one that knows everyone',
        children: [
          {
            label: 'feature_*',
            kind: '×4',
            note: 'never another feature, never a data package',
            highlighted: true,
            children: [
              { label: 'domain', kind: 'pure Dart', note: 'use cases, repository contracts' },
              { label: 'core_navigation', kind: 'pure Dart', note: 'AppNavigator' },
              { label: 'core_ui · core_designsystem', kind: 'UI' },
            ],
          },
          {
            label: 'core_data',
            kind: 'data',
            note: 'implements the domain’s contracts',
            children: [{ label: 'core_network · core_database · core_datastore' }],
          },
        ],
      },
    ],
    note: 'Four packages stay pure Dart, so their tests run with plain dart test. core_testing is only ever a dev dependency.',
  },
  linkedInCaption: `Project 08 • Post 2/7 — ModularHub (Flutter)

Splitting an app into packages is easy. Deciding which package may depend on which is the actual work.

ModularHub's rule fits in one line: app → features → domain → core. Every arrow points down; nothing points back up.

What that means in practice:

🧩 A feature never depends on another feature. Bookmarks doesn't know the Articles package exists. (How it still opens an article: post 4.)

🗄️ A feature never depends on a data package either. It gets its data through the domain's use cases, and never sees drift, the API or preferences.

🧠 The domain is pure Dart: repository contracts and use cases, no Flutter. core_data implements its contracts, so the arrow from data points at the domain, not the other way.

🧪 Four packages stay pure Dart (core_common, core_model, core_navigation, domain), so their tests run with plain dart test, no Flutter at all.

🏠 The app is the only package that depends on everything. It builds every feature's page in its routes, composes every package's DI, and owns the theme.

Every edge has a written reason in DEPENDENCY_GRAPH.md: why each feature needs core_ui (or doesn't), why core_data needs the domain. An edge without a reason doesn't get added.

Next post: what happens when someone tries to break the rules.

🔗 Source code: link in the first comment.

Where do your feature boundaries live: in code, or in people's heads? 👇

#Flutter #Dart #FlutterDev #Modularization #SoftwareArchitecture #CleanArchitecture #DependencyManagement #MobileDevelopment #LearningInPublic`,
});
