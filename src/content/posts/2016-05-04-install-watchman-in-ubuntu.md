---
title: "Install Watchman on Ubuntu"
categories: linux 
directory: linux
excerpt: "Install a current Watchman on Ubuntu or macOS."
tags:
comments: true
share: true
date: "2016-03-19T08:26:29+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-05-04-install-watchman-in-ubuntu.png"
thumb: "/images/blog/generated/thumbs/2016-05-04-install-watchman-in-ubuntu.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** The 2016 version built Watchman 4.5.0 from source. There are now ready-made packages.

On Ubuntu 24.04 or newer, install the `.deb` from Watchman's [latest release](https://github.com/facebook/watchman/releases/latest). Do not use `apt install watchman` on its own: Ubuntu 24.04 and 26.04 ship version 4.9.0, and the [Watchman install guide](https://meta.github.io/watchman/docs/install) warns that it is old and missing security fixes.

## Ubuntu

Download the file that ends in `_amd64.deb`, or `_arm64.deb` for 64-bit ARM. Then:

```bash
sudo apt install ./watchman_*_amd64.deb
watchman version
```

On 30 December 2026 the latest release is `v2026.12.28.00`. The packages have no automatic updates, so download a newer one when you need it.

## macOS

```bash
brew install watchman
watchman version
```

The Homebrew package is maintained by the community and can be a little behind the releases.

## Too many files to watch

On Linux, Watchman uses `inotify`, which has limits on how many folders can be watched. If Watchman reports that a limit is reached, see [inotify limits](https://meta.github.io/watchman/docs/install#linux-inotify-limits) in the guide.

## Let your coding agent do it

```text
Install or update Watchman on this machine.

First, change nothing. Tell me the OS, version and architecture, every watchman on my PATH with its version, what installed it, and what in this project needs it.

Read https://meta.github.io/watchman/docs/install and the latest release at https://github.com/facebook/watchman/releases/latest. Do not rely on memory.

Show me a plan and wait for my yes. On Ubuntu use the .deb from the release, not the Ubuntu archive package. Do not keep two copies of watchman, do not remove existing watches without asking, and do not change inotify limits unless you can show me an error that needs it. Say which steps need sudo.

At the end, show me which -a watchman and watchman version.
```

## What this post said in 2016

It installed `automake`, `autoconf`, `python-dev` and `build-essential`, cloned the repository, checked out `v4.5.0` and ran `./autogen.sh`, `./configure`, `make` and `sudo make install`. If you did that, remove the old copy in `/usr/local` before installing a package, or the old one may still be the first on your `PATH`.
