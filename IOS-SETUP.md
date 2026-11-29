# iPhone app: build it on the Mac

This puts the real iPhone app on your phone, with the same screens as Android, payment reminders that come even when the app is closed, and the camera for bill photos. Apple only allows iPhone apps to be built on a Mac, so these steps are done there.

**Time needed:** about 1 hour the first time (mostly downloading Xcode), then 2 minutes for each update.

---

## 1. Get the Mac ready (once)

1. Open the **App Store** on the Mac, search for **Xcode**, and click **Get**. It is free but big (about 10 GB), so let it download.
2. Open **Xcode** once. Accept the licence, and when it asks which platforms to install, tick **iOS**. Wait for it to finish, then close Xcode.
3. Install **Node.js**: go to **https://nodejs.org**, download the **LTS** version for macOS and install it.

## 2. Download the app and open it in Xcode

Open **Terminal** (press ⌘ Space, type *Terminal*, press Enter) and paste these lines one at a time, pressing Enter after each:

```bash
git clone https://github.com/shlokvpatill-cpu/expense-tracker.git
cd expense-tracker
npm install
npm run ios
```

If the Mac asks to install the "command line developer tools" after the first line, click **Install**, wait, and run the line again.

The last line opens the app in **Xcode**. The first time, Xcode spends a minute or two fetching its parts (shown at the top of the window).

## 3. Sign it with your Apple ID (once)

1. In Xcode's left column, click **App** (the blue icon at the very top).
2. In the middle, under **Targets**, click **App**, then open the **Signing & Capabilities** tab.
3. Next to **Team**, choose **Add an Account…**, sign in with your Apple ID, then pick **"Your Name (Personal Team)"**.
4. If Xcode says the bundle identifier *com.ndpatil.canteen* is not available, change it to something only you would use, e.g. **com.shlokpatil.canteen**.

## 4. Put it on the iPhone

1. Connect the iPhone to the Mac with its cable. Unlock it and tap **Trust** if it asks.
2. On the iPhone, turn on **Developer Mode**: **Settings → Privacy & Security → Developer Mode → On**, then restart the phone when it asks. (If you don't see Developer Mode, do step 3 below once first; it appears after that.)
3. In Xcode, at the top of the window, click the device name and choose **your iPhone**, then press the **▶** button.
4. The first time, the iPhone won't open the app yet: go to **Settings → General → VPN & Device Management**, tap your Apple ID and tap **Trust**. Then tap the **Canteen** icon.
5. In the app, go to **☰ → Settings & Backup → Cloud sync** and sign in with the same details as on the computer. All your data comes in.

Once the real app is working, you can delete the old **Canteen** Home Screen web app icon if you added one. Your data is safe in cloud sync.

---

## Good to know

- **Free Apple ID:** Apple lets an app signed this way run for **7 days**. When it stops opening, connect the iPhone to the Mac, open the project (`npm run ios` in the expense-tracker folder) and press **▶** again. Your data stays.
- **Paid Apple Developer account (₹8,700/year):** the app lasts a year, and you can send new versions to the phone without a cable through **TestFlight** (in Xcode: **Product → Archive → Distribute App → TestFlight**).
- **Reminders:** the first time, the app asks to send notifications. Tap **Allow** to get the daily "who owes money" reminder.
- **Bill photos:** the first time you tap **Take photo**, tap **Allow** for the camera.

## Updating to a new version

In Terminal:

```bash
cd expense-tracker
git pull
npm install
npm run ios
```

Then press **▶** in Xcode with the iPhone connected.
