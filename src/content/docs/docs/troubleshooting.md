---
title: Troubleshooting
description: What a message or problem means, and what to do about it.
---

Find the message you saw, or the problem you have, and follow the fix. Messages are quoted as the app shows them. If yours is not here, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) with the exact text.

## Starting the app

### The app starts, but there is no window

Click the orange icon in the system tray (the menu bar on a Mac), or open the app again. A new install starts with your computer and stays in the tray. To change that, open Settings, **General**, and turn off **Start minimized** or **Run on startup**.

### Closing the window does not quit the app

Right-click the tray icon and choose **Quit**. Closing the window keeps the app in the tray, so it can go on saving what you copy. To make closing the window quit the app, turn off **Close to system tray** in Settings, **General**.

### "Orange Copy Paste needs the Microsoft Edge WebView2 Runtime" (Windows)

Click **Yes**. The app downloads Microsoft's installer, checks that Microsoft signed it, and runs it. This needs an internet connection. The app draws its windows with this runtime; most PCs have it, but some Windows 10 PCs do not. To install it yourself, use [Microsoft's download page](https://developer.microsoft.com/en-us/microsoft-edge/webview2/).

### "Orange Copy Paste cannot open without the Microsoft Edge WebView2 Runtime" (Windows)

Click **Yes** to open Microsoft's download page, then download and run the **Evergreen Bootstrapper** and open Orange Copy Paste again. You see this when you clicked **No** before, or when the install did not work, for example because the PC is offline. The message says which step failed.

### "Orange Copy Paste could not start" (Windows)

Read the error under that line. If it mentions WebView2 or the webview runtime, install the runtime from the link in the message, then open the app again. For any other error, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) and attach the log file the message names.

### "The app could not be replaced. Close Orange Copy Paste, then try again." (Windows setup)

Right-click the tray icon, choose **Quit**, then click **Try again** in setup.

### "The app could not be copied to ... Try another folder." (Windows setup)

Choose another folder and try again. Pick one on this computer that you can save files in.

### "Your data folder is not available"

Connect the drive the folder is on, then press **Yes** to try again. You see this when you moved your data to a drive that is now missing. If you press **No**, the app offers to open with the standard data folder, which does not show your history and notes. They are not deleted: connect the drive later and choose that folder again next to **Data folder** in Settings, **Privacy and data**.

## Copying and pasting

### Pressing Ctrl+Shift+V does nothing

Check these in order:

