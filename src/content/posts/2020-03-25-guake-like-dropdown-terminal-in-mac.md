---
title: Guake like dropdown terminal in mac os with iterm2
categories:
  - technical
minute: 3
directory:
excerpt: "A Guake-like drop-down terminal on macOS with iTerm2 or Ghostty."
tags:
comments: true
share: true
date: "2016-08-19T07:51:29+05:45"
toc: true
header:
  og_image: /assets/images/posts/guake-like-terminal-mac/header.jpg
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality', 'technical']
cover: "/images/blog/generated/covers/2020-03-25-guake-like-dropdown-terminal-in-mac.png"
thumb: "/images/blog/generated/thumbs/2020-03-25-guake-like-dropdown-terminal-in-mac.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026** for iTerm2 3.7 and the current macOS settings. The 2020 version was written for iTerm2 3.3.9.

Switching to new operating system comes with lots of nostalgic and uneasy feelings. The drop-down terminal is one of the things developers switching from Linux to macOS miss the most. `guake` does not work on a Mac, but iTerm2 can do the job: go to **Settings > Keys** and click **Create a Dedicated Hotkey Window**.

## Install

Download iTerm2 from [iterm2.com](https://iterm2.com/downloads.html), unzip it and move it to Applications. Version 3.7.11 needs macOS 13 or newer.

## Make the drop-down window

1. Open **iTerm2 > Settings > Keys** and click **Create a Dedicated Hotkey Window**. It makes a profile called Hotkey Window.
2. Choose the key. Mine was `Ctrl` + `~`.
3. Tick **Floating window** if you want it to appear over full screen apps.
4. In **Settings > Profiles**, pick the new profile, open the **Window** tab and set **Space** to **All Spaces**. Floating over full screen apps needs this.

To change the key later, use **Settings > Profiles > Keys > Configure Hotkey Window**. See [hotkeys in the iTerm2 documentation](https://iterm2.com/documentation-hotkey.html).

![Configure Hotkey Screenshot](/images/blog/hotkey-window.png)

![Assign Hotkey Screenshot](/images/blog/assign-hotkey.png)

The screenshots are from the 2020 version, so the windows look a little different now.

## Start at login

Open **System Settings > General > Login Items & Extensions** and add iTerm. See [Apple's guide](https://support.apple.com/guide/mac-help/open-items-automatically-when-you-log-in-mh15189/mac).

## Hide it from the Dock (optional)

In **Settings > Appearance > General**, turn on **Exclude from Dock and ⌘-Tab Application Switcher**. A menu bar icon takes you back to the settings.

## Using Ghostty instead

[Ghostty](https://ghostty.org/docs/config/keybind/reference) has a built-in quick terminal. This line in its config opens it from anywhere with `Cmd` + backtick:

```text
keybind = global:cmd+backquote=toggle_quick_terminal
```

## Let your coding agent do it

```text
Give me a drop-down terminal on this Mac.

First, change nothing. Tell me the macOS version, which terminal apps are installed and their versions, my login items if you can read them, and whether the shortcut I want is already taken. Ask me which shortcut and which terminal if it is not clear.

Read https://iterm2.com/documentation-hotkey.html for iTerm2, or https://ghostty.org/docs/config/keybind/reference for Ghostty. Do not rely on memory.

Show me a plan and wait for my yes. Use a terminal I already have. Back up its settings before editing them. Do not grant Accessibility or other privacy permissions for me: tell me where to click. Do not replace an existing shortcut without asking.

At the end, ask me to press the shortcut from a full screen app and confirm that it appears.
```

## What this post said in 2020

It used the same idea with older menu names: the hotkey window was under Profiles > Keys, login items were under System Preferences > Users and Groups, and hiding from the Dock was on the Advanced page.

![Guake in login items Screenshot](/images/blog/iterm-login-items.png)

Did this work for you? Please leave your comments below.
