import { definePost } from '../../lib/factories';

// 4 — One-time effects as state with a serial.
export default definePost({
  title: 'A SnackBar that shows once',
  highlightWord: 'shows once',
  subtitle: 'A one-time effect lives in the state, with a serial number.',
  layout: 'code',
  quote: 'If an effect must happen once, give it something that only changes once.',
  layoutData: {
    language: 'dart',
    filename: 'tasks · state, Cubit, page · simplified',
    code: [
      '// TasksState (freezed)',
      'String? message,',
      '@Default(0) int messageSerial,',
      '// TasksCubit',
      'void _say(String message) => emit(state.copyWith(',
      '  message: message,',
      '  messageSerial: state.messageSerial + 1,',
      '));',
      '// TasksPage',
      'BlocListener<TasksCubit, TasksState>(',
      '  listenWhen: (previous, current) =>',
      '      previous.messageSerial != current.messageSerial,',
      '  listener: (context, state) => showSnackBar(state.message),',
      ')',
    ].join('\n'),
    highlightLines: [7, 12],
    notes: [
      'Every message gets a new number, even “You’re up to date.” twice in a row.',
      'Only a new number shows a SnackBar. A rebuild for anything else shows nothing.',
    ],
  },
  linkedInCaption: `Project 07 • Post 4/6 — Clean Starter (Flutter)

Pull to refresh: "You're up to date." Tick a task. The SnackBar shows again.

That's the classic one-time-effect bug in a state-driven UI. The message sits in the state, the state changes for an unrelated reason, and anything that listens for "a message is present" fires again.

Clean Starter puts one-time effects in the state on purpose, with a serial:

1️⃣ The state holds the message and a number: messageSerial.
2️⃣ Every time the Cubit has something to say, it bumps the number.
3️⃣ The page's BlocListener listens only when the number changes.

What that buys:
→ Ticking a task changes the state, but not the serial: no SnackBar.
→ "You're up to date." twice in a row still shows twice. Without the serial, the second state would equal the first, and Bloc doesn't emit a state equal to the current one.
→ The Cubit stays plain: no streams of events on the side, nothing to subscribe to and forget.

The same idea covers the Undo offer after a delete (its own serial), and navigation: a form closes on the transition into saved, never on "the status is saved", so a rebuild can't close it twice.

And the Cubit never navigates. It says what happened; the page decides where to go.

Next post: why the title limit is 80 characters, as people count them.

🔗 Source code: link in the first comment.

How do you handle one-time events with Bloc? 👇

#Flutter #Dart #FlutterDev #Bloc #StateManagement #Cubit #MobileArchitecture #CleanCode #LearningInPublic`,
});