1. The app is running: its icon is in the system tray. On a Mac it is in the menu bar, and the default shortcut is <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>.
2. In Settings, **Popups**, the **Quick paste popup** switch is on.
3. **Quick paste shortcut** on the same page shows the keys you press.
4. On Linux with Wayland, the built-in shortcuts do not work. Follow [How to set up hotkeys on Wayland](/docs/linux/#how-to-set-up-hotkeys-on-wayland).

### The copy shortcut saves to history, but no popup appears

Turn on **Copy popup** in Settings, **Popups**. If it is already on, what you selected is the newest entry in your history. Copying it again changes nothing, so there is nothing to show.

### My custom shortcut is back to the default after a restart

Close the other app that uses your combination, or change its shortcut, then restart Orange Copy Paste. The other app took the keys first, so the default is used for this run. You can also pick another combination in Settings, **Popups**.

### The paste popup opens, but nothing is pasted (Mac)

Turn on Orange Copy Paste under **System Settings**, **Privacy & Security**, **Accessibility**. The app needs that permission to press Cmd+V for you. See [First launch](/docs/macos/#first-launch).

### "Orange Copy Paste is damaged and can't be opened" (Mac)

Clear the quarantine flag once; the command is in [First launch](/docs/macos/#first-launch). The downloaded build is not signed with an Apple certificate.

### The paste popup opens, but nothing is pasted (Linux)

Install the tool that types the paste: `xdotool` on X11, `wtype` on Sway, Hyprland or River, or `ydotool` with its service running on GNOME or KDE Wayland. See [Runtime packages](/docs/linux/#runtime-packages).

### Popups open in the middle of the screen (Linux)

This is expected on Wayland, which does not tell apps where the cursor is. See [What Linux leaves out](/docs/linux/#what-linux-leaves-out).

### "Too large for history"

Paste as usual: what you copied is still on your system clipboard. It is over 4 MB, so it is not kept in history.

### "You can pin up to 10 items. Unpin one first."

Unpin one, or use **Saved** instead, which has no limit. See [Concepts](/docs/concepts/#your-clipboard).

## Changing shortcuts

These messages appear in Settings, **Popups**, when the app refuses a new shortcut. Your old shortcut stays. The keys in the message are the ones you pressed. The full rules are in [Popup shortcut rules](/docs/shortcuts/#popup-shortcut-rules).

### "Ctrl+Alt+V is taken by another app. Pick another."

Pick a different combination, or change the shortcut in the other app and try again.

### "A shortcut needs Ctrl, Alt or Win."

Hold one of those keys as well, for example <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd>. A key on its own, or with only <kbd>Shift</kbd>, would fire while you type. On a Mac the message is "A shortcut needs Cmd, Ctrl or Option."

### "Ctrl+X is your system's copy, cut or paste key."

Add another modifier, for example <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>X</kbd>. <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>X</kbd> and <kbd>Ctrl</kbd>+<kbd>V</kbd> (<kbd>Cmd</kbd> on a Mac) stay with your system.

### "Ctrl+Shift+V is already the quick paste shortcut."

Pick another combination, or change the other popup's shortcut first. The two popups cannot share one.

### "That key can't be used in a shortcut."

Use a letter, a digit or a function key instead.

## Missing history

### "Could not load your clipboard history. Nothing was deleted. Restart the app to try again."

Restart the app. Your entries are still on this computer. If the message comes back after every restart, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) with the exact text.

### My clipboard history is empty on a new computer, or after a restart

1. Check that **Keep history across restarts** is on in Settings, **Clipboard**. When it is off, a restart clears what is not pinned, saved or synced.
2. If you use cloud sync, sign in. What your account holds comes back on its own, including your groups' items. If **Sync automatically** is off, press **Refresh** on the **Account** screen.
3. If anything is still missing, click **Restore** next to **Restore from cloud** on the **Account** screen. See [How to restore your history from the cloud](/docs/cloud-sync/#how-to-restore-your-history-from-the-cloud).

An entry that was cleared and never reached the cloud cannot be brought back.

### "Nothing to restore." but entries are still missing

Look on the computer where you copied them. This one already has everything your account holds, so the missing entries never reached the cloud. You may have been signed out when you copied them, or they were over a [sync limit](/docs/cloud-sync/#files-images-and-folders).

### "Could not restore from the cloud. Check your connection and try again."

Check your internet connection and click **Restore** again. Anything already restored stays. "Cannot reach the server. Check your connection and try again." means the same.

### "Sign in on the Account screen first."

Sign in on the **Account** screen, then click **Restore** again. Do the same for "Your session expired. Sign in again on the Account screen."

### Old or deleted entries came back after updating

Delete the ones you do not want. The first start after updating from an old version can bring back entries that version dropped, and items whose removal never reached the server. Deleting a synced item removes it from your other devices too.

## Signing in

### "That email and password do not match an account."

Check both, then try again. If you forgot the password, or have not signed in since an old version of the app, [reset it](/docs/cloud-sync/#how-to-reset-a-forgotten-password).

### "Confirm your email first. The link is in your inbox."

Open the confirmation email from sign-up, click the link, then sign in on the **Sign in** tab.

### "An account already uses that email. Sign in instead."

Switch to the **Sign in** tab.

### "Incorrect password. It does not match the one this account was encrypted with."

Use the newest password. It was changed on another computer.

### "Your session expired. Sign in again."

Sign in again on the **Account** screen. If you see this after opening a password reset link, the link has expired: ask for a new one with **Forgot?**.

### "Too many attempts just now. Wait a minute and try again."

Wait a minute, then try again.

### "Cannot reach the sign-in service."

Check your internet connection. If it works, wait a few minutes and try again. Do the same for "The sign-in service is having trouble."

### "Could not start Google sign-in because another app is using the ports it needs."

Close any other copy of this app, then click **Continue with Google** again. If that does not help, restart your computer. Google sign-in needs one of the ports 53170 to 53172, and all three are in use.

### "Google sign-in timed out. Try again."

Click **Continue with Google** again and finish in the browser tab it opens. The app waits 5 minutes.

### "Reconnecting to your account"

Wait: you are still signed in, and the app picks up on its own when the server answers. To sign in now instead, click **Sign in with a password instead**.

### The sign-in form came back with no message

Sign in again. This computer was removed from your account on another device.

### Sign-in fails with the right password (Linux)

Install and start GNOME Keyring or KWallet, then try again. The app keeps its keys there, and signing in fails when neither is running. The app then shows a general message such as "Could not sign in. Check your email and password." or "Could not complete sign-in."

## Password and recovery code

### "This reset link was already used, or it was sent to a different install of the app."

Click **Forgot?** and **Send reset link** again in this app, then use the new email. A reset link works once, and only in the app that asked for it.

### "This device has never held your encryption key ..."

Enter your **Recovery code** and click **Use the recovery code**, or reset from a computer you have signed in on before. A new password alone cannot open your synced data on a computer that never held your key.

The last resort is **Start over with a new key**. **Warning:** everything synced so far can then no longer be read, by anyone.

### "That recovery code does not match this account."

Check the code. Dashes, groups and upper or lower case do not matter.

### "This account has no recovery code."

Reset from a computer you have signed in on before, or use **Start over with a new key**.

### "The current password is wrong."

Type your current password again. You need it to change your password or make a new recovery code.

## Sync and storage

### "Not synced: ..."

Open the **Account** screen and look under **Not synced**. It groups the items by reason; click a reason to see them. Fix the reason, then click **Try again**. **Dismiss** clears the list and leaves the items on this computer.

| Reason starts with | What to do |
|---|---|
| "Over the size limit for synced images and files." | Nothing. Items over 5 MB stay on this computer. |
| "Too big to sync." | Nothing. Very long text stays on this computer. |
| "Cloud storage is full." | Remove some synced files or larger images from the cloud, then **Try again**. |
| "Your account has reached its limit of synced items." | Remove some items from the cloud, then **Try again**. |
| "The file could not be read." | Copy it again. It may have been moved or deleted. |
| "The server could not find the uploaded file." | Click **Try again**. |
| "You are no longer in a group this item is shared in." | Stop sharing the item there, then **Try again**. |
| "Only the member who wrote this can change it in the group." | Nothing. Only the author can edit an item in a group. |
| "Update the app to sync this item." | [Update the app](/docs/updates/), then **Try again**. |
| "The server refused this item." | Click **Try again**. If it comes back, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues). |
| "The server refused to delete this item." | Click **Try again**. It is still in the cloud. |

### "Storage is 90% full"

Remove files and larger images you no longer need online: right-click one and choose **Remove from cloud**, which keeps it on this computer. When storage is full, files and larger images stop syncing. Text, notes and small images still sync. See [Files, images and folders](/docs/cloud-sync/#files-images-and-folders).

### "3 items are waiting to sync"

Turn on **Sync automatically** on the **Account** screen, or upload them yourself: right-click an item and choose **Upload to cloud**. While automatic sync is off, new items stay on this computer until you upload them. See [Sync modes](/docs/cloud-sync/#sync-modes).

### "Can't reach the sync server."

Check your internet connection, then click **Retry**. Your changes wait on this computer and upload when the server answers. The **Account** screen shows **Offline** meanwhile.

### "This account is suspended, so nothing syncs. Your items are still on this device."

Ask whoever runs the sync server why. For the server the app comes with, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues), and leave your email address out of it. Your history and notes keep working on this computer.

### "Sync stopped", or a message that syncing stopped

Your items are still on this computer. What to do depends on the message:

| The message says | What to do |
|---|---|
| "This version of the app is too old for the server" | [Update the app](/docs/updates/). |
| "This device cannot read its saved sync data" | Update the app. If you already have the latest version, sign out and in again. |
| "The server has a different security identity for this account" or "The server sent older security data than this device has already seen" | Ask whoever runs the sync server. For the server the app comes with, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) with the exact text. The app stopped because the server's answer does not match what this computer remembers. |

### A note named "(conflicting copy)" appeared

Copy over what you want to keep from it, then delete it. You changed the same note on two devices before they synced, and the copy holds the text from this computer. See [Offline and conflicts](/docs/cloud-sync/#offline-and-conflicts).

### My settings changed on every device after I signed in on a new computer

Update the app on every device, then set the theme, layout and anything else again where it changed. Old versions sent one computer's settings to all of them. Now only a few settings sync; see [Which settings sync](/docs/settings/#which-settings-sync).

### I pointed the app at my own server and want the default back

Sign out. Then in Settings, **Updates**, turn on **Developer options** if it is off, and press **Reset to default**. Turning **Developer options** off does not do it. See [How to undo a developer setting](/docs/settings/#how-to-undo-a-developer-setting).

## Saving on this computer

### "Saving is paused." or "Saving has stopped responding."

Click **Restart app**. The app could not save your history.

### "Your disk is refusing to save."

Free up disk space, and check that antivirus software is not blocking the data folder. The app keeps trying, and the message goes away once a save works.

### "Your data was not moved"

Read the reason in the message, fix it, and choose the folder again. Nothing was lost: the app still uses the old folder.

### The app refuses the folder I chose

Choose a folder that fits these rules. They apply to **Data folder** in Settings, **Privacy and data**:

| Message | What to choose |
|---|---|
| "A network folder cannot hold your data." | A folder on this computer. |
| "That drive does not have enough space." | A drive with more free space, or free some up. |
| "There are already other files in ..." | An empty folder. |
| "That is the app's own folder, and an update could clear it." | A folder outside the one the app is installed in. |
| "The app cannot save files in that folder." | A folder you can save files in. |

### "The key could not be read from this PC's credential store."

Restart the app. On Linux, check first that GNOME Keyring or KWallet is running. Until the app can read the key, new entries are saved as plain text, and entries that were already encrypted are not shown. They are not deleted.

## Groups

### "That code did not work. Check it, or ask for a new invite link."

Check the code: it is 8 characters. Codes last 72 hours, so if it is older, ask a member for a new one.

### "Asked to join ... Somebody in it has to let you in."

Wait for the owner to approve you, or any member if the owner allows that. A code sends a request; it does not let you straight in. See [Creating and joining](/docs/groups/#creating-and-joining).

### "No account uses that email yet. Ask them to sign up first."

Ask them to sign up, or send them the invite link. An email invite only works for someone who already has an account.

### "Only the owner can invite people to this group."

Ask the owner to invite them, or share the invite code or link.

### "Could not leave the group."

Check your internet connection and try again. If you own the group, you cannot leave it; use **Delete** next to **Delete this group** instead.

### "Waiting for this group's key"

Wait. The key arrives on its own once a member who has it opens the app. You do not need to join again.

### "The key sent for ... does not match the one its owner published, so it was not used."

Ask the group's owner to check the group. The app refused the key, and the group's items stay unreadable until a correct one arrives.

### "The security code of ... changed"

[Compare the new code](/docs/groups/#check-who-you-are-sharing-with) with that person. They reset their account, or someone is posing as them. Until you confirm the code, they get no new keys from you.

## Updates

### "Could not check for updates." or "The download failed."

Check your internet connection and click **Try again**. If it keeps failing, download the latest version from the [releases page](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/releases/latest) and install it over the current one.

### "The update could not be installed."

Click **Try again**, or install the latest version from the [releases page](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/releases/latest) over the current one.

### Updates never install on their own

Turn on all three of these in Settings: **Check automatically** and **Install automatically** under **Updates**, and **Splash screen** under **General**. The app installs updates while the splash screen shows, so without it nothing is installed. A version you skipped is not installed either. Linux has no splash screen, so install from the update banner there. See [Updates](/docs/updates/).

### My theme, layouts, filters or labels reset after updating (Windows)

Update to the latest version, then set again what is still reset. Updating from version 0.3.7 or older to any version from 0.3.8 to 0.4.2 caused this. If you are signed in, your labels and their colors come back from your account, unless the reset already reached it.

## Where to go next

- Attaching a log to a report? Click **Open** next to **Log folder** in Settings, **Privacy and data**. The file is `app.log`, and it holds no clipboard contents.
- What each setting does is in [Settings](/docs/settings/).
- Short answers to common questions are in the [FAQ](/docs/faq/).
