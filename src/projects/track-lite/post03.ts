import { definePost } from '../../lib/factories';

// 3 — The public API as a promise: one library, a show list, a test that uses every name.
export default definePost({
  title: 'Every public name is a promise',
  highlightWord: 'a promise',
  subtitle: 'One library exports a fixed list. The rest is @internal.',
  layout: 'code',
  quote: 'Make the public API a list you write on purpose, not whatever happens to be visible.',
  layoutData: {
    language: 'dart',
    filename: 'tracklite.dart · simplified',
    code: [
      '// package:tracklite/tracklite.dart',
      'library;',
      '',
      "export 'src/tracklite.dart' show TrackLite;",
      "export 'src/client/tracklite_client.dart' show TrackLiteClient;",
      "export 'src/config/tracklite_config.dart' show TrackLiteConfig;",
      "export 'src/model/flush_result.dart'",
      '    show FlushResult, Uploaded, NothingToSend, Offline,',
      '        Failed, Unauthorized, NotInitialized;',
      "export 'src/retry/retry_policy.dart' show RetryPolicy;",
      '// … the transport, the debug tools, the observer',
      '// lib/src/: every declaration is @internal',
    ].join('\n'),
    highlightLines: [4, 12],
    notes: [
      'show, not a bare export: adding a class to a file never makes it public by accident.',
      'Importing src/ from a host app is an analyzer warning.',
    ],
  },
  linkedInCaption: `Project 10 • Post 3/7 — TrackLite (Flutter)

In an app, making a class public costs nothing. In an SDK, every public name is a promise: once an app uses it, removing or renaming it breaks that app.

So TrackLite decides its public API on purpose:

1️⃣ One library. package:tracklite/tracklite.dart exports a fixed list, each with show. Adding a helper class to a file never makes it public by accident.

2️⃣ Everything else is private in practice. The code lives in lib/src/, and every declaration there is marked @internal, so importing it from a host app is an analyzer warning.

3️⃣ A test that uses every name. public_api_test.dart imports only the public library, touches every exported name, and switches over FlushResult with no default. Add, remove or rename a public name, and a test fails. A change to the API is always a decision, never an accident.

4️⃣ Hand-written models. No generated code in the public API: a freezed upgrade inside the SDK must never become a breaking change for its users.

5️⃣ Documented and publishable. public_member_api_docs is on, so every public member has a doc comment, and pub publish --dry-run runs in CI: a warning fails the build.

6️⃣ One version, everywhere. The version is one constant, sent with every batch, and a test checks it matches pubspec.yaml and the CHANGELOG.

The everyday API is six calls: initialize, track, setUserId, clearUser, flush, shutdown. A second library, testing.dart, gives host apps an in-memory database and switches for their own tests.

Next post: what happens between track() and the server.

🔗 Source code: link in the first comment.

How do you decide what's public in your packages? 👇

#Flutter #Dart #FlutterDev #APIDesign #SDK #PackageDevelopment #SemanticVersioning #pubdev #LearningInPublic`,
});
