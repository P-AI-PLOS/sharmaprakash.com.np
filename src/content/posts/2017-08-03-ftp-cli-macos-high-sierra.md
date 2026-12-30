---
title: "How to get FTP and Telnet back on macOS"
categories: 
directory:
excerpt: "Get the ftp and telnet commands back on macOS, or use what is already there."
tags: macos
comments: true
share: true
date: "2017-08-03T21:59:12+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2017-08-03-ftp-cli-macos-high-sierra.png"
thumb: "/images/blog/generated/thumbs/2017-08-03-ftp-cli-macos-high-sierra.png"
use_featured_image: true
---

> **Updated on 30 December 2026.** The Homebrew command still works. Added what you can do without installing anything.

Apple removed the `ftp` and `telnet` commands in macOS High Sierra. To get them back:

```bash
brew install inetutils
```

The [Homebrew formula](https://formulae.brew.sh/formula/inetutils) installs both under their normal names, along with a few other old tools.

## You may not need them

FTP and Telnet send your password and data unencrypted. Use `sftp` or `ssh` if the server offers them.

To check whether a port is open, macOS already has `nc`:

```bash
nc -vz example.com 443
```

The `curl` that comes with macOS also speaks FTP and Telnet:

```bash
curl --list-only ftp://ftp.example.com/
```

## Let your coding agent do it

```text
I need to use FTP or Telnet from this Mac.

First, change nothing. Ask what I am connecting to and why. Tell me whether ftp, telnet, sftp, nc and curl are on my PATH, whether Homebrew is installed, and whether it already has inetutils, telnet or tnftp.

Read https://formulae.brew.sh/formula/inetutils. Do not rely on memory.

Show me a plan and wait for my yes. Say if sftp, ssh, nc or curl would do the job without installing anything. Do not use sudo, do not start any server such as telnetd or ftpd, and do not put a password on a command line or print it.

At the end, show me which ftp telnet and the result of the check I asked for.
```
