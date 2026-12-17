# Bookkin website design

The homepage follows a Hong Kong reader through one day. She finds a red book at a OnePile Smart Book Cabinet, looks through Bookkin on a tram and shares a screen with a friend at dusk. The app tour connects these moments to scanning a book, arranging a shelf and finding readers with a shared interest.

## Visual language

Use warm paper `#faf7ef`, ink `#182c39`, muted text `#586675` and rust `#99513d`. A hand-drawn gold underline in `#ffc75c` marks the end of each headline. Peach, blue and green distinguish the chapters. Dark mode uses a deep blue background `#1c2630`, cream type `#efe9db` and darker versions of the chapter colours.

Set headlines and controls in Manrope, with Newsreader italic for short phrases. Chinese editions use upright system type appropriate to each script. Preserve the typography inside the Flutter captures. The header pairs the Bookkin open-book symbol with its name. Its dark fade protects the navigation against all three photographs. A solid background follows the reader down the page. Use the blue-green from the OnePile logo (`#189ca7`) with deep ink (`#071b22`) for button hovers. Keep illustrations, icons, phone frames and official store artwork stationary when the pointer moves over them.

Use the linked OnePile and JOHN CRM marks in a dedicated light band above the footer, also in dark mode. Each caption explains the relationship. Bookkin is owned and operated by Onepile Tech Limited. JOHN CRM powers live chat. Stack these credits on phones.

## Photography and motion

The opening photograph fills the viewport. A wide composition places the reader on the right, with copy on the left. At aspect ratios up to 4∶5, crop the same photograph around the reader and place the copy below. Begin each scene with its headline. Reserve space for the longest scene so the store links and controls stay put.

Link to the stores in the opening story using a white Apple logo and the four-colour Google Play icon. Keep both flat and borderless on hover, with a visible focus outline for keyboard navigation. The download section uses a deep teal background with the outlines of an open book. A pair of white cards connects each device label to its own QR code and store badge. On phones, show the two linked badges directly.

- Allow seven seconds per scene. Move a paper edge across the incoming photograph, lift the text into view and draw the underline. Advance only after the next image decodes. Pause automatic changes on keyboard focus, manual navigation, a hidden tab or a story outside the viewport. Always offer manual previous and next controls when enhanced.
- On screens at least 1000 × 680 CSS pixels with enough room for the content, translate the three chapters inside a sticky section. Use native vertical scrolling. Chapter links and the arrow, Home and End keys move between real URL fragments. Only the active chapter should accept focus in this layout.
- On smaller screens and when the text no longer fits, stack the chapters. In reduced motion, retain manual scene changes, show all three chapters in normal reading order and remove motion. With scripts disabled, show the first photograph, every chapter, ordinary links to the screenshots and the native disclosure menus.
- The illustrated steps, FAQ and download follow the tour. The short strip of words moves only as the reader scrolls. Keep it decorative, outside the accessibility tree.
- Use 44 px or larger primary touch targets and visible keyboard focus. The theme control uses a circular reveal with a fade fallback. Match the device on a fresh visit and keep manual language and appearance choices for the current tab.

## App previews

Keep phone captures complete, proportional and visibly labelled as sample content. Use the screen’s original aspect ratio inside a thin metallic phone frame. Keep its speaker in the bezel and the entire display clear. Pair each phone with a photo of books or readers. Start the chapter label with the text and number alone. Each chapter also offers a separate unaltered view of the screen in a native dialog. Fit the screenshot between the heading, screen selectors and original-image link. Allow the outer dialog to scroll on very short displays or with enlarged controls. Support arrow keys, Escape and focus return to the opener.

## Policy and support pages

Privacy, Terms, Community & child safety, Help & support and Delete account share the same document layout. Use a gold rule, category, large sans-serif heading, editorial summary and metadata. Above 1100 px a sticky contents list sits beside the text. On narrower screens use a native disclosure with the same section links. Keep the main reading column at most 43 rem on desktop with 1.8 line height. Place a rule between sections.

Keep the document, query and section fragment when changing languages. Preserve the app links for help, deletion requests and receipt checks. The footer links to all five pages in the current language.

## Product and imagery

Show actual app captures with sample-content captions. Store screenshot revision and capture provenance in `ASSETS.md`. Generated lifestyle scenes are disclosed in the footer. All three chapter photographs pair with separate original app captures so interface details remain readable.

Public books are represented by shared Home book discussions. Adding a book does not create a personal post. Match registration instructions to the current release. Readers can join with Apple, Google or email.
