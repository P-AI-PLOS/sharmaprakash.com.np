---
title: Rspec With Ruby
categories:
directory:
excerpt: "Test-driven development in plain Ruby using RSpec"
tags:
  - ruby
  - rspec
  - tdd
comments: true
share: true
date: "2016-01-13T08:41:34+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-01-13-rspec-with-ruby.png"
thumb: "/images/blog/generated/thumbs/2016-01-13-rspec-with-ruby.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The idea is the same. The layout now uses `rspec --init` and a `spec/` folder, and the old installation link is dead.

Most Ruby on Rails developers start their career in a Rails project. They learn all the best practices, design principles and TDD there, and doing something in plain Ruby sounds like something from another world. If that sounds like you, or you are just starting Ruby, this post is for you.

TDD means you write a failing test first, then just enough code to pass it.

## Set up

You need a current [Ruby](https://www.ruby-lang.org/en/documentation/installation/) and [RSpec](https://rspec.info/).

```bash
gem install rspec
mkdir tdd_ruby
cd tdd_ruby
rspec --init      # creates .rspec and spec/spec_helper.rb
```

## Red, then green

Write the test first, in `spec/hello_spec.rb`:

```ruby
require_relative "../hello"

RSpec.describe "#hello" do
  it "says Hello!" do
    expect(hello).to eql("Hello!")
  end
end
```

Give it an empty method in `hello.rb`:

```ruby
def hello
end
```

Run `rspec`. It fails, which is the point:

```text
expected: "Hello!"
     got: nil
1 example, 1 failure
```

Now write the code:

```ruby
def hello
  "Hello!"
end
```

`rspec` now reports `1 example, 0 failures`. Congratulations on your first TDD with RSpec. But `1 example, 0 failures` is boring. For names, run `rspec --format documentation`, or add that option to `.rspec`.

These were run on 30 December 2026 with Ruby 4.1.0 and RSpec 3.13.2.

For Rails, use `rspec-rails` instead. See [setting up a new Rails project](/rails/setup-new-rails-project/).

## Let your coding agent do it

```text
Add RSpec to this plain Ruby project.

First, change nothing. Tell me the Ruby version and its manager, whether there is a Gemfile, and which tests exist already and how they run.

Read https://rspec.info/. Do not rely on memory.

Show me the plan and wait for my yes. If there is a Gemfile, add rspec through Bundler. Do not remove or rewrite existing tests, and do not use sudo gem.

After my yes, write one failing spec for a behaviour I name, show me the failure, then make it pass and show me that output too.
```

## What this post said in 2016

It suggested RubyMine, "we at leapfrog prefer" it, and walked through the same red and green steps with `hello_spec.rb` next to `hello.rb` and the settings in a hand-made `spec_helper.rb`.
