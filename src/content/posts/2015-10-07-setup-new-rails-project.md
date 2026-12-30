---
layout: single
title: "Set Up a New Rails Project with RSpec"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-10-07-setup-new-rails-project.png"
thumb: "/images/blog/generated/thumbs/2015-10-07-setup-new-rails-project.png"
categories: rails
directory:  rails
excerpt: "Set up a new Rails 8.1 project with RSpec, factories and matchers, with a prompt for your coding agent"
tags: rails
author:
comments: true
share: true
date: "2015-10-07T00:13:34+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The 2015 version was for Rails 4.1, with Figaro, `secrets.yml` and Factory Girl. These steps are for Rails 8.1.

Install a current Ruby, then `gem install rails`, then `rails new app-name -T`, then add RSpec. Rails 8.1 needs Ruby 3.2 or newer. Use the newest you can.

## The steps

If you have no Ruby yet, the [Rails install guide](https://guides.rubyonrails.org/install_ruby_on_rails.html) uses [mise](https://mise.jdx.dev/lang/ruby.html). rbenv and RVM work too.

```bash
gem install rails
rails new app-name -T     # -T leaves out the default tests
cd app-name
```

Rails now does several things this post used to do by hand. It runs `git init`, writes a `.gitignore` and writes `.ruby-version`. The database is SQLite unless you say otherwise: add `-d mysql`, `-d trilogy` or `-d postgresql`.

Add the test gems:

```bash
bundle add rspec-rails factory_bot_rails faker --group "development,test"
bundle add shoulda-matchers capybara --group test
bin/rails generate rspec:install
```

Add this to the end of `spec/rails_helper.rb`:

```ruby
Shoulda::Matchers.configure do |config|
  config.integrate do |with|
    with.test_framework :rspec
    with.library :rails
  end
end

RSpec.configure do |config|
  config.include FactoryBot::Syntax::Methods
end
```

Then run the specs:

```bash
bin/rails db:prepare
bundle exec rspec
```

For secrets, use the credentials that come with Rails. `bin/rails credentials:edit` opens them encrypted. Keep `config/master.key` out of git, which the generated `.gitignore` already does.

This was run on a Mac on 30 December 2026 with Ruby 4.1.0, Rails 8.1.4.1 and SQLite. A model spec and a factory passed: `2 examples, 0 failures`.

## Let your coding agent do it

```text
Create a new Rails app with RSpec in a folder I will name.

First, change nothing. Tell me:
- ruby -v, and what manages Ruby here: mise, rbenv, RVM, asdf, Homebrew or the system
- whether rails is installed, and which version
- whether the target folder already exists

Read https://guides.rubyonrails.org/install_ruby_on_rails.html and the rspec-rails README at https://github.com/rspec/rspec-rails. Do not rely on memory.

Then show me the plan, including the database and the exact rails new command, and wait for my yes. Use the Ruby manager I already have. Do not add another one, do not use sudo gem, and do not overwrite an existing folder. Do not print config/master.key or decrypted credentials.

After my yes, do it, then show me the output of bundle exec rspec.
```

## What this post said in 2015

It created the app with `rails new app-name -T --database=mysql --skip-turbolinks`, because "I don't like turbolinks and I use rspec instead of Test::Unit". The `-T` and the RSpec habit carry over. Turbolinks has since been replaced by Turbo.

It set up environment variables with Figaro and put `SECRET_KEY_BASE` in `config/application.yml`. Rails credentials cover that now. It used `factory_girl_rails`, which is now called `factory_bot_rails`.
