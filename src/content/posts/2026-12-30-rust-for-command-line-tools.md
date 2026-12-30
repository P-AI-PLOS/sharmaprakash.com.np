---
title: "Rust for the Command Line: The Compiler Reads Every Change Your Agent Makes"
date: "2026-12-30T12:00:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Sindri, our software factory, is one Rust program that runs unattended. Why a strict compiler suits code written by agents, what it costs in build time, and how to set up Rust with mise."
tags: ["Rust", "AI agents", "command line", "mise", "Sindri"]
cover: "/images/blog/ai/rust-for-command-line-tools.png"
thumb: "/images/blog/ai/rust-for-command-line-tools.png"
use_featured_image: true
draft: false
---

Sindri is the program that runs [my software factory](/ai/how-i-ended-up-with-a-software-factory/). It takes a job, makes a fresh copy of the code, starts an agent, waits for the tests and opens a pull request. Nobody watches it, and much of its work happens at night.

It is written in Rust. Agents wrote most of it, and that is a large part of why Rust fits.

## A tool nobody watches has to fail properly

A web page that fails gets reloaded by the person looking at it. A command that runs from a scheduler at 3 am has nobody. If it fails without saying so, the next step carries on from a wrong answer.

So I want two things from the language. It should make the author deal with each way a step can fail, and it should run on a machine where nothing else is installed.

**The compiler asks about every case.** In Rust, a function that can fail returns a value that says so, and you cannot reach the result without going through that. When you add a new kind of failure to a list, the compiler points at the places that do not handle it yet.

For me this is the difference when an agent writes the code. An agent that forgets a case usually sounds just as sure as one that did not. The compiler is not impressed by either. It names the file and the line, and the agent repairs it before the change reaches me.

**The result is one file.** Sindri runs on Macs and on Linux. For a Mac it is a single file of 42 MB that works on both Intel and Apple processors. For Linux it is a static file that needs no libraries. A host updates by downloading the new file and checking its checksum. There is no runtime to install first and no folder of packages beside it.

## What the compiler does not catch

It checks that the parts fit together. It does not know what you wanted.

Sindri has had bugs in code that compiled. In one, it waited four hours for a test result that was never going to come, because the program could not tell "nothing yet" from "never". [That story is here](/ai/how-i-ended-up-with-a-software-factory/). The compiler removes a layer of mistakes, and the tests start where it stops.

## See it in one file

A small tool with the habits I want in a big one: it explains itself, it says what went wrong, and other programs can read its exit code.

```rust title="src/main.rs"
use std::{fs, path::PathBuf, process::ExitCode};

use clap::Parser;

/// Count the lines in a file.
#[derive(Parser)]
struct Args {
    /// The file to read
    file: PathBuf,
    /// Fail when the file has more lines than this
    #[arg(long)]
    max: Option<usize>,
}

fn main() -> ExitCode {
    let args = Args::parse();
    let text = match fs::read_to_string(&args.file) {
        Ok(text) => text,
        Err(error) => {
            eprintln!("cannot read {}: {error}", args.file.display());
            return ExitCode::from(2);
        }
    };
    let lines = text.lines().count();
    println!("{lines}");
    match args.max {
        Some(max) if lines > max => ExitCode::from(1),
        _ => ExitCode::SUCCESS,
    }
}
```

```text
$ greet Cargo.toml --max 3
7
$ echo $?
1
$ greet nope
cannot read nope: No such file or directory (os error 2)
$ echo $?
2
```

The help text comes from the comments. I ran this with Rust 1.100.1, and the finished program is under 1 MB.

## Set it up with mise

[mise](https://mise.jdx.dev) installs Rust through rustup, the official installer, and remembers the version for each project. [How I use it for Node](/nodejs/upgrade-nodejs-using-npm/) has the installation.

```bash
cargo new greet && cd greet
mise use rust@1.101
cargo add clap --features derive
```

If you do not have `cargo` yet, run `mise use -g rust` first. Then, after each change:

```bash
cargo fmt
cargo clippy -- -D warnings
cargo test
cargo build --release
```

`clippy` is Rust's own linter, and `-D warnings` turns each of its remarks into a failure. That matters with an agent, which will otherwise tell you that there were "only warnings".

**One thing that caught us:** a project can also name its version in `rust-toolchain.toml`, which rustup reads. When that file and mise disagreed, a check passed on my machine and failed in CI. If you have both, keep them the same.

## Let your coding agent start it

```text
Start a small command-line tool in Rust in this folder. It should: <what it does, in one sentence>.

First look, and change nothing: is there code here already, and which Rust is installed and what manages it (rustup, mise, Homebrew)? Read https://blog.rust-lang.org for the current stable version. Do not rely on memory. Do not install a second Rust beside the first.

Show me a plan and wait for my yes. In the plan:
- the command, its options and its exit codes: 0 for done, 1 for "the answer is no", 2 for "I could not find out"
- the kinds of failure as an enum, so the compiler finds a place that forgets one. No unwrap or expect outside tests
- results on standard output, messages on standard error, and no secret in either
- every crate you want, what it saves us, and when it was last released. Fewer is better
- a time limit on every call to another program or the network

After my yes, write the test for the first failure before the first success. Then run cargo fmt --check, cargo clippy --all-targets -- -D warnings and cargo test, and show me the output. Do not silence a warning to get there.
```

## What it costs

- **You wait for the compiler.** A first test build of Sindri from nothing took a minute and a half on my Mac, with other work running. [Our web app in Go](/ai/go-for-web-apps/) took 38 seconds, and it is a much smaller program. With several agents building at once, this is what fills the machine.
- **The code is harder to read.** If you do not know Rust, you can follow what a function does, but not always why it is written that way.
- **A small script does not need it.** For ten lines that you run once, use the shell.

## Go or Rust?

Our rule is simple. If it waits for people and shows them pages, it is **Go**. If it is a tool that runs by itself and has to be right about every failure, it is **Rust**. Either one would do the other's job. Keeping to one language for each kind of work means that my rules, my checks and my agents' instructions carry over from one project to the next.

## Further reading

- [The Rust book](https://doc.rust-lang.org/book/), free from the Rust project
- [Command line apps in Rust](https://rust-cli.github.io/book/)
- [clap](https://docs.rs/clap/latest/clap/), the argument parser used above
