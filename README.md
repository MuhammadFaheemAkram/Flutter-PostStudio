# Flutter Post Studio — *Modern Flutter in Practice*

A type-safe React studio for designing and exporting the LinkedIn graphics of the **Flutter** series: the third edition of the portfolio, after *Modern Android in Practice* and *Modern iOS in Practice*. Same 16 apps, rebuilt in Flutter; each project gets as many posts as it has genuinely new concepts (4–5 for a simple app, up to 8–9 for a large one), each post an image and its ready-to-paste text.

- **Canvas:** 1080 px wide, at least 1350 tall (LinkedIn's 4:5), growing with the content. A meter under the canvas warns when a post runs taller than 4:5.
- **Look:** light paper with a dot grid, Flutter navy ink, the two Flutter blues, a chevron mark. Content is drawn as **trees, rails and rules**, not boxed cards, so it reads differently from the dark Android and iOS editions at a glance. The takeaway sits at the bottom as a Dart `///` doc comment.
- **Two profiles:** the series is posted on the Android profile and the iOS profile. An **Android | iOS** switch at the top of the editor changes only the footer's byline:
  - Android: Senior Mobile Developer | Tech Lead · faheem-flutter.vercel.app
  - iOS: Senior iOS Developer | Tech Lead · faheem-ios.vercel.app

  The posts themselves are shared, so their wording speaks to both audiences (the series comes after the Android *and* iOS editions).
- **Export:** one post, or a whole project, for the selected profile or both, as 2× PNGs (2160 px wide).

---

## Quick start

```bash
npm install
npm run dev
```

Left: the editor. Right: the live canvas, its height meter, and the LinkedIn text with a **Copy** button.

```bash
npm run typecheck
npm run build
```

---

## How it's organised

```
src/
  brand.ts                 # the two profiles (role + link), the series, the credentials line
  tailwind.config.ts       # (root) the colour and type tokens
  types/post.ts            # the layout union + every layout's data shape
  lib/factories.ts         # defineProject(), definePost(), default data per layout
  lib/layoutRegistry.ts    # names / descriptions / categories for the editor
  components/              # Header, Footer, Title, QuoteComment, ChevronMark, CodeBlock, …
  layouts/                 # one file per layout
  renderer/PostRenderer    # header → title → layout → /// takeaway → footer
  editor/EditorPanel       # pickers, fields, layout data as JSON, export
  projects/
    index.ts               # the projects the studio shows
    _template/             # copy to start a project
    motivation/            # Project 00: the 4-post trailer before Project 01
    movie-explorer/        # Project 01: 5 posts
    connect-hub/           # Project 02: 8 posts
    spend-wise/            # Project 03: 6 posts
    dev-journey/           # Project 04: 6 posts
    momentum/              # Project 05: 6 posts
    evently/               # Project 06: 6 posts
    clean-starter/         # Project 07: 6 posts
    modular-hub/           # Project 08: 7 posts
    roam-ready/            # Project 09: 6 posts
    track-lite/            # Project 10: 7 posts
    flag-kit/              # Project 11: 7 posts
    connect-hub-riverpod/  # Project 12: 6 posts
    note-mind/             # Project 13: 5 posts
    weather-now/           # Project 14: 4 posts
docs/
  CONCEPT_LEDGER.md        # which project owns which concept (check before writing)
```

- **Project metadata is written once** (`project.ts`) and merged into every post.
- **Post numbers come from array order:** the third post in `index.ts` is `03 / NN`.
- **Everything is a discriminated union:** `layout: 'code'` requires a `CodeLayoutData`.

---

## The layouts

| Category | Layout | What it draws |
| --- | --- | --- |
| Project | `projectHero` | What it is, the three editions on a rail (Android → iOS → **Flutter**), features, optional stack |
| Project | `seriesGrid` | A whole series as numbered tiles on hairlines: each project's name and what it teaches |
| Project | `pubspec` | The stack as an annotated `pubspec.yaml`: each package and why |
| Architecture | `widgetTree` | Nested nodes joined by inspector-style connectors: folders, layers, routes, widgets |
| Architecture | `pipeline` | A path down through the layers, and what comes back up on a dashed rail |
| Architecture | `broadcast` | One source (a stream, a table) feeding every listener |
| Architecture | `truthTable` | A rule as a table: inputs on the left, the result on the right (a router's redirect, a cache policy) |
| Architecture | `sequence` | Actors on dashed lifelines and the messages between them; red for failures, green for the happy ending |
| Engineering | `versus` | Two approaches split by a rule; one favoured; a verdict |
| Engineering | `pitfall` | The trap, what broke, the fix (red → amber → green) |
| Engineering | `fork` | An action, what happens at once, then the two ways it can end (optimistic updates, retries) |
| Engineering | `timeline` | Versions, releases or milestones down a rail |
| Engineering | `weekStrip` | Rows against the days of a week: done, skipped, missed, not due; a result per row (streaks, schedules) |
| Engineering | `stats` | Big numbers, then what they mean |
| Engineering | `checklist` | A heading and checks on hairline rows |
| Code | `code` | A light editor panel with numbered pins on key lines, and a note per pin (Dart, YAML, SQL, Kotlin, Swift, TypeScript) |
| Reflection | `reflection` | A statement, then numbered points |

**When a project needs a shape that doesn't exist, add a layout** rather than forcing the content into one: a type in `types/post.ts`, a default in `factories.ts`, an entry in `layoutRegistry.ts`, a file in `layouts/`, a case in `PostRenderer`, styles in `styles.css`.

---

## Add a post

```ts
// src/projects/<slug>/post04.ts
import { definePost } from '../../lib/factories';

export default definePost({
  title: 'Data flows\none way',          // \n = line break
  highlightWord: 'one way',              // accent + sky marker
  subtitle: 'The post’s one-line description.',
  layout: 'pipeline',
  quote: 'The takeaway, as a /// comment.',
  layoutData: { steps: [/* … */], returnLabel: 'state' },
  linkedInCaption: `…`,                  // the LinkedIn text, see the playbook
});
```

Then list it in the project's `index.ts`. You can also draft in the UI (every field, and the layout data as JSON) and export straight away.

## Add a project

1. Copy `src/projects/_template` to `src/projects/<slug>`.
2. Fill in `project.ts`, write the posts, list them in its `index.ts`.
3. Add it to `src/projects/index.ts`. Deep link: `?project=<slug>&post=3`.

---

## Content playbook

The series is read by the same audience day after day, so:

- **Hard rule: a concept is explained once in the whole series.** Each project covers only what's new in it. [docs/CONCEPT_LEDGER.md](docs/CONCEPT_LEDGER.md) records who owns what, and reserves concepts for the projects still to come: check it before writing, update it after.
- **As many posts as the project has new concepts:** 4–5 for a simple app (Movie Explorer: 5), up to 8–9 for a large one (ConnectHub: 8). No filler.
- **Titles on one line** whenever they fit; it also keeps the image short. The title scales down a little rather than wrap.
- **Every claim is checked against the repo** (code, tests, docs) before it goes in. Simplified code says so.
- **The image carries one idea at a glance; the text carries the story.** Detail that doesn't fit the image goes in the caption.
- **Aim for 4:5** (1350 px), as a guideline: it's LinkedIn's tallest feed format. Trim before shrinking type. Nothing on the canvas smaller than ~18 px (the feed shows it at about half size).

**The LinkedIn text** (plain text: LinkedIn ignores markdown):

```
Project NN • Post N/M — App Name (Flutter)        ← the opener post uses 🚀 instead

A hook in one or two lines: a bug, a question, a surprise.

The context in two or three short lines.

→ or emoji-led points, a few words each
→ concrete names: the class, the package, the number

The lesson, in one line.

Next post: a one-line teaser.                       ← not on the last post of a project

🔗 Source code: link in the first comment.

A question people can answer from experience? 👇

#Flutter #Dart #FlutterDev + 4–6 topic tags + #LearningInPublic
```

- 1,200–2,000 characters; the panel counts characters and hashtags, and warns past LinkedIn's 3,000.
- 8–10 hashtags: always `#Flutter #Dart #FlutterDev`, then the post's topic (`#Bloc`, `#StateManagement`, `#CleanArchitecture`, `#Testing`, `#drift`, …), and `#LearningInPublic` last.
- Links go in the first comment, not the post (LinkedIn de-ranks posts with outbound links).

---

## Export

- **Export this post · Android/iOS** → `flutter-<project>-post-NN-<profile>.png`, for the selected profile (with any unsaved edits).
- **Both profiles** → the same post, once per profile.
- **Export all N · Android/iOS** → every post in the project, rendered off-screen at full size.
- **All, both profiles** → every post, once per profile.
- Screenshot mode, for automation: `?screenshot=true&project=movie-explorer&post=3&profile=ios` (`profile` defaults to `android`).

## Re-skinning

- The profiles' bylines, the series, the credentials: `src/brand.ts`.
- Colours and type: `tailwind.config.ts` (`fl.*` tokens). The canvas, connectors, markers and code theme all follow them.

---

React 19 · TypeScript · Vite · Tailwind CSS · Prism · html-to-image. Fonts: Manrope, JetBrains Mono. No backend: everything runs locally.
