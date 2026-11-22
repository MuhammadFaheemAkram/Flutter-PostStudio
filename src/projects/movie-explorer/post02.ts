import { definePost } from '../../lib/factories';

// 2 — One-way data flow, with the way back drawn as its own rail.
export default definePost({
  title: 'Data flows one way',
  highlightWord: 'one way',
  subtitle: 'Every tap goes down the same path. Only state comes back up.',
  layout: 'pipeline',
  quote: 'When state only flows one way, a bug has only one place to hide.',
  layoutData: {
    steps: [
      { label: 'View', layer: 'ui', detail: 'renders state, forwards intents' },
      { label: 'Cubit / Bloc', layer: 'ui', detail: 'owns the screen’s state' },
      { label: 'UseCase', layer: 'domain', detail: 'one action, plain Dart' },
      { label: 'MovieRepository', layer: 'data', detail: 'hides where the data lives' },
      { label: 'FakeApi · drift', layer: 'sources', detail: 'bundled JSON · SQLite' },
    ],
    returnLabel: 'Result · Stream',
  },
  linkedInCaption: `Project 01 • Post 2/5 — Movie Explorer (Flutter)

Pick any tap in Movie Explorer. It takes exactly the same path:

View → Cubit (or Bloc) → UseCase → MovieRepository → fake API or drift

And only one thing comes back up: state.

Why it matters:

→ The View never calls the repository. It sends an intent ("refresh", "toggle favorite") and renders whatever state arrives.

→ The Cubit owns the screen's state. It's the only place a screen's state can change.

→ The repository returns a Result (Ok or Err) instead of throwing. So error handling is a switch over outcomes, checked by the compiler, not a try/catch someone forgot.

The payoff: when something looks wrong on screen, there's one path to follow. No "who updated this?" archaeology.

Next post: why four screens use a Cubit and exactly one uses a Bloc.

🔗 Source code: link in the first comment.

How do you handle errors between layers: exceptions or result types? 👇

#Flutter #Dart #FlutterDev #Bloc #StateManagement #SoftwareArchitecture #CleanArchitecture #MobileDevelopment #LearningInPublic`,
});
