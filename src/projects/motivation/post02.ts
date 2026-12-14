import { definePost } from '../../lib/factories';

// 2 — Why rebuild the same apps: a fixed spec turns every difference into a lesson.
export default definePost({
  title: 'Same app, third framework',
  highlightWord: 'third framework',
  subtitle: 'When the spec stays fixed, every difference you see is the framework. The rest is engineering.',
  layout: 'versus',
  quote: 'Hold the problem still, and you can finally see the tools.',
  layoutData: {
    left: {
      title: 'What changes',
      tag: 'the how',
      points: ['Widgets, layout, theming', 'State: Bloc, Cubit, Riverpod', 'Navigation, DI, persistence APIs'],
    },
    right: {
      title: 'What stays',
      tag: 'the why',
      points: ['The rules: a budget, a streak, a ticket', 'The edge cases: time zones, retries', 'What the tests must prove'],
    },
    favor: 'right',
    verdict: 'Frameworks change every few years. The right side is what an interview, and a production bug, will ask about.',
  },
  linkedInCaption: `Project 00 • Post 2/4 — Modern Flutter in Practice

Flutter is the framework I've used most in the last few years. So why rebuild 16 apps in it, when they already exist in Kotlin and in Swift?

Because the apps aren't the point. The comparison is.

Each app has one written spec: its screens, its rules, its phases. The Android and iOS editions followed it. The Flutter edition follows the same one. When the problem stays fixed, everything that differs is the framework, and you can finally see it clearly.

What changes:
→ widgets instead of composables and SwiftUI views
→ Bloc, Cubit and Riverpod instead of ViewModels with StateFlow, or @Observable view models
→ go_router, get_it and drift instead of Navigation, Hilt and Room, or NavigationStack, a composition root and SwiftData

What doesn't:
→ the rules. A budget has to add up. A streak has to survive a rest day. A ticket needs the server's yes.
→ the edge cases. Time zones, retries, a slow response arriving last, a session expiring mid-request.
→ what the tests have to prove.

Three reasons this matters to me:

1️⃣ Using Flutter every day builds habits. Rebuilding something I already understand forces me to justify each default instead of reaching for it.

2️⃣ The same spec on a third framework exposes where my native answers were platform-specific, and where they were just engineering.

3️⃣ Interviews ask "why", not "which widget". The right-hand column is where those answers live.

Next post: the 16 projects, and the one idea each one owns.

What would you learn by rebuilding something you've already shipped? 👇

#Flutter #Dart #FlutterDev #SoftwareEngineering #MobileArchitecture #AndroidDev #iOSDev #CrossPlatform #LearningInPublic`,
});
