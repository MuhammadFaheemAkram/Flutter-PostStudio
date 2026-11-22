import { definePost } from '../../lib/factories';

// 3 — A 401 anywhere ends the session, through one guard.
export default definePost({
  title: 'A 401 ends the session',
  highlightWord: '401',
  subtitle: 'One guard wraps every API call. A late 401 can’t sign out the wrong person.',
  layout: 'sequence',
  quote: 'Every request carries a session. Every answer is checked against the session that sent it.',
  layoutData: {
    actors: ['Screen', 'ApiGuard', 'Server', 'Router'],
    steps: [
      { from: 'Screen', to: 'ApiGuard', label: 'load the feed' },
      { from: 'ApiGuard', to: 'Server', label: 'GET /feed + token' },
      { from: 'Server', to: 'ApiGuard', label: '401 · token revoked', tone: 'fail' },
      { from: 'ApiGuard', to: 'ApiGuard', label: 'same session?', detail: 'yes: expire it' },
      { from: 'ApiGuard', to: 'Router', label: 'session expired' },
      { from: 'Router', to: 'Screen', label: 'Login ?from=/feed', detail: '“Your session has expired.”', tone: 'ok' },
    ],
    note: 'The token is stored with flutter_secure_storage (Keychain / Keystore). Logout and expiry also wipe the cache: one user’s posts never show to the next.',
  },
  linkedInCaption: `Project 02 • Post 3/8 — ConnectHub (Flutter)

Tokens expire. The question is what your app does when one expires in the middle of something.

In ConnectHub, every API call goes through one small class: ApiGuard.

What it does when the server answers 401:
1️⃣ It checks that the session that sent the request is still the current one.
2️⃣ If it is, it ends that session.
3️⃣ The AuthBloc moves to "signed out", the router's gate (previous post) sends you to Login, and Login says "Your session has expired. Please sign in again."
4️⃣ After signing in, you land back where you were.

No screen handles 401. No screen even knows it can happen.

Step 1 is the subtle one. Requests are slow. Imagine:
→ a request goes out with user A's token
→ user A signs out, user B signs in
→ the old request finally answers 401

Without the check, that late 401 would sign out user B. With it, the answer is simply ignored.

Two more things the guard does:
→ The token lives in flutter_secure_storage: the Keychain on iOS, the Keystore on Android. Never in plain preferences.
→ Logout and expiry wipe the local cache, so one user's feed never shows to the next.

You can try it in the app: Settings → Developer → Expire session.

Next post: likes that land before the server answers.

🔗 Source code: link in the first comment.

Have you ever had a "late response" bug? How did you catch it? 👇

#Flutter #Dart #FlutterDev #Authentication #MobileSecurity #APIDesign #SoftwareArchitecture #CleanCode #LearningInPublic`,
});
