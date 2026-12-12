import { definePost } from '../../lib/factories';

// 2 — The producer: an async* generator; cancellation lands at the next yield.
export default definePost({
  title: 'Stop is just a cancel',
  highlightWord: 'just a cancel',
  subtitle: 'An async* generator: lazy, one listener, and it stops at its next yield.',
  layout: 'code',
  quote: 'No flag, no controller, no isCancelled check. The language does it.',
  layoutData: {
    language: 'dart',
    filename: 'fake_ai_service.dart · simplified',
    code: [
      'Stream<String> stream(AiRequest request, Note note) async* {',
      '  final chunks = chunksOf(NoteMindEngine.run(request, note));',
      '  openStreams++;',
      '  try {',
      '    for (var sent = 0; sent < chunks.length; sent++) {',
      '      await Future<void>.delayed(speed.delay);',
      '      if (sent == failAt) throw const AiUnavailableException();',
      '      yield chunks[sent];',
      '    }',
      '  } finally {',
      '    openStreams--;   // a real client closes its connection here',
      '  }',
      '}',
    ].join('\n'),
    highlightLines: [8, 11],
    notes: [
      'Cancelled? This yield doesn’t return. Nothing more is sent.',
      'finally still runs: cleanup on done, error and cancel alike.',
    ],
  },
  linkedInCaption: `Project 13 • Post 2/5 — NoteMind (Flutter)

When the user taps Stop, how does the code producing the answer find out?

The usual answer is plumbing: a cancelled flag checked in a loop, a StreamController closed by hand, a token passed down. NoteMind's fake AI service has none of it. It's a Dart async* generator, and the language does the work.

What an async* generator gives you for free:

→ Lazy. Nothing runs until someone listens. Creating the stream costs nothing.

→ Single-subscription. One listener, one answer. The "exactly one owner" rule is in the type.

→ Cancellation at the next yield. When the listener cancels, the yield simply doesn't return. The loop stops, and nothing more is delivered.

→ finally still runs, on completion, on an error, and on cancel. That's where a real client would close its HTTP connection. The fake counts open streams there, so tests can check that none is left behind.

→ Errors mid-stream. A throw inside the loop reaches the listener after the chunks already sent, which is exactly what a dropped connection looks like. The partial answer stays on screen, with Retry.

One nuance worth knowing: a cancel that arrives during the await (between chunks) takes effect when that wait ends and the next yield is reached. Nothing more is delivered, but one timer is still pending for up to one chunk's delay. Tests that stop mid-answer let it run out.

A real model would replace only this class, with a client reading server-sent events from your own backend. An API key never ships in an app.

Next post: the consumer, and why Generate, Retry and Stop share one handler.

🔗 Source code: link in the first comment.

Have you used async* generators in production? 👇

#Flutter #Dart #FlutterDev #Streams #AsyncProgramming #Generators #AI #Concurrency #LearningInPublic`,
});
