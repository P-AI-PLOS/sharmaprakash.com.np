---
title: Personal Wiki
categories: 
directory:
excerpt: "A private personal wiki with Gollum and Git."
tags:
comments: true
share: true
date: "2016-08-17T07:51:29+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-08-17-personal-wiki.png"
thumb: "/images/blog/generated/thumbs/2016-08-17-personal-wiki.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026** for Gollum 6.1.1. The web interface can now delete pages, and the ICU build error below is from an old dependency.

For some time I have been trying to have my personal wiki, where I could add programming notes for my own reference. I didn't want them to exist in blogs, and I could not write any secret informations there. [Gollum](https://github.com/gollum/gollum) is still a simple way to do that: a wiki whose pages are files in a Git repository.

## Install

You need Ruby. On Ubuntu, the `rugged` gem that Gollum uses also needs build tools:

```bash
sudo apt install ruby ruby-dev build-essential cmake pkg-config zlib1g-dev
```

On macOS, `brew install cmake pkg-config` covers the build tools. Then, with a Ruby you manage yourself (rbenv, mise and the like):

```bash
gem install gollum
```

With Ubuntu's Ruby, that command needs `sudo`. A version manager avoids it.

## Run it

```bash
mkdir wiki && cd wiki
git init
git commit --allow-empty -m "Start wiki"
gollum --host 127.0.0.1
```

Then open <http://localhost:4567>.

`--host 127.0.0.1` matters. By default Gollum listens on `0.0.0.0`, so others on your network could read and edit your wiki. It has no login of its own.

Make the first commit before you start it. In the test for this rewrite, saving the first page in an empty repository on branch `main` failed with `reference 'refs/heads/main' not found`.

## On Ruby 4

In the same test, Gollum 6.1.1 on Ruby 4.1.0 stopped at start with `cannot load such file -- ostruct`. This fixed it:

```bash
gem install ostruct
```

## Let your coding agent do it

```text
Set up a private Gollum wiki on this machine.

First, change nothing. Tell me the OS, which Ruby and gem are on my PATH and what manages them, whether gollum is installed, whether cmake and pkg-config are present, and whether port 4567 is free. Ask me which folder the wiki should live in.

Read the README at https://github.com/gollum/gollum. Do not rely on memory.

Show me a plan and wait for my yes. Do not use sudo with gem and do not add a second Ruby manager. Run it with --host 127.0.0.1. If the folder already has files or a repository, do not reinitialise or delete anything. Do not add a remote or push, and do not start it as a service unless I ask.

At the end, create a test page, show me git log, and show me that the server listens on 127.0.0.1 only.
```

## What this post said in 2016

The search for a personal wiki led to Gollum. Installing it failed on the `charlock_holmes` gem, with the message `icu required`, and `sudo apt-get install libicu-dev` fixed it. The web interface had no way to remove files, so they had to be deleted by hand and committed. Adding and updating pages from the web made the commit by itself, and still does.

Would you use gollum for personal wiki? what other solutions do you know? Don't forget to comment below.
