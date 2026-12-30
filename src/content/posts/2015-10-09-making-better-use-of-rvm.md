---
title: Making Better Use of Rvm
categories: ruby
directory:  ruby
excerpt: "Switch Ruby versions per project with .ruby-version, using mise or RVM"
tags:
comments: true
share: true
toc: true
date: "2015-10-09T20:40:12+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-10-09-making-better-use-of-rvm.png"
thumb: "/images/blog/generated/thumbs/2015-10-09-making-better-use-of-rvm.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The 2015 post used RVM gemsets to keep projects apart. Bundler and one `.ruby-version` file are enough for most projects now. The RVM commands are still below.

Put a `.ruby-version` file in each project and let your Ruby manager switch for you. Let Bundler and `Gemfile.lock` pick the gem versions.

## With mise

[mise](https://mise.jdx.dev/lang/ruby.html) does not read `.ruby-version` until you turn that on:

```bash
mise settings add idiomatic_version_file_enable_tools ruby
cd my-project
mise install
mise exec -- ruby -v
```

This was run on a Mac on 30 December 2026, in an empty home folder, with `3.4` in `.ruby-version`. mise installed and ran Ruby 3.4.13.

## With RVM

If you already use RVM, stay with it. These forms are from the [RVM project files page](https://rvm.io/workflow/projects).

```bash
# writes .ruby-version and .ruby-gemset
rvm --ruby-version --create use 4.0@my_app
```

The `ruby@gemset` form is RVM's own, so keep the gemset name in `.ruby-gemset` if others on the project use another manager.

## Let your coding agent do it

```text
Make this project switch to the right Ruby version on its own.

First, change nothing. Tell me:
- every Ruby manager on this machine (rvm, rbenv, mise, asdf, chruby) and which one my shell loads
- what the project asks for: .ruby-version, .ruby-gemset, .rvmrc, .tool-versions, mise.toml, the ruby line in Gemfile, Gemfile.lock and the CI files
- where those disagree

Read the official page for the manager I use (https://rvm.io/workflow/projects or https://mise.jdx.dev/lang/ruby.html). Do not rely on memory.

Show me the plan and wait for my yes. Use the manager I have. Do not add a second one, do not delete gemsets or installed Rubies, and do not use sudo.

After my yes, open a new shell in the project and show me ruby -v and bundle exec ruby -v.
```

## What this post said in 2015

I had moved from one project to five, with Ruby versions from 1.9.3 to 2.2.2, and RVM kept warning `PATH is not properly set up`. `rvm get stable --auto-dotfiles` did not fix it. The cause, as far as I could guess, was that `.ruby-version` chose a Ruby but no gemset. The warning did not say anything that clearly!

The fix was to create both files:

```bash
rvm --ruby-version --create use 2.2.3@my_app_name
```

I also preferred this over `.rvmrc`, which is a shell script that RVM asks you to trust. That is still a good reason to use `.ruby-version`.
