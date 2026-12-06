# Accessibility: WCAG 2.1 AA

Checked on 2026-12-06 at 360 px and 320 px wide, in English and Myanmar, on all 15 pages plus the Random Game and Daily Reward Rules sheets.

## How it was checked

- axe-core 4.10 automated scan (tags wcag2a, wcag2aa, wcag21a, wcag21aa): no violations.
- Scripted keyboard and motion checks: focus ring, focus kept inside open sheets, Escape returns focus, tab rows with arrow keys, slideshow pause, logo animation stops, no endless CSS animation.
- Reflow at 320 px and the 1.4.12 text-spacing override: no horizontal scroll.
- Not done yet: a pass with a real screen reader (TalkBack on Android, VoiceOver on iOS). Do this before launch, in both languages.

## What was fixed

| WCAG | Problem | Fix |
|---|---|---|
| 1.4.3 Contrast | White on the Live red (3.2:1), the avatar blue (3:1) and the Event tag (3:1); muted day labels on milestone tiles (3.96:1) | Live red is now `#d62839` (5:1), the avatar uses the darker blue (5.6:1), the Event tag has dark text, and milestone labels are lighter (6.8:1) |
| 1.4.11 Non-text contrast | Input borders 1.6:1 | Borders `#6478ad` (3.4:1 on the card) |
| 2.2.2 Pause, stop, hide | Slideshows, looping GIFs and pulsing effects never stopped | Slideshows pause on touch, hover or keyboard focus, and have a pause button that is hidden on screen and appears when reached with Tab (the client asked for no visible button). The Rewards banners are still images. The header logo plays for 5 s, then shows the still image. Button shine, the today-tile pulse, the dice wobble, the Live dot and the reel roll all stop within 5 s. |
| 2.4.3 Focus order, 2.1.2 No keyboard trap | Focus could leave an open sheet, and closing lost the position | Tab cycles inside the open sheet, and Escape or Close returns focus to the button that opened it |
| 4.1.2 Name, role, value | Tab rows were links without `href` (not reachable by keyboard) and had the wrong role | Real buttons with `role="tab"` and `aria-selected`; arrow keys move between tabs |
| 2.4.4 Link purpose | Game image links had no name | The image link duplicates the title link, so it is hidden from screen readers and skipped by Tab |
| 3.3.2 Labels | Sign-in, sign-up and reset fields used placeholder text only | Visible labels above every field |

## Rules for new work

- Text 4.5:1, large text and UI borders 3:1. Check new colours against `--bg` and `--surface`.
- Anything that moves on its own stops within 5 s or gets a pause button. Keep everything off under `prefers-reduced-motion`.
- Tap targets at least 44 × 44 px.
- Every field has a visible label. Every icon-only button has an `aria-label` from i18n.
