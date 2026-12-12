import { definePost } from '../../lib/factories';

// 7 — The retry timer that looped: armed "at once" for a time already past.
export default definePost({
  title: 'A retry loop at full speed',
  highlightWord: 'full speed',
  subtitle: 'One timer re-armed after every upload. For a time already past, it fired at once. Again and again.',
  layout: 'pitfall',
  quote: 'A timer for a time in the past is a loop with extra steps.',
  layoutData: {
    trap: {
      title: 'Arm the retry timer “at once”',
      body: 'After each run, one timer was armed for the earliest retry time, firing at once if that time had already passed.',
    },
    consequence: {
      title: 'A loop as fast as the failures',
      body: 'An unreachable server doesn’t move an event’s retry time. Every failure re-armed for the same past time. In fake time, the test hung.',
    },
    fix: {
      title: 'Only times still ahead',
      body: 'The timer is armed only for a retry time in the future. Events already due go with the next interval or a reconnect.',
    },
  },
  linkedInCaption: `Project 10 • Post 7/7 — TrackLite (Flutter)

A test that should have taken milliseconds never finished. The cause: a retry loop running as fast as the server could fail.

🔴 The trap
TrackLite keeps one retry timer. After every upload run, the scheduler arms it for the earliest retry time among the waiting events. If that time had already passed, it fired at once: the event was due, so send it now. Reasonable.

🟠 The consequence
An unreachable server doesn't count as an attempt (post 5), so it doesn't move the event's retry time. So:
→ the retry time is in the past
→ the timer fires at once and the upload fails, unreachable
→ the retry time is still in the past, so the timer fires at once again

An infinite loop, paced only by how fast the network fails. On a real phone that would have been a busy loop inside someone else's app. In fake time, the test hung, which is how it was caught.

🟢 The fix
The timer is armed only for a retry time still ahead. An event that's already due doesn't need a timer: the next 30-second interval, or the reconnect, sends it. A test pins it.

Retries are where "do it again" meets time, and both need a floor. Backoff limits how often a working server is asked; this rule limits how often a dead network is.

That wraps Project 10. Next up: Project 11, FlagKit: feature flags and percentage rollouts.

🔗 Source code: link in the first comment.

What's the strangest infinite loop you've shipped, or almost shipped? 👇

#Flutter #Dart #FlutterDev #Debugging #Timers #RetryStrategy #SDK #Testing #LearningInPublic`,
});
