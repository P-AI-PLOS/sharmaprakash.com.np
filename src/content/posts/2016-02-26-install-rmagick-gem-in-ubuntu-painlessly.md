---
title: Install Rmagick Gem in Ubuntu Painlessly
categories:
  - linux,
  - technical
minute: 6
directory: linux
excerpt: "Install the RMagick gem on Ubuntu or Debian with one system package"
tags:
  - rmagick
comments: true
share: true
date: "2016-02-26T13:13:23+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
toc: true
category: ['code-quality', 'technical']
cover: "/images/blog/generated/covers/2016-02-26-install-rmagick-gem-in-ubuntu-painlessly.png"
thumb: "/images/blog/generated/thumbs/2016-02-26-install-rmagick-gem-in-ubuntu-painlessly.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** One package is enough now. The first line of the old list did nothing useful.

On Ubuntu or Debian, install the ImageMagick headers and a compiler, then the gem:

```bash
sudo apt install build-essential libmagickwand-dev
gem install rmagick      # or: bundle add rmagick
```

The package comes from the [RMagick README](https://github.com/rmagick/rmagick). RMagick 7 needs Ruby 3.2 or newer. For an older Ruby, use `rmagick ~> 6.0`.

On macOS the README says `brew install imagemagick`. On a Mac that already had it, `gem install rmagick` worked on 30 December 2026 (RMagick 7.4.0, ImageMagick 7.1.2, Ruby 4.1.0).

If you update ImageMagick later, install the gem again.

## Let your coding agent do it

```text
Get the rmagick gem installed on this machine.

First, change nothing. Show me the OS and version, ruby -v and its manager, whether ImageMagick or GraphicsMagick is installed and which dev packages, and the full error with mkmf.log if it failed already.

Read the Prerequisites section of https://github.com/rmagick/rmagick. Do not rely on memory.

Show me the plan and wait for my yes. List every system package you would add or remove. Do not remove ImageMagick or GraphicsMagick without asking, do not use sudo for gem, and do not add a second Ruby.

After my yes, show me ruby -e 'require "rmagick"; puts Magick::Magick_version'.
```

## What this post said in 2016

You typed `gem install imagemagick` (the gem is called `rmagick`), got `No package 'MagickCore' found`, then `Can't find MagickWand.h`, and installed four packages one after another. The first was `graphicsmagick-libmagick-dev-compat`. That package conflicts with `libmagickcore-dev`, which the list installed two lines later.
