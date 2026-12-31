# Changelog

What changed in each version of the Expense Tracker. Newest first.

## 2.1.0 – 31 Dec 2026 – History of each helper and owner
- **A history for every owner:** what they took in a month, what they took in total, and how much is left to be paid to them (month-end share and money spent from their own pocket).
- **A history for every helper:** what they received in a month and in total, and the salary left to pay.
- Both list every month. Tap a month to see its entries, and pay, add, edit or delete from there.
- Open it with the new "History" button, or by tapping the person.

## 2.0.0 – 26 Dec 2026 – A redesign after Apple's guidelines
**A calmer look**
- Black and grey in the dark theme, softer Steel in the light one. The page's colour is kept for money, icons and the one card that matters.
- Large page titles, smooth corners, round buttons and frosted bars. Text follows the text size chosen on an iPhone.
- When a figure changes, only its changed digits roll. The copy button turns into a tick.

**On the phone**
- **A tab bar at the bottom:** Dashboard, Daily, Expenses and Credit are one tap away. "More" opens all pages.
- **Popups are sheets:** pull one down to close it.
- **Shorter lists:** a customer, vendor or helper takes one line, with the amount and the button used most. Tap the name for everything else.

**Everywhere**
- Explanations wait behind a small "?" next to the title.
- Expenses shows Repairs, License renewals and Vendor bills only when there is an amount.
- Item Sales has its day and its month next to the table they change.
- Tap or click a helper to see the month's salary, bonuses and what is due.

## 1.9.0 – 23 Dec 2026 – A new look: Steel theme, graphs and the fish logo
**A new look**
- **Colours that mean something:** every page has its own colour and icon, and each kind of money keeps one colour everywhere: business blue, costs coral, owners violet, emergency fund amber, what is left green.
- **Today in one card:** the day's net profit, the last 7 days as a line, and a bar that shows where the day's money went. The card turns green in profit, red in a loss, and stays violet until something is entered.
- **Line graph and pie on the Dashboard:** net profit and "Where the money went" for 7 days, 30 days or 12 months. Point at the graph to read a day; press a part of the pie to see the expenses behind it.
- **New light theme:** soft blue-grey ("Steel") instead of white. The dark theme stays; choose in Settings → Theme.
- **New logo:** the restaurant's fish, on the app icon and in the menu.
- Graphs and figures move only when something has changed, and not at all when the device is set to less motion.

**Easier to use**
- **The page behind the open menu or a popup no longer scrolls,** and a tap beside the menu only closes it.
- **Items sold** on Daily Entry uses the full width of a wide screen: two items in a row, so the list is half as long.
- **Move day…:** Undo now also takes you back to the day the entries came from.
- **Profit Reports → Left after owners** now also takes off the money put in the emergency fund, as the Dashboard and the month-end share already did.
- The profit graph waits for today's entries instead of dropping to ₹0 every morning.
- Printing gives clean white pages from both themes, without buttons and boxes.
- On phones, page titles no longer run under their buttons.
- **iPhone:** the menu and popups stop above Safari's address bar, and a new version arrives complete the next time the app is opened.
- Small text on coloured cards and buttons is easier to read.
- The Windows app opens in the colour of your theme, without a white flash.

