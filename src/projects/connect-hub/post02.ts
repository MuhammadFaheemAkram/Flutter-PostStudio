import { definePost } from '../../lib/factories';

// 2 — The router owns the sign-in gate: one pure function, five rules.
export default definePost({
  title: 'The router guards the door',
  highlightWord: 'router',
  subtitle: 'One pure function decides every route. No screen ever asks “am I signed in?”',
  layout: 'truthTable',
  quote: 'If every screen checks the session, one of them will forget. Check once, at the door.',
  layoutData: {
    columns: ['session', 'going to', 'the router sends you'],
    rows: [
      { cells: ['restoring', 'anywhere', 'the splash'] },
      { cells: ['signed out', '/login…', 'stays'] },
      { cells: ['signed out', 'anywhere else', 'Login, ?from= where you were going'], highlighted: true },
      { cells: ['signed in', 'splash, /login, /', 'back to ?from=, or the Feed'], highlighted: true },
      { cells: ['signed in', 'anywhere else', 'stays'] },
    ],
    note: 'refreshListenable re-runs it on every AuthBloc state. ?from= is followed only if it’s an in-app path: never https://… or //evil.example.',
  },
  linkedInCaption: `Project 02 • Post 2/8 — ConnectHub (Flutter)

Here's a bug I've seen in many apps: one screen forgets to check whether the user is signed in.

ConnectHub avoids it with a simple rule: screens never check. The router does, before any screen is built.

go_router has two pieces for this:
→ redirect: a function that can send any navigation somewhere else
→ refreshListenable: re-runs that function whenever the session changes

So the whole sign-in gate is one pure function of (session, location). Five rules, each a one-line unit test:

→ session still restoring → the splash
→ signed out, on a login screen → stay
→ signed out, anywhere else → Login, remembering where you were going
→ signed in, on the splash or Login → back to where you were going, or the Feed
→ signed in, anywhere else → stay

Sign in, sign out, or let the session expire: no screen contains a single line of navigation code for it.

Two details that matter:
→ The "return address" survives the trip through Login, so a deep link to a post still opens that post after signing in. It's dropped after a deliberate logout: the next sign-in shouldn't reopen the screen you just left.
→ It's only followed if it's an in-app path. A link with ?from=https://evil.example goes to the Feed instead. That's an open-redirect bug, closed by one check.

Next post: what happens when a token expires in the middle of a request.

🔗 Source code: link in the first comment.

Where do your auth checks live: in screens, in a wrapper, or in the router? 👇

#Flutter #Dart #FlutterDev #GoRouter #Authentication #Navigation #MobileSecurity #SoftwareArchitecture #LearningInPublic`,
});
