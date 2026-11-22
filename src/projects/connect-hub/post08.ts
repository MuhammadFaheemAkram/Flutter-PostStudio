import { definePost } from '../../lib/factories';

// 8 — The accessibility tour: a test, not a checklist, and what it found.
export default definePost({
  title: 'A test that found 5 bugs',
  highlightWord: '5 bugs',
  subtitle: 'An accessibility tour: every screen and state, light and dark, at 200 % text.',
  layout: 'stats',
  quote: 'A checklist gets done once. A test keeps every fix fixed.',
  layoutData: {
    stats: [
      { value: '39', label: 'tour tests' },
      { value: '5', label: 'bugs it found' },
      { value: '5', label: 'more, only on a device' },
    ],
    points: [
      'A search field a screen reader couldn’t name',
      'A chat row that overflowed at 200 % text',
      'A 36 px tap target, now 48',
      '“Not sent · Tap to retry”, 226 px too wide',
      'A feed that never asked for page two',
    ],
  },
  linkedInCaption: `Project 02 • Post 8/8 — ConnectHub (Flutter)

"Check dark mode and large text" usually means someone clicks around for ten minutes before release.

For ConnectHub I turned it into a test instead: an accessibility tour.

It opens every screen and key states (search results, a message that failed, the other person typing, a confirmation dialog), in light and dark, with text at 200 %. On each one it checks Flutter's own guidelines:
→ tap targets at least 48 × 48
→ every tappable thing has a label
→ text contrast is readable
→ nothing overflows

39 tests. On the first run, it found 5 real bugs:
→ a search field a screen reader announced as an unnamed control
→ a chat row that overflowed at 200 % text
→ a 36 px avatar used as a tap target
→ "Not sent · Tap to retry" overflowing by 226 px
→ a feed that never loaded page two when all posts fit on a tall screen

The last one wasn't an accessibility bug at all. It would also hit a foldable, a split-screen window or a smaller font.

Then I checked the largest text size on the simulator and found 5 more the test can't see: words broken mid-word ("Bookmarks" in the tab bar, "System" in a segmented control), and badges growing over their icons. Those became layout rules: past 130 % text, side-by-side controls stack.

Every fix is now pinned by the tour, so it stays fixed.

That wraps Project 02. Next up: Project 03.

🔗 Source code: link in the first comment.

How do you test accessibility in your apps today? 👇

#Flutter #Dart #FlutterDev #Accessibility #a11y #FlutterTesting #InclusiveDesign #MobileDevelopment #LearningInPublic`,
});
