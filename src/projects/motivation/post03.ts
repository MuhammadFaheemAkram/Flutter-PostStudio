import { definePost } from '../../lib/factories';

// 3 — The map: 16 projects, each owning its own ideas.
export default definePost({
  title: '16 apps, one idea each',
  highlightWord: 'one idea each',
  subtitle: 'Every project owns what’s new in it. Nothing is explained twice.',
  layout: 'seriesGrid',
  quote: 'Every post has to teach something the last one didn’t.',
  layoutData: {
    items: [
      { number: '01', name: 'Movie Explorer', concept: 'Bloc, and no stale search results', highlighted: true },
      { number: '02', name: 'ConnectHub', concept: 'Auth, sessions, optimistic UI' },
      { number: '03', name: 'SpendWise', concept: 'Money that always adds up' },
      { number: '04', name: 'DevJourney', concept: 'Full-text search, offline' },
      { number: '05', name: 'Momentum', concept: 'Streaks and background work' },
      { number: '06', name: 'Evently', concept: 'Time zones and real bookings' },
      { number: '07', name: 'Clean Starter', concept: 'A template worth forking' },
      { number: '08', name: 'ModularHub', concept: 'One app, 16 packages' },
      { number: '09', name: 'RoamReady', concept: 'Offline-first sync and caching' },
      { number: '10', name: 'TrackLite', concept: 'Designing an SDK' },
      { number: '11', name: 'FlagKit', concept: 'Feature flags and rollouts' },
      { number: '12', name: 'ConnectHub', concept: 'The same app, in Riverpod' },
      { number: '13', name: 'NoteMind', concept: 'Streamed answers you can stop' },
      { number: '14', name: 'WeatherNow', concept: 'Units, sunrise and sunset' },
      { number: '15', name: 'CryptoTracker', concept: 'Live data as streams' },
      { number: '16', name: 'PhotoGallery', concept: 'Isolates and concurrency' },
    ],
    note: 'Simple apps get 4 or 5 posts, large ones up to 9: as many as they have new ideas.',
  },
  linkedInCaption: `Project 00 • Post 3/4 — Modern Flutter in Practice

Here's the whole map: 16 apps, and what each one is really about.

01 Movie Explorer: Bloc, and search that never shows stale results
02 ConnectHub: auth, expiring sessions, optimistic UI
03 SpendWise: money that always adds up
04 DevJourney: full-text search, offline
05 Momentum: habit streaks and background work
06 Evently: time zones and bookings the server confirms
07 Clean Starter: a template worth forking
08 ModularHub: one app split into 16 packages
09 RoamReady: offline-first sync and caching
10 TrackLite: designing an analytics SDK
11 FlagKit: feature flags and percentage rollouts
12 ConnectHub Riverpod: the same app, another state library
13 NoteMind: streamed answers you can stop
14 WeatherNow: units, sunrise and sunset
15 CryptoTracker: live data as streams
16 PhotoGallery: isolates and concurrency

One rule for the whole series: an idea is explained once. If Project 02 covers optimistic updates, Project 06 doesn't explain them again; it shows the opposite choice and says why.

So the number of posts follows the app, not a template. A small app gets 4 or 5. A large one gets up to 9. No filler.

Next post: the bar every one of these apps had to clear before it counted as done.

Which project should I have added as a 17th? 👇

#Flutter #Dart #FlutterDev #MobileDevelopment #SoftwareArchitecture #CleanArchitecture #OpenSource #Roadmap #LearningInPublic`,
});
