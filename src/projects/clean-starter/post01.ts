import { definePost } from '../../lib/factories';

// 1 — The opener: a template, not an app.
export default definePost({
  title: 'Clean Starter, clone and go',
  highlightWord: 'clone and go',
  subtitle: 'The plumbing every new Flutter app needs, already wired, with one sample feature to learn from.',
  layout: 'projectHero',
  quote: 'A template is only as good as the day someone else uses it.',
  layoutData: {
    description:
      'Architecture, DI, drift, a fake API, typed navigation, a design system, tests and CI. One small sample, Tasks, runs through every layer.',
    editions: [
      { platform: 'Android', stack: 'Kotlin · Compose' },
      { platform: 'iOS', stack: 'Swift · SwiftUI' },
      { platform: 'Flutter', stack: 'Dart · Material 3', current: true },
    ],
    features: [
      'Clone and run: generated code committed',
      'Rename it with one script, both platforms',
      'Strip the sample: it’s all named task*',
      'Add a feature by copying its shape',
      '388 tests, CI on every push',
      'Lessons from the six apps before it',
    ],
  },
  linkedInCaption: `🚀 Project 07 — Clean Starter (Flutter)

Every new Flutter app starts the same way: two days of plumbing before the first feature. Architecture, DI, a database, navigation, theming, tests, CI.

Clean Starter is that plumbing, done once. A starter template that packages the stack and the lessons of the six apps before it (Movie Explorer to Evently) into something you can:

1️⃣ Clone and run straight away (generated code is committed)
2️⃣ Rename with one script: package, Android and iOS app IDs, display name
3️⃣ Strip of its sample: everything of it has "task" in its name
4️⃣ Extend by following the sample's shape, layer by layer

Steps 2 and 3 aren't just described in a README. They were run on fresh copies, and the copies had to analyze, pass their tests and build. That check found three problems, which is a post of its own.

This project is different from the others: there's no product, so the posts are about the decisions a template bakes in for every app that starts from it:
→ the stack, package by package
→ three models for one record
→ a SnackBar that fires exactly once
→ what "80 characters" really means
→ the template failing its own guide

🔗 Source code: link in the first comment.

What's the first thing you set up in a new Flutter project? 👇

#Flutter #Dart #FlutterDev #CleanArchitecture #StarterTemplate #MobileDevelopment #SoftwareArchitecture #OpenSource #LearningInPublic`,
});
