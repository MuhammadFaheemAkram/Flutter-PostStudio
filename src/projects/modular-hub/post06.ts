import { definePost } from '../../lib/factories';

// 6 — Per-package DI: injectable micro-package modules, composed by the app.
export default definePost({
  title: 'One DI module per package',
  highlightWord: 'per package',
  subtitle: 'Each package registers itself. The app lists the modules.',
  layout: 'code',
  quote: 'Let each package say what it provides. Let one place say how they fit.',
  layoutData: {
    language: 'dart',
    filename: 'core_data · app · simplified',
    code: [
      '// core_data: a module of its own',
      '@InjectableInit.microPackage()',
      'void initCoreDataModule() {}',
      '// app: the composition root lists them, in order',
      '@InjectableInit(externalPackageModulesBefore: [',
      '  ExternalModule(CoreNetworkPackageModule),',
      '  ExternalModule(CoreDatabasePackageModule),',
      '  ExternalModule(CoreDatastorePackageModule),',
      '  ExternalModule(CoreDataPackageModule),',
      '  ExternalModule(DomainPackageModule),',
      '  // … the four features',
      '])',
      'Future<void> configureDependencies() => getIt.init();',
    ].join('\n'),
    highlightLines: [2, 8],
    notes: [
      'Generated: CoreDataPackageModule, the repositories as domain contracts.',
      '@preResolve inside: settings load before the first frame. Order matters.',
    ],
  },
  linkedInCaption: `Project 08 • Post 6/7 — ModularHub (Flutter)

One get_it container, 16 packages. Who registers what?

In a single-package app, injectable scans lib/ and generates one composition root. In a workspace, the app can't (and shouldn't) see inside every package's lib/src/.

So each package registers its own classes:

1️⃣ A package marks a function with @InjectableInit.microPackage(). injectable generates a module for it: core_data's registers its repositories as the domain's contracts.

2️⃣ The app's composition root lists the modules in order with externalPackageModulesBefore, then adds only what it owns: the environment. The clock, the device's colors, the app's version.

3️⃣ Registrations find each other by type, at resolve time, whichever package registered them. core_data's repositories get core_database's DAOs and the app's Clock without either package knowing the other.

Only one thing cares about the order: @preResolve. The preferences module reads the stored settings before the first frame, so it must be ready before anything that needs them.

If you know Hilt, it's the same idea: a module per Gradle module, composed by the app. From Swift, picture each package handing its pieces to the app's one composition root. Here it's injectable's micro-packages.

A feature exports exactly two things: its pages and its DI module. Nothing else leaves the package.

Next post, the last on ModularHub: when you shouldn't do any of this.

🔗 Source code: link in the first comment.

get_it, Riverpod or constructors: how do you wire a modular app? 👇

#Flutter #Dart #FlutterDev #DependencyInjection #getit #injectable #Modularization #SoftwareArchitecture #LearningInPublic`,
});
