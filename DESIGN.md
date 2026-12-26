# Design rules (version 3, after Apple's Human Interface Guidelines)

**The screen steps back, the accounts come forward.** Neutral surfaces, one accent, colour only where it means something.

- **Surfaces:** dark theme is black (`--bg`) with grey cards (`--panel`), no outlines and no shadows. The light theme is Steel, never white. Tokens are at the top of styles.css.
- **Accent:** blue, for the page's main button and the chosen tab. Other buttons are grey or tinted.
- **Money keeps its colour:** business blue, costs red, owners violet, emergency fund amber, what is left green.
- **One lit card per page:** the main figure. Everything else is quiet.
- **Shapes:** buttons and switches are capsules; cards have large smooth corners (`corner-shape: squircle` where the browser can).
- **Type:** the system font of the device, sizes in rem so they follow the reader's text size. One large title per page.
- **Phones:** tab bar for the four pages used most, "More" for the rest; popups are sheets with a handle, closed by pulling down; anything to tap is at least 38 px high, main controls 44.
- **Lists of people** on a phone: one line each (name, amount, main button), the rest in a sheet behind the name.
- **Explanations** go in a `.hint` right after a card's `h2`; app.js puts them behind a "?".
- **Motion** only answers something: digits that changed roll, a sheet follows the finger, a picture turns into a tick. Nothing moves with "less motion" on. No haptics (the owner's choice).
- **Readable:** text at least 4.5:1 on its background in both themes. **Paper** is always white.
- **Logo:** the cream fish on kokum red, never recoloured (branding/LOGO-GUIDE.md).
