import { definePost } from '../../lib/factories';

export default definePost({
  title: 'The hook,\non two lines',
  highlightWord: 'hook',
  subtitle: 'The post’s one-line description.',
  layout: 'reflection',
  quote: 'The takeaway, as a /// doc comment.',
  layoutData: {
    statement: 'The idea in one sentence.',
    points: ['First point', 'Second point', 'Third point'],
  },
  linkedInCaption: `Project NN • Post 1/N — Project Name (Flutter)

The hook.

→ point
→ point

The question? 👇

#Flutter #Dart #FlutterDev #LearningInPublic`,
});
