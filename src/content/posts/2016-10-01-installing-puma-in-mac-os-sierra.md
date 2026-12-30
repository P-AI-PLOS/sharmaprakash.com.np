---
title: "Installing Puma on macOS"
categories:
directory:
excerpt: "Install the Puma gem on macOS, and fix the openssl/bio.h error"
tags:
comments: true
share: true
date: "2016-10-01T07:51:29+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-10-01-installing-puma-in-mac-os-sierra.png"
thumb: "/images/blog/generated/thumbs/2016-10-01-installing-puma-in-mac-os-sierra.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The error below was from Puma 2.4.0 on macOS Sierra. Current Puma on a current Mac installs without extra flags.

Install the newest Puma:

```bash
gem install puma      # or: bundle add puma
```

A new Rails app already has it in the `Gemfile`.

If the build cannot find OpenSSL (`'openssl/bio.h' file not found`), point it at Homebrew's copy:

```bash
brew install openssl@3
gem install puma -- --with-openssl-dir="$(brew --prefix openssl@3)"
```

Ask `brew --prefix` rather than typing the path. It is `/opt/homebrew` on Apple Silicon and `/usr/local` on Intel.

Both forms were run on 30 December 2026 on an Apple Silicon Mac that already had `openssl@3`, with Ruby 4.1.0. Both installed Puma 8.2.1 with SSL support.

## Let your coding agent do it

```text
Puma will not build on this Mac. Fix it.

First, change nothing. Show me the full error and the gem_make.out and mkmf.log it points to, ruby -v and its manager, the Puma version asked for in Gemfile.lock, xcode-select -p, and brew --prefix openssl@3.

Read https://github.com/puma/puma. Do not rely on memory.

Tell me the cause, show me the plan and wait for my yes. If Gemfile.lock pins an old Puma that cannot build on this Ruby, say so and let me choose. Do not use sudo, do not upgrade Puma or other gems on your own, and do not unlink or remove Homebrew formulae.

After my yes, show me ruby -e 'require "puma/minissl"; puts Puma::HAS_SSL'.
```

## What this post said in 2016

The build failed with `'openssl/bio.h' file not found`, and passing the include path fixed it:

```sh
gem install puma -v 2.4.0 -- --with-cppflags=-I/usr/local/opt/openssl/include
```

References: [the Stack Overflow question](https://stackoverflow.com/questions/30143180/puma-gem-failed-to-build-gem-native-extension) and [puma issue 718](https://github.com/puma/puma/issues/718).
