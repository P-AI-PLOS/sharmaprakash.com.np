---
title: Generate an application with a specific Rails version
categories: rails
directory: rails
excerpt: "Create a new Rails app on a chosen Rails version"
tags:
  - rbenv
comments: true
classes: wide
share: true
toc: true
date: "2016-03-03T22:13:42+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-03-03-generate-an-application-with-a-specific-rails-version.png"
thumb: "/images/blog/generated/thumbs/2016-03-03-generate-an-application-with-a-specific-rails-version.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** Both methods still work. The versions are new: Rails 6.0 is long out of support.

To create an app with a Rails version you choose, install that version and name it between underscores:

```bash
gem install rails -v 8.0.5.2
rails _8.0.5.2_ new my_app
```

Check the [maintenance policy](https://rubyonrails.org/maintenance) before you pick. On 30 December 2026, Rails 8.1 gets security fixes until 10 October 2027, and 8.0 until 31 January 2027. Start a new app on 8.1 unless something forces 8.0.

The `_8.0.5.2_` form is a RubyGems feature. It works only if that version is installed for the Ruby you are using now. Thank you [Shiva Bhusal for pointing this out in the comments](http://disq.us/p/1lmdt8x).

## Let Bundler hold the version

This keeps the version in a `Gemfile` from the start:

```bash
mkdir my_app
cd my_app
bundle init
echo 'gem "rails", "~> 8.0.0"' >> Gemfile
bundle install
bundle exec rails new . --force    # --force overwrites the Gemfile
bundle install
bin/rails --version
```

Both were run on 30 December 2026 with Ruby 4.1.0, with Rails 8.1.4.1 installed as well. Both gave an app on 8.0.5.2.

## Let your coding agent do it

```text
Create a new Rails app on a Rails version I will name.

First, change nothing. Show me ruby -v and its manager, gem list -e rails, and whether the target folder exists.

Read https://rubyonrails.org/maintenance and tell me if that version is still supported. Check on rubygems.org for its newest patch release. Do not rely on memory.

Show me the plan and the exact commands, then wait for my yes. Do not uninstall other Rails versions, do not use sudo gem, and use --force only inside a new, empty folder.

After my yes, show me bin/rails --version inside the app.
```

## What this post said in 2016

The same two methods, with Rails 6.0.1 and a `.ruby-version` of 2.4.1. References: [managing multiple Rails versions](https://relativkreativ.at/articles/how-to-manage-multiple-rails-versions) and [a coderwall tip](https://coderwall.com/p/wrukbg/generate-an-application-with-a-specific-rails-version).
