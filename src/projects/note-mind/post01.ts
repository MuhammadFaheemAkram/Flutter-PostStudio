import { definePost } from '../../lib/factories';

// 1 — The opener: the streaming-responses showcase.
export default definePost({
  title: 'NoteMind, answers that stream',
  highlightWord: 'that stream',
  subtitle: 'A notes app with an assistant whose answers arrive word by word, like a language model’s.',
  layout: 'projectHero',
  quote: 'Streaming isn’t a loading spinner with text. It’s a process with an owner.',
  layoutData: {
    description:
      'Five assistant tools on any note. Answers stream in chunk by chunk; stop, replace or retry them.',
    editions: [
      { platform: 'Android', stack: 'Kotlin Flow' },
      { platform: 'iOS', stack: 'AsyncStream' },
      { platform: 'Flutter', stack: 'async* · Bloc', current: true },
    ],
    features: [
      'Stop, replace, retry: never mixed',
      'Only a complete answer can be saved',
      'Grounded: it quotes your note, or says so',
      'On-device, deterministic: no API key',
      'One announcement, not one per word',
      '563 tests, 260 mutation checks',
    ],
  },
  linkedInCaption: `🚀 Project 13 — NoteMind (Flutter)

Every AI app now has the same UI moment: the answer appears word by word, with a cursor, and a Stop button.

It looks simple. Underneath, it's a stream that can be cancelled halfway, replaced by a newer request, fail in the middle, or keep running after the screen is gone. Get the ownership wrong and two answers interleave, or a chunk arrives after Stop.

NoteMind is a notes app with an AI-style assistant, built to show streaming done right. Its one rule:

An AI response is a stream of chunks with exactly one owner. The owner can stop it, replace it, or retry it. Only a complete response can be saved.

One honest note: the assistant is a simulation, not a language model. A small, deterministic engine reads your note and answers only from it. No network, no API key, nothing sent anywhere. The same note always gets the same answer, so every answer can be tested exactly. A real model would replace one class.

The next posts:
→ the producer: an async* generator, where Stop is just a cancel
→ the consumer: one handler for Generate, Retry and Stop
→ deltas, not snapshots
→ a streaming answer and a screen reader

It's the Flutter counterpart of the Android edition (Kotlin Flow) and the iOS one (AsyncStream).

🔗 Source code: link in the first comment.

What's the most annoying thing an AI chat UI does to you? 👇

#Flutter #Dart #FlutterDev #AI #Streaming #Bloc #MobileDevelopment #UXDesign #LearningInPublic`,
});
