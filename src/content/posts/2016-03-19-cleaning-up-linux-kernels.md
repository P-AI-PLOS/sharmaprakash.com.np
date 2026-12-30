---
title: cleaning up kernels from your ubuntu
categories: linux 
directory: linux
excerpt: "Remove old Ubuntu kernels without removing the one you are running."
tags:
comments: true
share: true
date: "2016-03-19T08:26:29+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-03-19-cleaning-up-linux-kernels.png"
thumb: "/images/blog/generated/thumbs/2016-03-19-cleaning-up-linux-kernels.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** The 2016 version purged a kernel package by name, and the output shows that this also removed the package that brings new kernels. The safe steps are below.

To free space from old kernels, let `apt` choose. It protects the kernel you are running and the newest ones:

```bash
uname -r                              # the kernel you are running now
dpkg --list 'linux-image*' | grep '^ii'
apt-get -s autoremove --purge         # -s only shows what would happen
```

Read the list. It can include other packages that are no longer needed. The kernel shown by `uname -r` must not be in it. Then:

```bash
sudo apt-get autoremove --purge
```

The rule `apt` follows is in [its source code](https://salsa.debian.org/apt-team/apt/-/blob/main/apt-pkg/algorithms.cc): keep the booted kernel, then the newest others, at least two versions in all.

## A new kernel is crashing the machine

1. Reboot and pick the older kernel under **Advanced options** in the GRUB menu.
2. Run `uname -r`. Carry on only if it shows the older version.
3. Preview the removal of the bad one, with its exact version:

```bash
apt-get -s purge linux-image-<bad-version>-generic
```

**Never purge the version that `uname -r` shows**, and keep at least one other kernel installed.

If the preview also removes `linux-generic` or `linux-image-generic`, you will get no more kernel updates, including security fixes. Install it again once a fixed kernel is out:

```bash
sudo apt install linux-generic
```

Your system may use a different meta package, such as `linux-generic-hwe-24.04`. Note the name shown in the preview.

## Let your coding agent do it

```text
Clean up old kernels on this Ubuntu machine.

First, change nothing. Show me:
- uname -r
- the installed linux-image, linux-modules and linux-headers packages
- which linux meta packages are installed
- free space on / and /boot (df -h / /boot)
- the output of apt-get -s autoremove --purge

Read https://manpages.ubuntu.com/manpages/noble/man8/apt-get.8.html. Do not rely on memory.

Then show me a plan and wait for my yes.
Rules:
- never remove the running kernel, the one uname -r shows
- keep at least one other working kernel
- do not delete files in /boot by hand, and do not use dpkg with force options
- if anything would remove a linux-generic, linux-image-generic or HWE meta package, stop and tell me
- do not reboot without asking

After my yes, do it, then show me uname -r, the installed kernel packages and df -h /boot again.
```

## What this post said in 2016

The laptop, on Ubuntu 14.04, crashed more than ten times on 15 March after an update to kernel 3.13.0-83. Booting the older kernel from the GRUB menu worked. The fix was:

```sh
sudo apt-get purge linux-image-3.13.0-83-generic
sudo reboot
```

The diagnosis was sound. The warning in the old post still stands: do not remove all your kernels. What it did not mention is that `apt` listed `linux-generic` and `linux-image-generic` under packages to be removed, so new kernels stopped arriving.
