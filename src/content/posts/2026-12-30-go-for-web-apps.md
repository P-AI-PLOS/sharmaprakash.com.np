---
title: "Go for the Web App: One File, Few Packages, and Code an Agent Can Finish"
date: "2026-12-30T11:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Kata, our web app, is one Go program and a Postgres database. What that buys when agents write most of the code, what it costs, and how to set up Go with mise."
tags: ["Go", "AI agents", "web apps", "mise", "Kata"]
cover: "/images/blog/ai/go-for-web-apps.png"
thumb: "/images/blog/ai/go-for-web-apps.png"
use_featured_image: true
draft: false
---

For new web apps we use Go. For command-line tools we use [Rust](/ai/rust-for-command-line-tools/).

Agents write most of our code now, and that changes the question I ask of a language: **what happens after the agent says it is done?**

## What one Go program looks like

[Kata](https://tokdio.com/kata/) is our app that shows what needs a decision about your code, and says "Verified" only when a fix is proven. It started on 25 December 2026 and it is live.

| | Kata on 29 December 2026 |
|---|---|
| What runs | One program and one Postgres |
| What it holds | The server, the pages, the background jobs and the database changes |
| Go code | About 16,700 lines, and 13,500 more of tests |
| The finished file | 25 MB |
| The container | That file on a base image with no shell |

There is no separate front-end project. The server makes the pages, and the browser gets a little JavaScript.

## Why it suits work done by agents

**A mistake comes back quickly.** On my Mac, a first build of Kata from nothing took 38 seconds, and a build after a small change took 4, with the machine busy with other work. An agent that builds after each step finds out at once that it broke something.

**There is one usual way.** `gofmt` decides the format and the standard library covers most of what a small web app needs: a server with routes, templates that escape HTML, files packed into the program, tests. The less there is to choose, the less two agents disagree.

**There are fewer packages to look after.** Kata uses fifteen packages directly. We left a JavaScript app of our own behind partly for this reason. In December it had eight critical security advisories, and every one came from a package.

**A tool can hold the rules.** One command, `just check`, runs the linter, the tests with Go's race detector, a check for known vulnerabilities and a scan for secrets. The same command runs in CI. The linter also refuses a package that imports something it must not, so an agent cannot quietly connect the web pages to the database.

## See it in one file

This is a complete web app. The page is inside the finished program.

```html title="pages/hello.html"
<!doctype html>
<title>Hello</title>
<h1>Hello, {{.}}</h1>
```

```go title="main.go"
package main

import (
	"embed"
	"html/template"
	"log"
	"net/http"
	"time"
)

//go:embed pages
var files embed.FS

var pages = template.Must(template.ParseFS(files, "pages/*.html"))

func hello(w http.ResponseWriter, r *http.Request) {
	if err := pages.ExecuteTemplate(w, "hello.html", r.PathValue("name")); err != nil {
		log.Print(err)
	}
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /hello/{name}", hello)
	server := &http.Server{Addr: "127.0.0.1:8080", Handler: mux, ReadHeaderTimeout: 5 * time.Second}
	log.Fatal(server.ListenAndServe())
}
```

I built it with Go 1.27.5 and copied only the program to an empty folder. It served the page. A name with HTML in it came out escaped, and a `POST` got a 405, without a line of code for either.

## Set it up with mise

[mise](https://mise.jdx.dev) installs Go and remembers the version for each project. [How I use it for Node](/nodejs/upgrade-nodejs-using-npm/) has the installation.

```bash
mkdir hello && cd hello
mise use go@1.27
go mod init example.com/hello
```

Add the two files, and then:

```bash
go vet ./...
CGO_ENABLED=0 go build -o hello .
./hello
```

`CGO_ENABLED=0` keeps the program free of C libraries, so it can run in a container that has nothing else in it.

## Let your coding agent start it

```text
Start a small web app in Go in this folder.

First look, and change nothing: is there code here already, which Go is installed and what manages it (mise, asdf, Homebrew, the official installer)? Read https://go.dev/doc/devel/release for the current stable version. Do not rely on memory.

Show me a plan and wait for my yes. In the plan:
- one program that serves the pages, made on the server with html/template and packed in with embed
- the standard library first: net/http for routes, log/slog for logs. Name every other package, what it does that the standard library cannot, and when it was last released
- Postgres only if this app must remember something. Then real SQL files for the queries and the migrations, and tests against a real Postgres
- a time limit on every call to another system and a size limit on everything we receive
- one command that runs format, vet, the tests with -race, and govulncheck. CI runs the same command

After my yes, build the smallest page that is useful from start to finish, with a test that fails without it. Run the one command and show me its output. Tell me how to undo what you did.
```

## What it costs

- **You write more lines.** Every error is handled where it happens. An agent does not mind, but you read it.
- **A rich interface is more work.** If your product is an editor or a design tool, use a front-end framework and be glad of it.
- **You start with less.** Rails gives you sign-in, admin pages and conventions for everything. In Go you choose or write them. If your team knows Rails and the app works, that is a reason to stay.

The language will not check whether the app does the right thing. Tests and a person still do that. What Go gives me is a short wait, one file to ship, and little else that can break.

## Further reading

- [How to write Go code](https://go.dev/doc/code), from the Go project
- [Routing in Go's own server](https://go.dev/blog/routing-enhancements)
- [Setting up Go on Ubuntu](/linux/setup-golang-in-ubuntu-16.04/)
