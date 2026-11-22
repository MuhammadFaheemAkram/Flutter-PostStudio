import { definePost } from '../../lib/factories';

// 5 — The release-only bug: INTERNET only in the debug manifest.
export default definePost({
  title: 'Broken only in release',
  highlightWord: 'only in release',
  subtitle: 'Every poster failed in release, and nothing in debug could show it.',
  layout: 'pitfall',
  quote: 'Debug builds tell you the code works. Release builds tell you the app does.',
  layoutData: {
    trap: {
      title: 'INTERNET lived in the debug manifest',
      body: 'Debug and profile manifests add it for hot reload and DevTools. The main manifest, the only one a release build merges, didn’t.',
    },
    consequence: {
      title: 'Every network image failed',
      body: 'The data was local, but every poster comes from the network: placeholders everywhere.',
    },
    fix: {
      title: 'Declare it in src/main, and test it',
      body: 'One line in the main manifest, a test that reads it, and a release build checked on an emulator.',
    },
    note: '“It runs” isn’t “it ships”. A phase isn’t done until the release build is.',
  },
  linkedInCaption: `Project 01 • Post 5/5 — Movie Explorer (Flutter)

The app worked perfectly. Every screen, every test, both platforms.

Then I installed the release APK, and every movie poster was a grey placeholder.

What happened:

🔴 The trap
Flutter's generated debug and profile manifests add the INTERNET permission, so hot reload and DevTools can talk to the app. That means every debug run can load network images, whatever your main manifest says.

🟠 The consequence
A release build only merges src/main/AndroidManifest.xml. Mine didn't declare INTERNET. The movie data still worked (it's a local fake API), but every poster comes from the network. Nothing in debug could ever show the problem.

🟢 The fix
→ One line in the main manifest
→ A test that reads the manifest file, so it can't silently disappear
→ A release build on an emulator after clearing the app's data, because cached images from a debug run can hide the bug too

The lesson isn't about permissions. It's that "it runs on my machine in debug" and "it ships" are different claims. I now run the release build before calling any phase done.

That wraps Project 01. Next: Project 02, ConnectHub, where the app finally has a (fake) server to talk to: sign-in, sessions, optimistic updates and a realtime chat.

🔗 Source code: link in the first comment.

What's the sneakiest debug-vs-release bug you've hit? 👇

#Flutter #Dart #FlutterDev #AndroidDev #MobileDevelopment #Debugging #ReleaseEngineering #LessonsLearned #LearningInPublic`,
});
