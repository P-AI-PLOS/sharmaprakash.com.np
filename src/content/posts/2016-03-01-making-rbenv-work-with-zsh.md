---
title: Making Rbenv Work With Zsh
categories:
directory:
excerpt: "Get rbenv working in zsh, and why ~/.zprofile may not be read"
tags:
  - rbenv
  - ruby
  - shell
comments: true
share: true
date: "2016-03-01T01:13:36+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-03-01-making-rbenv-work-with-zsh.png"
thumb: "/images/blog/generated/thumbs/2016-03-01-making-rbenv-work-with-zsh.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** `rbenv init` now edits your shell files itself, and for zsh it usually writes to `~/.zprofile`. It uses `~/.zshrc` if that file already mentions rbenv.

Run `rbenv init`, close the terminal and open a new one. If `rbenv` still does nothing, put this line in `~/.zshrc`:

```bash
eval "$(rbenv init - zsh)"
```

With a git checkout that is not on your `PATH` yet, use `~/.rbenv/bin/rbenv` in place of `rbenv`.

## Why it may still not work

`~/.zprofile` is only read by a login shell. It was tried on 30 December 2026 with rbenv 1.3.2 in an empty home folder. A login shell found `rbenv`. A plain interactive shell said `rbenv not found` and used the system Ruby. With the line in `~/.zshrc`, the plain shell worked.

Check which Ruby you are getting:

```bash
which -a ruby         # the first line should be in ~/.rbenv/shims
rbenv version         # the version, and which file chose it
```

`rbenv install` comes from [ruby-build](https://github.com/rbenv/ruby-build). The [rbenv README](https://github.com/rbenv/rbenv) recommends Homebrew where you have it, and warns that the Debian and Ubuntu package is out of date.

## Let your coding agent do it

```text
rbenv does not switch Ruby versions in my zsh. Find out why.

First, change nothing. Show me which -a ruby and which -a rbenv, rbenv version, the lines that mention rbenv, rvm, mise, asdf or PATH in ~/.zshenv, ~/.zprofile and ~/.zshrc, and whether my terminal starts a login shell. Show only those lines, since these files can hold secrets.

Read https://github.com/rbenv/rbenv. Do not rely on memory.

Tell me the cause, show me the exact edit and wait for my yes. Back up any file first. Do not add a second version manager, do not delete installed Rubies, and do not use sudo.

After my yes, open a new shell and show me which ruby and ruby -v in a folder with a .ruby-version.
```

## What this post said in 2016

I switched to `zsh` and my `rbenv` stopped working: `ruby -v` showed `1.9.3-p374` instead of 2.3.0. Copying the lines from `.bashrc` gave `command not found: complete`. The fix was to tell rbenv which shell it was in, `rbenv init - zsh`, and that is still right. The extra `PATH` line for the ruby-build plugin is not needed.

Reference: [rbenv with zsh](https://github.com/rbenv/rbenv/issues/487)
