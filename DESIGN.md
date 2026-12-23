---
version: 2
name: N.D. Patil Canteen – app design system
description: >
  A lively, neat accounts app. The numbers are the content: big, tabular figures on calm cards,
  with colour that always means the same thing. One blue for everything you press, a colour for
  every page and every kind of money, and one lit card per screen for the figure that matters.
  Fast keyboard entry on the PC, one-hand use on the phone, small movements only when a figure
  has changed. The values live in styles.css; this file says how to use them.

themes:
  light: "Steel – blue-grey pages (#b8c4de) with lighter cards (#d4dcef) and a dark slate menu. No white pages."
  dark:  "Night – near-black blue (#0b0d1b), cards #151829. The one used every day: change it only with great care."
  paper: "Always white with black text, whatever the theme (@media print)."

colors:                       # light · dark
  brand: "#4254f6 · #4d5ffa"  # buttons, the chosen option, the box you are typing in
  canvas: "#b8c4de · #0b0d1b"
  panel: "#d4dcef · #151829"  # cards and popups
  panel-2: "#c6d0e8 · #1c2034" # a tile inside a card
  input: "#e8edf9 · #10132a"
  ink: "#0d1327 · #eceef8"
  muted: "#38415e · #a5abc4"  # labels, hints
  line: "#a7b5d5 · #272b42"
  good: "#045640 · #4fd9a8"   # profit, paid
  bad: "#a01329 · #ff8f99"    # loss, still to pay
  warn: "#683900 · #f6bd55"   # reminders

money:                        # one colour per kind of money, the same in every bar, graph and list
  business: "#3a4cf0 · #7383ff"
  costs: "#d9432c · #f2705a"
  owners: "#7c4ff0 · #a884ff"
  emergency-fund: "#dd8a0c · #ffb93d"
  left: "#0a9a70 · #2fd3a0"

page-colours:                 # HUE in visuals.js: the icon tile, the light behind the title, the lit card
  dashboard: indigo
  daily: blue
  expenses: coral
  vendors: orange
  helpers: sky
  owners: violet
  fund: amber
  credit: pink
  items: teal
  bills: slate
  reports: green
  settings: slate

charts:
  line-up: "#07835f · #17b58f"
  line-down: "#cf2438 · #f05b68"
  pie: "#3650ee #0aa394 #e58a10 #d32a63 #9264f0, the rest #8b98b8"
  pie-dark: "#5a70ff #17b3a0 #d28b26 #d33d72 #ab83f2, the rest #4e5574"

typography:                   # system fonts only – the app works offline on PC and phone
  text: '"Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif'
  display: '"Segoe UI Variable Display", … (titles and figures)'
  numbers: tabular-nums on every amount, everywhere
  scale:
    hero-number: { size: 46px, weight: 700, use: "net profit today, once per screen" }
    chart-number: { size: 27px, weight: 700 }
    stat-number: { size: 22px, weight: 700 }
    page-title:  { size: 23px, weight: 700, phone: 19px }
    card-title:  { size: 15.5px, weight: 650 }
    label:       { size: 12.5–13px, color: muted }

radius: { card: 16px, button: 10px, small-button: 9px, tabs: 11px, pill: 99px }
elevation: { card: "a thin soft shadow", popup: "a deep one, over a dimmed page" }
---

# How screens are built

## Principles
1. **The number first.** Each screen leads with the figure the owner came for. Labels are small and muted; amounts are large, bold, tabular and right-aligned in tables.
2. **Colour always means something.** Blue is what you press. A page has its own colour. A kind of money has the same colour as its page and never another one. An expense category keeps its pie colour as a dot wherever it is listed.
3. **One lit card per screen.** It holds the main figure. On the Dashboard it says how the day is going: green light in profit, red in a loss, violet while nothing is entered.
4. **Colour is never the only signal.** A loss has a minus sign, pills carry words, reminders carry an icon and a sentence.
5. **Movement is feedback.** Things move only when a figure has changed or something opened: the line glides to its new shape, the pie turns to its new parts, numbers roll from the old value to the new one. No counting up from zero, nothing endless, nothing on a plain redraw, and nothing at all when the device asks for less motion.
6. **Counter-speed entry.** Enter moves to the next box, Ctrl+Enter saves, amounts select on focus. On the phone the main buttons are within thumb reach.

## Components
| Component | Rules |
|---|---|
| **Main button** | Brand blue, white text. One per area; other small buttons in cards are quiet (soft blue tint, blue text). |
| **Ghost button** | Card colour with a border. Secondary actions. |
| **Delete (✕)** | No fill; always has an `aria-label`. Deleting happens at once and shows Undo. |
| **Tabs** (Weekly, Monthly…) | A slightly darker trough; the chosen one is a raised light tab in brand blue. |
| **Stat tile** | Label, figure, optional small line, an icon in the tile's colour. `good` / `bad` colour the figure only. |
| **Lit card** (`.lit`) | Night blue with a light in the page's colour (`--glow`). White text; day names and labels sit on a soft edge of the card's own blue. |
| **Money bar** (`flowBar`) | One thin bar: costs, owners, emergency fund, left. Always in that order, always with the amounts written out next to it. |
| **People and vendors** (`face`) | Two initials on a round tile in their own colour, always next to the name. |
| **Table** | Muted headings, thin lines, amounts on the right, a bold total row. On phones a row becomes a small card. |
| **Popup** | Centred card on the PC, a sheet from the bottom on the phone with Save / Cancel always in view. |
| **Menu** | Part of the page on the PC. On the phone it slides in; a tap beside it only closes it. |
| **Logo** | The restaurant's fish, see [branding/LOGO-GUIDE.md](branding/LOGO-GUIDE.md). |

While the phone menu or a popup is open, the page behind it stays where it is (class `held` on `<html>`, set in app.js).

## Graphs (visuals.js, no library)
- **Line graph** for anything over time: a thin line with a soft wash, light grid lines, a ringed dot at the newest day. Below ₹0 the line turns red. It starts at the first entries and waits for today's instead of dropping to ₹0.
- **Pie** for where the money went: the five biggest categories plus "Other". Each row next to it is a button that opens those entries.
- Pointing (or a finger, or the arrow keys) shows one tooltip with the day and the amounts.
- A legend only when there are two or more lines. Text is never in a line's colour.
- Before changing a graph colour, check it for colour-blind readers and against the card, in both themes.

## Layout
- PC: 236px menu plus content up to 1480px wide; grids fold at 1180, 1100 and 1000px.
- Phone (up to 760px): slide-in menu, title bar that stays on top, tiles in two columns, popups from the bottom, clear of the notch and home bar.

## Accessibility (checked by `npm test`)
- Every box has a label and every icon button a name; popups are `role="dialog"` named by their title; messages are announced (`role="status"`).
- A visible ring on whatever has the keyboard; clickable rows work with Tab and Enter.
- Text has a contrast of at least 4.5 : 1 on what is really behind it (initials 3 : 1, the name is next to them).

## Do / Don't
- **Do** reuse `stat()`, `table()`, `card`, `pill`, `notice()` (app.js) and `icon()`, `mark()`, `face()`, `flowBar()`, `Viz.line()`, `Viz.pie()` (visuals.js).
- **Do** add every new colour as a variable for the light and the dark theme, and look at the printed page.
- **Don't** use `color-mix()`, `:has()`, CSS nesting or `oklch()`: older Android phones don't know them.
- **Don't** put a `transform` on `#view`: the day bar inside it is fixed to the screen.
- **Don't** add web fonts, a white page, a second button colour, or an animation that only decorates.
