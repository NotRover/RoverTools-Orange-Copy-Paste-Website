---
title: Linux notes
description: What to install, what works where, and the Wayland setup step.
---

What to install for Linux, the one setup step Wayland needs, and what does not work on Linux yet. The Linux app is in beta and ships as a `.deb` package. **X11 has the best support.** Wayland works once you set up the hotkeys.

## Runtime packages

Download `RoverTools_<version>_amd64.deb` from the [releases page](https://github.com/NotRover/RoverTools-Orange-Copy-Paste-App/releases/latest) and install it with apt, so it pulls in what it requires:

```bash
sudo apt install ./RoverTools_*_amd64.deb
```

The `.deb` requires `xdotool` or `wtype`, and recommends `ydotool` and `pkexec`. Install the others yourself if your desktop does not already have them:

| Package | Used for |
|---|---|
| `xdotool` | Pressing the copy and paste keys for you on X11. |
| `wtype` | The same on Sway, Hyprland and River. |
| `ydotool` with `ydotoold` | The same on GNOME and KDE with Wayland. Needs access to `/dev/uinput`. |
| `pkexec` | Asking for your password when an update installs. |
| `xdg-utils` | The **Open** buttons next to **Data folder** and **Log folder** in Settings. |
| GNOME Keyring or KWallet | Keeping your keys. You cannot sign in to sync without one. |
| `wl-clipboard` (Wayland) or `xclip` (X11) | Seeing that a password manager marked a copy as private. |
| A tray host | The tray icon. |

On GNOME or KDE with Wayland, `ydotool` only works while its service runs:

```bash
sudo apt install -y ydotool
sudo systemctl enable --now ydotool
```

**No tray on your desktop?** A new install starts in the tray, and closing the window keeps the app running there. Without a tray icon, open the app again from your app menu to get the window back. To change this, turn off **Start minimized** and **Close to system tray** in Settings, **General**.

**Moving from the AppImage?** It no longer gets updates. Install the `.deb` once as above and delete the AppImage. Your history, notes and settings stay, because both use the same data folder.

## How to set up hotkeys on Wayland

Wayland does not pass the built-in hotkeys to the app. Instead, bind two keys in your desktop that run the app with a `--trigger` flag. The running app then opens the same popup the hotkey would.

1. Check the app's command, which is `notrover-smart-clipboard-app-rust`:

   ```bash
   command -v notrover-smart-clipboard-app-rust
   ```

   It should print a path. If it does not, use the command on the `Exec=` line of the app's `.desktop` file.
2. Bind one key to `notrover-smart-clipboard-app-rust --trigger paste`, which opens the quick-paste popup, and one to `notrover-smart-clipboard-app-rust --trigger copy`, which saves the selection. Use any keys you like.
   - **Sway:** in your config, `bindsym Ctrl+Shift+v exec notrover-smart-clipboard-app-rust --trigger paste`, and the same with `c` and `copy`.
   - **Hyprland:** `bind = CTRL SHIFT, V, exec, notrover-smart-clipboard-app-rust --trigger paste`, and the same with `C` and `copy`.
   - **GNOME:** Settings, then Keyboard, then **View and Customize Shortcuts**, then **Custom Shortcuts**. Add one shortcut per command.
   - **KDE Plasma:** System Settings, then Shortcuts, then **Add New**, then **Command or Script**. Add one per command.
3. Press your paste key with the app running. The quick-paste popup should open.

**Copy shortcut** and **Quick paste shortcut** in Settings, **Popups**, do not change these bindings. To use other keys, change the binding in your desktop. The two popup switches there still apply:

- With **Quick paste popup** off, `--trigger paste` does nothing.
- With **Copy popup** off, `--trigger copy` still saves the selection to history, without the popup.

On X11, the shortcuts in Settings work as they do on Windows.

## What Linux leaves out

The Linux app has no splash screen and no small popup in the corner when you copy or paste, because not every Linux desktop lets an app place such a window. Settings leaves out **Splash screen**, **In-app popup** and **Install automatically**, which needs the splash screen. What happens instead:

- **Updates** are still checked and offered in a banner in the app. Installing one asks for your password, because it replaces the installed package, then the app opens again.
- **A clip too large for history**, and the few seconds the app waits for sync when you quit, show as normal desktop notifications.

On Wayland, popups open in the center of the active monitor, because Wayland does not tell apps where the cursor is.

## Known gaps on Linux

- On Wayland the app reads the clipboard on a timer, so a copy that is replaced within about a fifth of a second may be missed.
- Rich formatting is kept only when the app you copy from puts `text/html` on the clipboard next to the text. Most browsers and office apps do; some terminals and editors do not.

If a shortcut or a paste does not work, see [Troubleshooting](/docs/troubleshooting/#copying-and-pasting).
