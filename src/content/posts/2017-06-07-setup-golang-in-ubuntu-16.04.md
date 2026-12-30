---
title: "Set up Go on Ubuntu"
categories: linux
directory: linux
excerpt: "Install the current Go on Ubuntu and start a module."
tags: go, ubuntu
comments: true
share: true
date: "2017-07-07T23:24:12+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2017-06-07-setup-golang-in-ubuntu-16.04.png"
thumb: "/images/blog/generated/thumbs/2017-06-07-setup-golang-in-ubuntu-16.04.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** The 2017 version installed Go 1.8, set `GOPATH` by hand and used Glide. Today you need none of those three.

For the current release, install Go from [go.dev](https://go.dev/doc/install). Ubuntu's own `golang-go` package is older: 1.26 on 26.04 and 1.22 on 24.04. The current release is **Go 1.27.5**. Go [supports a major release](https://go.dev/doc/devel/release) until there are two newer ones.

## Install

Download the Linux archive for your machine from [go.dev/dl](https://go.dev/dl/). For 64-bit Intel or AMD:

```bash
curl -LO https://go.dev/dl/go1.27.5.linux-amd64.tar.gz
sha256sum go1.27.5.linux-amd64.tar.gz   # compare with the download page
sudo rm -rf /usr/local/go               # removes an earlier install from this method
sudo tar -C /usr/local -xzf go1.27.5.linux-amd64.tar.gz
```

Add this to `~/.profile`, then log in again:

```sh
export PATH=$PATH:/usr/local/go/bin:$HOME/go/bin
```

`$HOME/go/bin` is where `go install` puts programs. Check:

```bash
go version
```

## Start a project

No special workspace folder is needed. Make a folder anywhere:

```bash
mkdir hello && cd hello
go mod init example/hello
```

Save this as `main.go`, then run `go run .`:

```go
package main

import "fmt"

func main() { fmt.Println("hello") }
```

Dependencies go in `go.mod` and are handled by the `go` command. See [managing dependencies](https://go.dev/doc/modules/managing-dependencies). Glide's own README now calls it mostly unmaintained.

The project steps were run with Go 1.27.5 on macOS.

## Let your coding agent do it

```text
Install or upgrade Go on this Ubuntu machine.

First, change nothing. Tell me the Ubuntu version and architecture, every go on my PATH (which -a go) with its version and what installed it (apt, snap, /usr/local/go, mise, asdf or other), go env GOPATH GOBIN GOTOOLCHAIN, and the go and toolchain lines in this project's go.mod.

Read https://go.dev/doc/install and https://go.dev/dl/ for the current release and checksum. Do not rely on memory.

Show me a plan and wait for my yes. If a version manager already manages Go, use it and do not add a second install. Check the checksum before unpacking. Remove only /usr/local/go and only if you are replacing it. Never delete $HOME/go or my source folders. Say which steps need sudo.

At the end, open a new shell and show me which -a go, go version, and the result of go build ./... and go test ./... in this project.
```

## What this post said in 2017

It used the `longsleep/golang-backports` PPA to get Go 1.8 on Ubuntu 16.04, made a `~/go` workspace with `bin`, `pkg` and `src`, exported `GOPATH`, and installed Glide from another PPA. It skipped version managers because gvm had bugs that made it unusable, and there was no dire need for more than one Go version. Modules replaced the workspace layout and Glide. For more than one version, see [managing Go installations](https://go.dev/doc/manage-install).