## 1.8.2 – 21 Dec 2026 – Fix entries made under the wrong date
- **Move day…** on Daily Entry: entries typed in under the wrong date can be moved to the right day in one go. Tick which parts to move (sales and items, expenses with their bills and vendor payments, helper bonuses and payments, owners' amounts, emergency fund, udhaar); if the other day already has sales, they are added together. Undo appears for a few seconds after.
- **Edit** next to helper bonuses and payments, owners' amounts and emergency fund entries (on Daily Entry, Helpers and Owners), to fix the date, amount, person or note. Before, they could only be deleted.
- Undo after deleting an emergency fund entry now brings it back.

## 1.8.1 – 20 Dec 2026 – Emergency fund entries stay in sync
- **Emergency Fund entries no longer disappear:** a phone still on a version older than 1.8 told cloud sync that the fund entries were deleted, which removed them on every device. Fund entries are now synced in a way older versions leave alone.
- Devices no longer touch synced entries made by a newer version of the app, and read everything once after an update.

## 1.8.0 – 30 Nov 2026
- **Emergency Fund:** a new page for the canteen's own savings account, kept apart from the owners, with its balance, what was put in and what was taken out. The old "Recurring Account" owner and its entries were moved here by themselves. The daily amount is added on Daily Entry under the owners; it comes out of the profit left to share, but is no longer counted as an owner's drawing.
- **Udhaar is no longer counted as profit:** credit given to customers is money they still owe, so it is shown separately ("udhaar given, counted when paid back") and only counts as business on the day it is paid back.
- **Weekly / Monthly / Custom range on Owners and Helpers:** pick any dates to see what owners took and what helpers were paid. Monthly still shows the month-end profit share and the salary due.

## 1.7.1 – 30 Nov 2026
- **Amounts can be typed as a sum:** type 400+150+700 in any amount box and it saves ₹1,250, showing "= ₹1,250" as you type. Multiplying works too (20x45).
- **A sum in the description fills the amount:** "Chicken 400+150+700" in Add expenses fills in ₹1,250 by itself.
- The expense lists keep how the amount was added up, shown in small text under it.
- On phones, amount boxes open the keypad with a + key.
- **iPhone app:** the project for a real iPhone app is in the repo; build it on a Mac with `npm run ios` (see IOS-SETUP.md).

## 1.7.0 – 29 Nov 2026
**iPhone version**
- **Use it on an iPhone:** open https://shlokvpatill-cpu.github.io/expense-tracker/ in Safari, tap Share → **Add to Home Screen**, and it opens like an app, full screen with its own icon. It works without internet and syncs with the PC and Android phone through cloud sync.
- **Saving files on iPhone:** backups, Excel files and bills open the iPhone share sheet (Save to Files, WhatsApp, Mail).
- iPhones don't allow timed reminders from Home Screen apps, so the customers who owe money are shown on the Dashboard instead; the PC and Android reminders are unchanged.
- **Phones and tablets:** keyboard-shortcut hints are hidden on touch screens, typing boxes no longer make the iPhone zoom in, the screen stays clear of the notch and home bar, and the category list in Settings is more compact.

## 1.6.0 – 16 Nov 2026
**Faster expense entry**
- **"Usual" buttons** in Add expenses for the things bought most in the last 30 days (e.g. Chapati, Milk, Pav, Mutton). One tap adds a row with its category and vendor filled in. The buttons update by themselves as buying habits change.
- **Amount from quantity:** typing a quantity in the description, like "Chapati (400)", "8L Milk" or "Chicken 18kg", fills in the amount at the usual rate. The rate is learned from past purchases of a similar size, so a big daily order and a small top-up each get their own price.
- **Rate check:** a note appears when an amount is 15% or more off the usual rate, e.g. "₹6.5 each – usually ₹4.5 each (+44%)".
- **Duplicate warning:** saving the same item at the same amount twice on one day asks before adding it again.
- **Undo after deleting:** deletes happen straight away, with an Undo button for a few seconds instead of an "Are you sure?" pop-up. A deleted bill photo is only removed for good once Undo is gone.

## 1.5.1 – 16 Nov 2026
- **Menu items whose price changes every day** (e.g. fish at market price): tick "Price changes every day" on the item, and Daily Entry asks for today's price next to the quantity, filled in with the last price used.
- Each day's item sales are saved at that day's price; the menu list shows the last price used and its date.

## 1.5.0 – 16 Nov 2026
- **Weekly / Monthly / Custom range** picker on Expenses, Vendors, Customer Credit, Item Sales and Bills & Documents (Bills also has "All time"). Each page remembers its own period.
- **Automatic expense categories:** typing a description picks the category, first from how the same thing was filed before, then from common words (chicken, Pepsi, onion, gas, FSSAI…). A category picked by hand always wins.
- **New categories:** Chapati, Pav & Bhakri · Cold Drinks & Beverages · Kitchen Utensils & Equipment. Past expenses were sorted into them.
- **Enter key in Add expenses:** description → amount → next row.
- **Setting to hide keyboard shortcut hints** (Settings → General).

## 1.4.1 – 16 Nov 2026
- **Amount left after the owners' cut:** shown for today on the Dashboard, for this week and this month, and on Profit Reports.

## 1.4.0 – 11 Nov 2026
- **New Dashboard:** today's net profit as one big number, bars showing where the money came from and went, four quick buttons, and one "Needs attention" list (vendor dues, credit to collect, salaries due, licences expiring, backups).
- **New Daily Entry:** a progress strip showing which parts of the day are done, numbered sections with ticks, the day summary led by net profit, and a bar at the bottom of the phone screen with today's profit and a WhatsApp copy button.
- A design system (DESIGN.md) applied across all screens; thumb-sized controls on phones; small polish such as button press feedback.

## 1.3.6 – 11 Nov 2026
- **New logo and app icon** (a bowl whose steam rises as growing bars) on the Android launcher, splash screen, reminder notification, the Windows app and the sidebar.
- **Accessibility:** every box has a label, icon buttons have names, clickable rows work with the keyboard, a visible focus ring, bigger tap areas on phones, and no animations when the device asks for reduced motion.
- **Automated tests** (`npm test`) for the main tasks: daily sales, expenses, vendor bills and payments, customer credit and profit reports.

## 1.3.5
- The app as first put into daily use: daily sales and items, expenses with bill photos, vendors, helpers, owners' drawings and profit shares, customer credit, profit reports, Excel export, backups and cloud sync between the PC and the phone.
