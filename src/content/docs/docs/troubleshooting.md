---
title: Troubleshooting
description: What a message or problem means, and what to do about it.
---

Find the message you saw, or the problem you have, and follow the fix. Messages are quoted as the app shows them. If yours is not here, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) with the exact text.

## Starting the app

The app draws its windows with the Microsoft Edge WebView2 Runtime. Most PCs have it; some Windows 10 PCs do not. Setup checks for it after copying the files, and the app checks again each time it starts, so the two messages below can appear at either point. Both show Microsoft's download page as a link you can click: [developer.microsoft.com/en-us/microsoft-edge/webview2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/).

**"Orange Copy Paste needs the Microsoft Edge WebView2 Runtime" (Windows)** Click **Yes**. The app downloads Microsoft's installer, checks that Microsoft signed it, and runs it, and a Microsoft window shows the progress. This needs an internet connection. To install it yourself instead, click the link in the message.

**"Orange Copy Paste cannot open without the Microsoft Edge WebView2 Runtime" (Windows)** You clicked **No**, or the install did not work, for example because the PC is offline; the message says which step failed. Setup still finishes. Click the link in the message, or **Yes** to open it, then download and run the **Evergreen Bootstrapper** and open Orange Copy Paste again.

**"Orange Copy Paste could not start" (Windows)** Something the app needs failed before its window opened, and the error is under that line. If it mentions the webview runtime or WebView2, install the runtime from the link in the message, then open the app again. For any other error, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) and attach the log file the message names, `%APPDATA%\io.github.notrover.orange-copy-paste\logs\app.log`.

## Copying and pasting

