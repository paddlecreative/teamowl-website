# Figma build notes: home page

Carried over from the Figma file "TeamOwl brand sprint", page "Website design",
frame **Home / Desktop 1440** (node `2219:3`), design v4, on 23 December 2026.

[Open the frame in Figma](https://www.figma.com/design/zMOjgmT4eGpfWpAoa0FrXq/TeamOwl-brand-sprint?node-id=2219-3)

The design covers desktop at 1440 only. Smaller screens were worked out in the
build, so they need a design review.

## Notes written on the design

These are the annotations from the Figma frame, word for word, with where each
one is built. The notes themselves are not shown on the site.

### 02 Problem: one problem at a time

Redesigned on 28 December 2026 at Matt's request, so it no longer matches Figma.
The copy is the same, plus a "Without TeamOwl" label. The three problems are a
short list, with one open at a time and one drawing beside it: a spreadsheet, a
phone at 23:47 and a file search. They move on every 7 seconds, with a pause
button, and stop when someone picks one. Reduced motion never moves on by itself.

The drawings must not look like TeamOwl. They use a system font and plain greys,
with no brand colours, brand fonts or stickers, so the mess is clearly other
tools. Built in `src/components/section/SplitProblem.astro`.

Each drawing sits on a photo of real swim teachers, added on 28 December 2026 at
Matt's request. The photos come from the Figma photo library and are not used
elsewhere on the page. Keep the faces clear of the drawing and the label.

### 03 Guide: who is behind TeamOwl

Changed after review on 28 December 2026, so it no longer matches Figma. The three
stickers are now a list of people, each with an icon and one line on their
experience. Two buttons follow. The quote is a Prussian speech bubble with the beak
from the owl mark. On wide screens the photo shrinks to keep the section on one screen.
Built in `src/components/section/SplitGuide.astro`. The quote is a placeholder in
`src/data/home.ts`.

### 04 What you get: tool card slider

> Slider: six tool cards (Bookings, Direct Debit, Teacher rota, Badges,
> Qualifications and DBS, Safety paperwork). On each slide the next card slides
> up and stacks on top; earlier cards stay peeking behind. Colours cycle Lime,
> Indigo, White Smoke.

Built in `src/components/section/StackTools.astro`. Card content is in
`src/data/home.ts`. Two blank cards (Indigo and Prussian) sit behind card 1, as
drawn, and drop away as real cards stack up.

Each card has its own picture of the app, drawn in
`src/components/item/ToolMockup.astro` with the app's own parts and colours. The
names and numbers in them are made up.

Below 75rem the cards sit under the text with the arrows right beneath them, and
they slide sideways, by swipe or arrow. From 75rem up they rise from below.

Changed after review on 23 December 2026: cards can be dragged and stay solid while
they move. The next card rises from below, as in the note above. A mouse drags
up and down. On touch screens a sideways swipe moves the cards up and down, so
that an up or down swipe still scrolls the page.

### 05 Plan: three steps with photos

Redesigned on 28 December 2026 at Matt's request, so it no longer matches Figma.
The step copy is the same. Each step has a photo from the Figma photo library
(S6, S11 and F11, not used elsewhere on the page), a small card showing what is
done, and a numbered line joining the steps. The cards slide up once as the
section arrives. Reduced motion shows everything in place. Keep faces clear of
the cards. Built in `src/components/section/StepsPlan.astro`.

### 08 FAQ: card stack

> Cards sit in a fanned stack. Click the card or the arrows and the front card
> slides off and moves to the back of the pile, showing the next question. Six
> questions: cost, hired pools, set-up time, parent app, data safety,
> cancelling.

Built in `src/components/section/StackFaq.astro`. Reference: the cherrypick.co
FAQ. The front card is always Lime. Behind it are White, Indigo and Prussian,
tilted 3, 6 and 9 degrees.

### Footer: reveal

> The footer panel has rounded bottom corners and scrolls up like a curtain. As
> you reach the end of the page, the full-width TeamOwl logo is revealed
> underneath on Lime (sticky, behind the panel). Reference: lassie.ai.

Built in `src/components/global/Footer.astro`.

Changed after review on 23 December 2026: the logo has no tagline here and sits
on the bottom edge of the screen (`src/assets/logo/wordmark.svg`).

Changed after review on 28 December 2026: the hole in the "o" winks once each time
the end of the page comes into view. Off for reduced motion.

### 01 Hero: the app, with callouts

Redesigned on 28 December 2026 at Matt's request, so it no longer matches Figma.
The headline, text and buttons are the same. They sit on the left, on Prussian. On
the right is one bright photo of a teacher laughing in the pool with two young
swimmers, with a phone in front. The photo is S8 in the Figma photo library, chosen
because Matt asked for a teacher and child in the water. It used to be in the
checklist section, which now has S4, so no photo repeats on the page. Keep the faces
clear of the phone and the callouts.

The phone shows the app's real Today screen in full, drawn in code from the app's own
layout and icons, with made-up names. Update it if that screen changes. It stands
taller than the photo and leans over its right edge at a slight angle, so the photo
and some space sit between it and the text.

The three callouts use the dark pill sticker from page 47 of the brand guidelines,
kept level. They sit across the phone's edge, so they are clearly about the app. They match the three promises in the headline: full, paid
and safe. Only the words are Lime, so the button stands out.
Built in `src/components/section/HeroHome.astro`.

The photo is now the fallback. Most visitors see a silent background video in its
place, played by SuperMoo at Matt's request. To change the video, swap `VIDEO_ID` in
that file. The photo shows instead for reduced motion, or if SuperMoo can't be
reached. The frame is taller than it is wide and stops just behind the phone, so only
the middle of a wide clip is seen.

### Hero: scroll effect

Added after review on 23 December 2026. As the page scrolls, the hero
narrows and its corners round off, with Lime behind it. Reference: lassie.ai.
The movement is eased, so it starts and ends gently and trails the scroll a
little. Page scrolling is smoothed too, with Lenis
(`src/utils/smooth-scroll.ts`). Both are off for reduced motion.
Built in `src/components/section/HeroHome.astro`.
On 28 December 2026 the hero was set to narrow by less than half as much as before.

### 09 Final call to action: full width photo

Changed after review on 28 December 2026, so it no longer matches Figma. One photo
fills the width with rounded corners and the same space on every side. Reference:
lassie.ai. The owl, headline and buttons sit together in the middle, with a Lime main
button. The photo is blurred and darkened behind them and sharp at the edges. The
section never fills more than one screen. The photo is A3 in the Figma photo library
and is not used elsewhere on the page.
Built in `src/components/section/CtaBillboard.astro`.

## Behavior notes from the build brief

- **Nav:** clear over the hero photo, then solid Prussian and fixed after
  scrolling. A menu button below 1024px wide.
- **Ticker:** an endless scroll with a pause button. The button is not in the
  design. Moving content needs one to meet accessibility rules.
- **Card stacks:** work with the arrows, left and right arrow keys, and a swipe.
  Every answer stays in the page for screen readers and search engines, and the
  current card is read out when it changes.
- **Reduced motion:** the ticker holds still and cards change without sliding for
  anyone who has asked their device for less motion.
- **Checklist form:** the email provider is not chosen. Add its address to
  `CHECKLIST_FORM_ENDPOINT` in `src/consts.ts`. Until then the form says the
  checklist is not live, and saves nothing.

## Brand rules

- Headlines are two colors over two lines. On light: Indigo, then Prussian. On
  dark: White Smoke, then Lime. Use `<Heading class="heading-accent">` and wrap
  the accent line in `<strong>`.
- Photos never use circle crops. Use `SwooshImage`.
- Words on a photo get a 30% Prussian overlay. The hero uses 45%.
- Stickers are flat pills in Alan Sans Bold. Use `Sticker`. The pair on the
  checklist photo is tilted 6 degrees, because that is how Figma shows it.
- One `Button` with four looks:

| Figma type    | In code                                         |
| ------------- | ----------------------------------------------- |
| Primary       | `<Button>`                                      |
| Ghost         | `<Button emphasis="secondary">`                 |
| Lime          | `<Button emphasis="highlight">`                 |
| Ghost on dark | `<Button emphasis="secondary">` in a dark theme |

## Copy rules

- UK English, plain and friendly, swim school focused.
- No em dashes or en dashes, no exclamation marks, no water puns.
- Never show a price. Pricing is not decided.
- Guide section: no founder names, no numbers.

## Color and theme map

| Brand color  | Hex       | Token in `base.css` | Theme class    |
| ------------ | --------- | ------------------- | -------------- |
| White        | `#ffffff` | `--light-100`       | `theme-light`  |
| White Smoke  | `#f4f4f4` | `--light-200`       | `theme-smoke`  |
| Prussian     | `#191e33` | `--dark-900`        | `theme-dark`   |
| Space Indigo | `#2d354f` | `--dark-800`        |                |
| Lime         | `#f2ff94` | `--brand-500`       | `theme-brand`  |
| Indigo       | `#4342f6` | `--accent-500`      | `theme-accent` |
| Cinnabar     | `#ef3730` | `--negative-500`    |                |

Section headings share a small set of type sizes, so they differ from Figma. They
went up twice after review, and are now 68 at desktop and 42 on a small phone.

## Figma sources

| Item                   | Node                  | File                                  |
| ---------------------- | --------------------- | ------------------------------------- |
| Logo, primary/reversed | `22:55`, `22:78`      | `src/assets/logo/logo.svg`            |
| Owl mark               | `22:101`              | `src/assets/logo/mark.svg`            |
| Swoosh photo mask      | `2141:1754`, `2134:7` | `src/assets/graphics/swoosh-mask.svg` |
| Footer swoosh band     | `2127:217`            | `src/assets/graphics/swoosh-band.svg` |
| Buttons                | `2234:165`            | `src/components/Button.astro`         |

## To settle before launch

- Draft copy: tool cards 2 to 6 and FAQ answers 2 to 5.
- Confirm FAQ answers 4 (parent app), 5 (data safety) and 6 (cancelling).
- A real customer quote for the Guide section.
- The domain, and the sign up and log in addresses.
- The checklist email provider.
- Pages the menu and footer link to that are not built yet.
