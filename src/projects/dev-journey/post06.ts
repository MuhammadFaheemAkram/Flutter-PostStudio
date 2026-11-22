import { definePost } from '../../lib/factories';

// 6 — Tabs plus a drawer with go_router, and the close button that vanished.
export default definePost({
  title: 'Five tabs and a drawer',
  highlightWord: 'a drawer',
  subtitle: 'The drawer covers the tab bar, reaches every tab and five more screens, and is typed end to end.',
  layout: 'widgetTree',
  quote: 'Navigation is a data structure. Draw it before you build it.',
  layoutData: {
    roots: [
      {
        label: 'shell Scaffold',
        kind: 'drawer',
        highlighted: true,
        note: 'outside the tabs: covers the tab bar',
        children: [
          {
            label: 'StatefulShellRoute',
            kind: '5 tabs',
            children: [
              { label: 'Dashboard · Roadmaps · Challenges' },
              { label: 'Analytics · Settings' },
            ],
          },
          {
            label: 'root routes',
            kind: 'pushed',
            note: 'above the tab bar',
            children: [{ label: 'Notes · Goals · Resources' }, { label: 'Search · About' }],
          },
        ],
      },
    ],
    note: 'A sealed DrawerDestination: a TabDestination does goBranch(), a ScreenDestination does push(). The switch is checked by the compiler.',
  },
  linkedInCaption: `Project 04 • Post 6/6 — DevJourney (Flutter)

DevJourney has more screens than a tab bar can hold: five tabs, and five more destinations (Notes, Goals, Resources, Search, About).

The Android edition used a modal drawer, iOS a tab bar with a "More" menu. The Flutter edition has both: five tabs, plus a drawer that reaches everything.

How it's put together with go_router:
→ A StatefulShellRoute holds the five tabs, each with its own back stack.
→ The other screens are root routes, pushed above the tab bar.
→ The drawer belongs to the shell's outer Scaffold, so it slides over the tab bar, not under it.
→ A tab's menu button can't find that Scaffold with Scaffold.of (it finds the tab's own), so a small InheritedWidget hands down openDrawer.
→ Destinations are a sealed type: a tab means goBranch(), a screen means push(). The compiler checks every case.

Two things the details taught me:

1️⃣ Material's NavigationDrawer overflowed at 200 % text, so the drawer is built from ListTiles.

2️⃣ A bug after release: a screen opened from a link showed a Close button only if Navigator.canPop() was true. But canPop() answers for the whole navigator stack, not for that screen. Rebuilt while covered, the screen lost its Close button, with no way out. It now asks the screen's own route: ModalRoute.of(context).impliesAppBarDismissal.

That wraps Project 04. Next up: Project 05, Momentum.

🔗 Source code: link in the first comment.

Tabs, a drawer, or both: what's your rule? 👇

#Flutter #Dart #FlutterDev #GoRouter #Navigation #MaterialDesign #MobileDevelopment #UXDesign #LearningInPublic`,
});