**Pressing <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> does nothing.** Check that the app is running: its icon should be in the system tray. On a Mac the default is <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> and the icon is in the menu bar. Then open Settings and look under **Popups**: if **Quick paste popup** is off, turn it on, and if **Quick paste shortcut** shows other keys, press those. On Linux with Wayland, the built-in shortcuts do not work; follow [How to set up hotkeys on Wayland](/docs/linux/#how-to-set-up-hotkeys-on-wayland).

**The copy shortcut saves to history, but no popup appears.** Either **Copy popup** is off in Settings, under **Popups**, so turn it on, or what you selected is already the newest entry in your history. Copying it again changes nothing, so there is nothing to show.

**My custom shortcut is back to the default after a restart.** Another app took your combination before Orange Copy Paste started, so the app used the default for this run. It tries your combination again at the next start. Close the other app or change its shortcut, then restart Orange Copy Paste, or pick another combination under **Popups** in Settings.

**The paste popup opens, but nothing is pasted (Mac).** The app needs the Accessibility permission to press Cmd+V for you. Turn it on under **System Settings**, then **Privacy & Security**, then **Accessibility**. See [First launch](/docs/macos/#first-launch).

**"Orange Copy Paste is damaged and can't be opened" (Mac).** The downloaded build is not signed with an Apple certificate. Clear the quarantine flag once; the command is in [First launch](/docs/macos/#first-launch).

**I pointed the app at my own server and want the default back.** Sign out, then in Settings under **Developer** press **Reset to default**. Turning the **Developer options** switch off does not do it; it only hides the label. The full list, including the update feed, is [How to undo a developer setting](/docs/settings/#how-to-undo-a-developer-setting).

**The paste popup opens, but nothing is pasted (Linux).** The app types the paste with a helper tool, and it is missing. Install `xdotool` on X11, `wtype` on Sway, Hyprland or River, or `ydotool` with `ydotoold` running on GNOME or KDE Wayland. See [Runtime packages](/docs/linux/#runtime-packages).

**Popups open in the middle of the screen instead of at the cursor (Linux).** Native Wayland does not tell apps where the cursor is, so the app centers them. This is expected. See [What Linux leaves out](/docs/linux/#what-linux-leaves-out).

**`Too large for history`: "Not added to history."** What you copied is over 4 MB. It is still on your system clipboard, so pasting works; it just is not kept in history.

**"You can pin up to 10 items. Unpin one first."** Unpin one, or use **Saved** instead, which has no limit. See [Concepts](/docs/concepts/#your-clipboard).

## Changing shortcuts

These messages appear under **Popups** in Settings when the app refuses a new copy or quick paste shortcut. Your old shortcut stays in each case. The keys in the message are the ones you pressed; the examples below use made-up ones. The full rules are in [Popup shortcut rules](/docs/shortcuts/#popup-shortcut-rules).

**"Ctrl+Alt+V is taken by another app. Pick another."** Another app on this computer already uses that combination. Pick a different one, or change the shortcut in the other app and try again.

**"A shortcut needs Ctrl, Alt or Win."** On a Mac: **"A shortcut needs Cmd, Ctrl or Option."** You pressed a key with only <kbd>Shift</kbd>, or with no modifier, which would fire while you type. Hold one of the named keys as well, for example <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd>.

**"Ctrl+X is your system's copy, cut or paste key."** <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>X</kbd> and <kbd>Ctrl</kbd>+<kbd>V</kbd> (<kbd>Cmd</kbd> on a Mac) stay with your system, and the copy shortcut presses <kbd>Ctrl</kbd>+<kbd>C</kbd> itself to grab the selection. Add another modifier, for example <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>X</kbd>.

**"Ctrl+Shift+V is already the quick paste shortcut."** Or **"... is already the copy shortcut."** The two popups cannot share a combination. Pick another one, or change the other popup's shortcut first.

**"That key can't be used in a shortcut."** The key you pressed cannot be part of a global shortcut. Use a letter, a digit or a function key instead.

## Missing history

**"Could not load your clipboard history. Nothing was deleted. Restart the app to try again."** The app could not read your history when it started, even after trying again. Your entries are still on this PC. Restart the app. The history also shows, and the message goes away, as soon as a later load works, for example when you switch back to the app window. If the message comes back after every restart, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) with the exact text.

**My clipboard history is empty on a new PC, or after a restart.** Older versions cleared unsaved history when the app restarted, and a PC that signed out and back in could stop downloading items it had synced before. Update to the latest version (**Check now** under **Updates** in Settings). Then:

1. If you use cloud sync, start the app signed in. What your account holds comes back on its own, including your groups' items. In **Manual** mode, press **Refresh** on the **Account & Sync** screen.
2. If anything is still missing, click **Restore** on the **Restore from cloud** line of the **Account & Sync** screen. See [How to restore your history from the cloud](/docs/cloud-sync/#how-to-restore-your-history-from-the-cloud).
3. Check that **Keep history across restarts** is on in [Settings](/docs/settings/#history).

Entries that never reached the cloud and were cleared by an older version cannot be brought back.

**"Nothing to restore." but entries are still missing.** This PC already has everything your account holds. The missing entries never reached the cloud, for example because you were signed out when you copied them or they were over a [sync limit](/docs/cloud-sync/#files-images-and-folders).

**"Could not restore from the cloud. Check your connection and try again."** or **"Cannot reach the server. Check your connection and try again."** The app could not reach the server, or lost it partway. Check your internet connection and click **Restore** again. Anything already restored stays.

**"Sign in on the Account screen first."** or **"Your session expired. Sign in again on the Account screen."** after clicking **Restore**. This PC is not signed in, or its sign-in has expired. Sign in on the **Account & Sync** screen, then click **Restore** again.

**Old or deleted entries came back after updating.** The first start after updating can bring back entries an older version dropped, and items whose removal never reached the server. Delete the ones you do not want. Deleting a synced item removes it from your other devices too.

## Signing in

**"That email and password do not match an account."** Check the email and password. If you forgot the password, see [How to reset a forgotten password](/docs/cloud-sync/#how-to-reset-a-forgotten-password). If you are sure it is right and have not signed in for a long time, reset it as well: accounts from old versions of the app need that once.

**"Confirm your email first. The link is in your inbox."** Open the confirmation email from sign-up, click the link, then sign in on the **Sign in** tab.

**"An account already uses that email. Sign in instead."** Switch to the **Sign in** tab.

**"Incorrect password. It does not match the one this account was encrypted with."** The password was changed on another computer. Use the newest password.

**"Your session expired. Sign in again."** Sign in again on the **Account & Sync** screen. If you see this after opening a password reset link, the link has expired: ask for a new one with **Forgot?**.

**"Too many attempts just now. Wait a minute and try again."** Wait a minute, then try again.

**"Cannot reach the sign-in service."** or **"The sign-in service is having trouble."** Check your internet connection. If it works, wait a few minutes and try again.

**Google sign-in: "Could not start Google sign-in because another app is using the ports it needs."** Google sign-in needs one of the ports 53170 to 53172 on your computer, and other apps are using all three. Close the app using them, or restart your computer, then click **Continue with Google** again.

**Google sign-in: "Google sign-in timed out. Try again."** Nothing came back from the browser within 5 minutes. Click **Continue with Google** again and finish in the browser tab it opens.

**The app says "Reconnecting to your account".** You are still signed in, and the app is waiting for the server. It picks up on its own. To sign in again now instead, click **Sign in with a password instead**.

**The sign-in form came back with no message.** This computer was removed from your account on another device. Sign in again.

**Sign-in or password reset fails with a keyring or keychain error (Linux).** The app stores its keys in GNOME Keyring or KWallet, and neither is running. Install and start one, then try again.

## Password and recovery code

**"This reset link was already used, or it was sent to a different install of the app."** A reset link only works once, and only in the app that asked for it. Click **Forgot?** and **Send reset link** again in this app, then use the new email.

**"This device has never held your encryption key ..."** This computer has not been signed in to your account before, so a new password alone cannot decrypt your synced data. Enter your **Recovery code** and click **Use the recovery code**, or reset from a computer you have signed in on before. The last resort is **Start over with a new key**, which loses everything synced so far.

**"That recovery code does not match this account."** Check the code. Dashes, groups and upper or lower case do not matter.

**"This account has no recovery code."** Reset from a computer you have signed in on before, or use **Start over with a new key**.

**"The current password is wrong."** Retype your current password. It is needed to change your password or make a new recovery code.

## Sync and storage

**"Not synced: ..."** The item stayed on this computer. The **Account & Sync** screen lists every item that was not synced, with the reason and a **Try again** button. The reasons:

| Reason | What to do |
|---|---|
| "Over the size limit for synced images and files." | Nothing. Items over 5 MB stay on this computer. |
| "Too big to sync." | Nothing. Very long text stays on this computer. |
| "Cloud storage is full." | Remove synced images or files to free space, then **Try again**. |
| "Your account is full." | Remove some synced items to make room, then **Try again**. |
| "The file could not be read." | It may have been moved or deleted. Copy it again. |
| "The server could not find the uploaded file." | Click **Try again**. |
| "You are no longer in a group this item is shared in." | Stop sharing the item there, then **Try again**. |
| "Only the member who wrote this can change it in the group." | Nothing. Only the author can edit an item in a group. |
| "Update the app to sync this item." | [Update the app](/docs/updates/), then **Try again**. |
| "The server refused this item." | Click **Try again**. If it comes back, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues). |
| "The server refused to delete this item." | It is still in the cloud. Click **Try again**. |

**A note named "(conflicting copy)" appeared.** You changed the same note on two devices before they synced. The copy holds the text from this computer. Copy over what you want to keep, then delete it. See [Offline and conflicts](/docs/cloud-sync/#offline-and-conflicts).

**"This account is suspended, so nothing syncs. Your items are still on this device."** Whoever runs the sync server has paused your account. Your history and notes keep working on this computer. For the server the app comes with, [open an issue](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/issues) to ask why, and leave your email address out of it. For any other server, ask whoever runs it.

**"Storage is 90% full"** (or more). Images and files stop syncing when storage is full. Delete synced images you no longer need, or use **Remove from cloud** to keep them on this computer only. See [Files, images and folders](/docs/cloud-sync/#files-images-and-folders).

**"items are waiting to sync"** This computer is set to **Manual**, so new items only upload when you choose. Upload them with **Upload to cloud**, or switch to another mode under **Automatic syncing**. See [Sync modes](/docs/cloud-sync/#sync-modes).

**My settings changed on every device after I signed in on a new PC.** Older versions sent the new PC's settings over your account's, so its defaults reached your other devices. Update the app on every device. Settings now stay on each device, except your labels and group send rules, so set the theme, layout and anything else again on each device where it changed. See [Which settings sync](/docs/settings/#which-settings-sync).

**The sync status shows "Offline".** The app cannot reach the server. Changes wait on this computer and upload when you are back online.

## Saving on this computer

**"Saving is paused."** or **"Saving has stopped responding."** The app could not save your history. Click **Restart app**.

**"Your disk is refusing to save."** The app cannot write to its data folder. Free up disk space, and check that antivirus software is not blocking the folder.

## Groups

**"That code did not work. Check it, or ask for a new invite link."** The code is wrong or has expired. Check the code: it is 8 characters. Invite codes last 72 hours, so if it is older, ask a member for a new one.

**"Asked to join ... Somebody in it has to let you in."** This is expected: a code sends a request, and the owner has to approve it, or any member if the owner allows it. See [Creating and joining](/docs/groups/#creating-and-joining).

**"No account uses that email yet. Ask them to sign up first."** An email invite only works for someone who already has an account. Ask them to sign up, or send them the invite link.

**"Only the owner can invite people to this group."** Ask the owner to invite them, or share the invite code or link.

**"Could not leave the group."** If you own the group, you cannot leave it. Use **Delete group** instead.

**"Waiting for this group's key"** You are in the group, but no member has sent you its key yet. It arrives on its own once any member with the key opens the app. You do not need to rejoin.

**"The key sent for ... does not match the one its owner published, so it was not used."** The app refused a key that did not match the owner's published fingerprint. Ask the group owner to check the group; the feed stays unreadable until a correct key arrives.

**"The security code of ... changed"** The person reset their account, or someone is posing as them. [Compare the new code](/docs/groups/#check-who-you-are-sharing-with). Until you confirm it, they get no new keys from you.

## Updates

**An update error with a "Try again" button.** Check your internet connection and click **Try again**. If it keeps failing, download the latest version from the [releases page](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/releases/latest) and install it over the current one.

**Updates never install on their own.** Automatic installs happen on the splash screen, so **Show splash screen on startup** has to be on, and a version you skipped is never installed automatically. Linux has no splash screen, so it never installs on its own; install from the update banner. See [Updates](/docs/updates/).

**My theme, layouts, filters or labels reset after updating (Windows).** Updating from version 0.3.7 or older to any version from 0.3.8 to 0.4.2 reset them. Update to the latest version. If you are signed in, it brings back your labels and their colors from your account when it starts, unless the reset already reached your account. Set anything that is still reset again on each PC: the theme, layouts and filters do not sync. See [Which settings sync](/docs/settings/#which-settings-sync).
