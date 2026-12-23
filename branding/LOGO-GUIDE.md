# The app's logo

Since version 1.9.0 the app uses the **restaurant's own fish logo**: the round thali that turns into a pomfret. The rules for signs, menus and bags are in the restaurant's own guide (`restaurant/LOGO-GUIDE.md`, kept on the restaurant's computer and not published in this repository).

In the app it is always the cream fish on a kokum red tile.

| | HEX | Use |
|---|---|---|
| Kokum red | `#8E1B3A` | The tile |
| Coconut cream | `#FFF4E3` | The fish |

## Files (in `final/`)
| Use | File |
|---|---|
| App icon, any size | `app-icon.svg` |
| App icon under 48 px (thicker rim, no scales) | `app-icon-small.svg` |
| iPhone / web app | `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `favicon.svg` |
| Windows | `../icon.ico` (built into the .exe) |

## Changing an icon
Every icon (Windows, web, iPhone, Android, launch screens) is drawn by one script:

```bash
npx electron scripts/make-icons.js
```

The smallest sizes (16, 20, 24 and 32 px) have their own drawing in that script, with the edges on whole pixels, so the fish stays clear in the taskbar. The logo in the menu is in `index.html`, and the one-colour fish of the Android reminders in `android/app/src/main/res/drawable/ic_stat_notify.xml`.

## Rules
- Don't stretch, tilt or flip the fish, change its colours, or add shadows and gradients to it.
- Keep it on the kokum red tile inside the app; it doesn't change with the theme or the page.
- Before using the logo on anything new that is public, have a trademark search done. This guide can't confirm that it is free to register.

The first logo of the app (a bowl with three rising bars, versions 1.3.6 to 1.8.2) is kept in `earlier-bowl/` for reference only.
