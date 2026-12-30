---
title: "Install Powerline fonts on Ubuntu"
categories: linux
directory: linux
excerpt: "Install the Powerline fonts on Ubuntu with one package."
tags:
comments: true
share: true
date: "2017-05-23T23:24:12+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2017-05-23-install-powerline-fonts-in-ubuntu-17.04.png"
thumb: "/images/blog/generated/thumbs/2017-05-23-install-powerline-fonts-in-ubuntu-17.04.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** Ubuntu now packages the Powerline fonts, so there is no need to download and move files by hand.

```bash
sudo apt install fonts-powerline
```

The package is in Ubuntu 24.04 and 26.04. Close and reopen your terminal. If the arrow symbols in your prompt still show as boxes, choose a patched font in the terminal's settings.

## A patched font instead

If your terminal does not fall back to the symbol font, use a font that already contains the symbols. The [Powerline fonts repository](https://github.com/powerline/fonts) has a script that installs them for your user only:

```bash
git clone https://github.com/powerline/fonts.git --depth=1
cd fonts
./install.sh
```

Many prompt themes now ask for a [Nerd Font](https://www.nerdfonts.com/font-downloads), which includes the Powerline symbols and many more icons. Download one, unzip it into `~/.local/share/fonts/`, run `fc-cache -f`, and select it in your terminal.

Over SSH, the font must be on the computer in front of you, not on the server.

## Let your coding agent do it

```text
The symbols in my shell prompt show as boxes. Fix the fonts.

First, change nothing. Tell me my Ubuntu version, terminal program, shell and prompt theme, whether I am connected over SSH, which font the terminal is set to, and what fc-list | grep -iE 'powerline|nerd' finds.

Read the font instructions of my prompt theme. Do not rely on memory.

Show me a plan and wait for my yes. Prefer the fonts-powerline package or fonts in ~/.local/share/fonts. Do not copy files into /usr/share/fonts or /etc/fonts by hand. Do not change my shell theme or dotfiles without showing me the change.

At the end, print the symbols with printf '\ue0b0 \ue0b1 \ue0a0\n' and ask me whether they look right.
```

## What this post said in 2017

It was written after a fresh install of Ubuntu 17.04, with [prezto](https://github.com/sorin-ionescu/prezto) and its powerline theme, when following the [font instructions](https://powerline.readthedocs.io/en/latest/installation/linux.html#fonts-installation) did not work. The fix was to download `PowerlineSymbols.otf` and `10-powerline-symbols.conf`, move them to `/usr/share/fonts/` and `/etc/fonts/conf.d/`, and run `fc-cache`. That needs `sudo`, and `apt` does not know about those files.

Every time there is a new version of Ubuntu and a fresh install, it is still awesome. Setting the machine up again is still cumbersome.
