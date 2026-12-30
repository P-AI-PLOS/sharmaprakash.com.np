---
title: Best way to share your code locally to non-core member
categories:
directory:
excerpt: "Share a git repository with a colleague using a bundle file or a temporary local server"
tags:
comments: true
share: true
toc: true
date: "2017-05-05T23:24:12+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2017-05-05-best-way-to-share-project-locally-using-ruby.png"
thumb: "/images/blog/generated/thumbs/2017-05-05-best-way-to-share-project-locally-using-ruby.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** Two commands in the old post no longer work as written: Ruby 3.0 and later do not include the web server it used, and `SimpleHTTPServer` belongs to Python 2.

This assumes you use git. To share a project with someone once, send a bundle: one file that holds the whole history, without `node_modules`.

```bash
# you
git bundle create ../project.bundle --all

# them
git clone project.bundle my-project
```

No server, and nothing left open on your network. See [git bundle](https://git-scm.com/docs/git-bundle).

## If they should pull from your machine

This serves your `.git` folder, so they can clone over the local network:

```bash
cd your-awesome-project
git update-server-info        # before serving, and again after each commit
python3 -m http.server 8080 --directory .git
```

The other person runs:

```bash
git clone http://<your-local-ip>:8080 your-awesome-project
```

Prefer Ruby? Install the server gem first:

```bash
gem install webrick
ruby -run -e httpd .git -p 8080
```

**Read this before you run it.** Anyone who can reach that port can download the whole repository and its history. They can also fetch `.git/config`, including any password written into a remote URL. Use it only on a network you trust, and stop it with `Ctrl-C` when they are done. The Python docs also say `http.server` is [not for production](https://docs.python.org/3/library/http.server.html).

All three ways were run on 30 December 2026, with the servers listening on `127.0.0.1` only, using git 2.98.0, Python 3.14.5 and Ruby 4.1.0. Each clone came through.

## Let your coding agent do it

```text
I want to give a colleague a copy of this repository.

First, change nothing. Show me the current branch, uncommitted and untracked files, the size of .git, whether any remote URL contains a password or token (say yes or no, do not print it), and whether files that look like secrets were ever committed (names only).

Read https://git-scm.com/docs/git-bundle. Do not rely on memory.

Recommend a bundle or a temporary server, show me the commands and wait for my yes. Do not commit, rewrite history, push anywhere or upload to any service. Do not start a server without telling me who can reach it.

After my yes, do it, clone the result into a temporary folder and show me git log -1 from the clone.
```

## What this post said in 2017

At a service company you often have to share code with short-term team members. Zipping a project full of `node_modules` and `bower_components` could take 10 to 15 minutes, so the trick was to serve `.git` with `ruby -run -e httpd`, the `serve` package from npm, or Python. That idea still works. One thing was in the wrong order: run `git update-server-info` before you start the server, not after.

Reference: [local clone over http](http://blog.testdouble.com/posts/2017-02-01-local-clone-over-http.html)
