import { definePost } from '../../lib/factories';

// 7 — Conditional fetches need honest versions.
export default definePost({
  title: 'The version that never moved',
  highlightWord: 'never moved',
  subtitle: 'A refresh sends the version it has. If the number lies, the device never hears of the change.',
  layout: 'pitfall',
  quote: 'A version number is a promise that nothing else changed.',
  layoutData: {
    trap: {
      title: 'New flags, the same version',
      body: 'The demo config’s flags were edited, but its version number wasn’t bumped.',
    },
    consequence: {
      title: '“Not modified”, forever',
      body: 'A device with the old flags sent its version. The server saw the same number and answered: nothing changed.',
    },
    fix: {
      title: 'Every change bumps the version',
      body: 'The rule is in CONTRIBUTING. The server compares numbers only, so the number must be honest.',
    },
  },
  linkedInCaption: `Project 11 • Post 7/7 — FlagKit (Flutter)

FlagKit refreshes its flags often: at launch, on resume, on reconnect, whenever the cache turns stale. Downloading the whole config every time would be wasteful, so refreshes are conditional.

The device sends the config version it has. If the server's version is the same, it answers "not modified", with no body. A refresh then costs almost nothing and still confirms the cache is current. It's the same idea as HTTP's ETag and If-None-Match.

🔴 The trap
The sample's demo server reads its flags from a JSON file. The flags in that file were changed, but its "version" wasn't.

🟠 The consequence
Every device that had cached the old flags sent the same version number. The server compared numbers, saw a match, and answered "not modified". The new flags never arrived. Not once, not after a restart: forever, until the cache was cleared.

No error, no failed request. Every refresh "succeeded".

🟢 The fix
A version is a promise that nothing changed. Every edit to the config bumps it, and CONTRIBUTING says so for the demo file. On a real backend, the server should derive the version from the content (or bump it on every write), never leave it to whoever edits the file.

The general lesson for any conditional request: the cache key must change whenever the content does. If it doesn't, the cache isn't stale. It's wrong, and it looks fresh.

That wraps Project 11. Next up: Project 12, ConnectHub again, rebuilt with Riverpod.

🔗 Source code: link in the first comment.

Have you ever been bitten by a cache that looked fresh? 👇

#Flutter #Dart #FlutterDev #FeatureFlags #Caching #HTTP #RemoteConfig #Debugging #LearningInPublic`,
});
