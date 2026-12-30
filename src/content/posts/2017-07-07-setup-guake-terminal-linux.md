---
title: How to install guake dropdown terminal in ubuntu
categories: linux
directory: linux
excerpt: How to install guake dropdown terminal in ubuntu
tags: guake setup, dropdown terminal in ubuntu
comments: true
share: true
date: "2017-07-07T23:24:12+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2017-07-07-setup-guake-terminal-linux.png"
thumb: "/images/blog/generated/thumbs/2017-07-07-setup-guake-terminal-linux.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** Guake is now in Ubuntu's own repositories, so the old `webupd8team` PPA is not needed. Autostart is a setting.

Guake is a drop-down terminal for the GNOME desktop. It is invoked with a single key, `F12`, and hidden by pressing the same key again.

## Install

```bash
sudo apt install guake
```

Ubuntu 26.04 has Guake 3.10.1, the latest release on 30 December 2026. Ubuntu 24.04 has 3.10.

## Start at login

Start Guake, open its preferences and tick **Start Guake at login**. No symlink in `/etc/xdg/autostart/` is needed.

## If F12 does nothing

On Wayland, Guake may not be able to grab the key while some windows are focused. Add a custom keyboard shortcut in your system settings that runs:

```bash
guake-toggle
```

See the [Guake FAQ](https://guake.readthedocs.io/en/latest/user/faq.html).

## Let your coding agent do it

```text
Set up Guake as my drop-down terminal.

First, change nothing. Tell me my Ubuntu version, desktop environment, whether the session is Wayland or X11, whether guake is installed and from where, any PPA added for it, and what F12 is already bound to.

Read https://guake.readthedocs.io/en/latest/user/installing.html and the FAQ. Do not rely on memory.

Show me a plan and wait for my yes. Use the Ubuntu package and add no PPA. Do not remove or replace an existing keyboard shortcut without asking. Turn on start at login through Guake's own setting.

At the end, show me the installed version and ask me to press F12 to confirm.
```

## What this post said in 2017

It added `ppa:webupd8team/unstable`, installed `guake`, and linked `guake.desktop` into `/etc/xdg/autostart/` so that nobody had to search for the app and click it each time the development machine started. If you added that PPA, remove it before upgrading Ubuntu:

```bash
sudo add-apt-repository --remove ppa:webupd8team/unstable
```
