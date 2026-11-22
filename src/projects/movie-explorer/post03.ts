import { definePost } from '../../lib/factories';

// 3 — Cubit vs Bloc: the input decides, not the screen.
export default definePost({
  title: 'Cubit or Bloc?',
  highlightWord: 'Bloc',
  subtitle: 'Four screens use a Cubit. One uses a Bloc. The line between them is the input.',
  layout: 'versus',
  quote: 'Choose the tool for the shape of the input, not the size of the screen.',
  layoutData: {
    left: {
      title: 'Cubit',
      tag: 'home · favorites · details · settings',
      points: [
        'Methods in, states out',
        'Load, retry, toggle: nothing to reshape',
        'Less code, easy to follow',
      ],
    },
    right: {
      title: 'Bloc',
      tag: 'search',
      points: [
        'Events in, states out',
        'Typing is a stream of events',
        'Transformers: debounce, restartable, droppable',
      ],
    },
    favor: 'left',
    verdict: 'Default to a Cubit. Switch to a Bloc when the events themselves need shaping.',
  },
  linkedInCaption: `Project 01 • Post 3/5 — Movie Explorer (Flutter)

"Should I use Cubit or Bloc?" is one of the most common Flutter questions.

In Movie Explorer, the answer was both, and the rule was simple.

🟦 Cubit: Home, Favorites, Details, Settings
→ The user does one thing: load, retry, toggle a favorite, pick a theme.
→ A method in, a new state out. Nothing to filter, delay or cancel.
→ Less code, and anyone can read it.

🟦 Bloc: Search
→ Typing isn't one action. It's a stream of events, several per second.
→ Those events need shaping: wait until typing pauses (debounce), and cancel a search when a newer one starts (restartable).
→ That's exactly what Bloc's event transformers are for.

So the question isn't "how complex is this screen?". It's "does the input need shaping before it becomes state?"

If yes, Bloc. If no, a Cubit is simpler, and simpler wins.

Next post: the actual transformer, the 10 lines that make sure an old search can never overwrite a newer one.

🔗 Source code: link in the first comment.

Team Cubit, team Bloc, or "it depends" like me? 👇

#Flutter #Dart #FlutterDev #Bloc #Cubit #StateManagement #MobileDevelopment #SoftwareArchitecture #LearningInPublic`,
});
