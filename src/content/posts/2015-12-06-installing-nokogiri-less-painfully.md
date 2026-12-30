---
title: Installing Nokogiri Gem Less Painfully
categories:
directory:
excerpt: "Nokogiri now installs precompiled on most systems. What to do when it still compiles"
tags:
  - ruby
comments: true
share: true
date: "2015-12-06T22:24:07+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-12-06-installing-nokogiri-less-painfully.png"
thumb: "/images/blog/generated/thumbs/2015-12-06-installing-nokogiri-less-painfully.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** Nokogiri now ships precompiled for common systems, so most of the 2015 pain is gone.

Run `bundle add nokogiri`, or `gem install nokogiri`. On a supported system you get a ready-built gem, and you need no compiler and no `libxml2` packages.

```bash
gem install nokogiri
```

On an Apple Silicon Mac on 30 December 2026, with Ruby 4.1.0, this ended with `Successfully installed nokogiri-1.20.0-arm64-darwin`. The [installation page](https://nokogiri.org/tutorials/installing_nokogiri.html) lists the supported systems: Linux (glibc and musl), macOS, Windows and JRuby.

## If it still compiles

- **You develop on a Mac and deploy to Linux.** Tell Bundler about the server's platform, then commit `Gemfile.lock`:

  ```bash
  bundle lock --add-platform x86_64-linux
  ```

- **Your platform has no precompiled gem.** Install the compiler tools. On Ubuntu or Debian the page also asks for these:

  ```bash
  sudo apt-get install zlib1g-dev liblzma-dev patch
  gem install nokogiri --platform=ruby
  ```

- **`invalid option: --no-rdoc`.** The old flags are gone. Use `--no-document`.

## Let your coding agent do it

```text
Nokogiri will not install here. Fix it.

First, change nothing. Show me the full error and the mkmf.log it points to, ruby -v, bundle -v, the output of ruby -e 'puts Gem::Platform.local', and the PLATFORMS section of Gemfile.lock.

Read https://nokogiri.org/tutorials/installing_nokogiri.html. Do not rely on memory.

Tell me why a precompiled gem was not used, show me the plan and wait for my yes. Prefer the precompiled gem over compiling. Ask before any system package install. Do not use sudo gem, do not delete Gemfile.lock, and do not upgrade other gems.

After my yes, show me bundle exec ruby -e 'require "nokogiri"; puts Nokogiri::VERSION'.
```

## What this post said in 2015

Nokogiri 1.6.7 failed with `You have to install development tools first`, and after some story-telling the answer was:

```bash
sudo apt-get install libxslt-dev libxml2-dev ruby-dev zlib1g-dev
gem install nokogiri -q --no-rdoc --no-ri
```

I wrote it down so that "my future self will have a good place of reference". Future self: you no longer need it.
