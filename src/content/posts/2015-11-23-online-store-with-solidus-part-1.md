---
title: "Online Store with Solidus on Rails (Part 1)"
categories:
directory:
excerpt: "Set up a Solidus 4.8 store on Rails 8.1"
tags:
  - rails
  - ecommerce
comments: true
share: true
date: "2015-11-23T23:04:49+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-11-23-online-store-with-solidus-part-1.png"
thumb: "/images/blog/generated/thumbs/2015-11-23-online-store-with-solidus-part-1.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The 2015 post used Rails 4.2 and `spree:install`. Solidus now has its own installer and storefront. These steps are for Solidus 4.8 on Rails 8.1.

[Solidus](https://github.com/solidusio/solidus) is still an open source e-commerce platform for Rails, forked from Spree. Make a new Rails app, add the gem and run `solidus:install`.

## Before you start

You need Ruby 3.2 or newer, Rails from 7.2 up to but not including 8.2, and ImageMagick for product images. To get Ruby and Rails, see [setting up a new Rails project](/rails/setup-new-rails-project/).

## The steps

These follow the [storefront instructions](https://github.com/solidusio/solidus/blob/main/storefront/README.md), with the Solidus version written out.

```bash
gem install rails -v "~> 8.1.4"
rails _8.1.4.1_ new store     # use the version gem just installed
cd store
bundle add solidus --version "~> 4.8"

mkdir -p app/assets/config
cat <<MANIFEST > app/assets/config/manifest.js
//= link_tree ../images
//= link_directory ../javascripts .js
//= link_directory ../stylesheets .css
MANIFEST

bin/rails generate solidus:install --frontend=starter
bin/dev
```

The installer asks questions, creates the database and loads sample products. The store is at `http://localhost:3000/` and the admin at `http://localhost:3000/admin`. The default admin is `admin@example.com` with password `test123`. Change it before anyone else can reach the site.

Ask for the version on the `bundle add` line. Without it, a new app got Solidus 4.7.5, because the app had already locked a newer `json` gem than 4.8 allows.

This was run on a Mac on 30 December 2026 with Ruby 4.1.0, Rails 8.1.4.1, Solidus 4.8.3 and SQLite, adding `--payment-method=none --auto-accept` to skip the questions, and `bin/rails server` in place of `bin/dev`. The installer ended with `Solidus has been installed successfully. Enjoy!`, the store answered, and `/admin` redirected to the login page.

## Let your coding agent do it

```text
Set up a new Solidus store in a folder I will name.

First, change nothing. Tell me my Ruby version and what manages it, the installed Rails versions, whether ImageMagick is installed, and whether the folder exists.

Read https://github.com/solidusio/solidus/blob/main/storefront/README.md and the newest solidus version and its Rails limits on rubygems.org. Do not rely on memory.

Show me the plan and wait for my yes. Say which database and which payment method you propose. Do not add a second Ruby manager, do not use sudo gem, and do not reuse or drop an existing database. Do not print credentials or keys.

After my yes, do it, then show me the installed solidus version from Gemfile.lock and the HTTP status of / and /admin on the local server. Remind me to change the default admin password.
```

## What this post said in 2015

"Since spree has been sold", it built a store with Solidus on Rails 4.2.6 and MySQL, ran `bundle exec rails g spree:install`, and pinned `mysql2` to `0.3.15` to get past an error. The plan was the same as today. Here is what that store looked like:

![solidus store](/images/blog/solidus.png)
