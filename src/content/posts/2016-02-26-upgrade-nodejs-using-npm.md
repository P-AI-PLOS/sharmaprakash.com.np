---
title: "How to Upgrade Node.js in 2026: mise, nvm, the Official Installer, or Your Coding Agent"
categories: nodejs
directory: nodejs
excerpt: "Upgrade Node.js with mise, nvm or the official installer, keep your command-line tools, and skip sudo. With a prompt you can paste into a coding agent."
tags: 
comments: true
share: true
date: "2016-02-26T22:36:42+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-02-26-upgrade-nodejs-using-npm.png"
thumb: "/images/blog/generated/thumbs/2016-02-26-upgrade-nodejs-using-npm.png"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The 2016 version of this post used `npm` and `sudo` to upgrade Node. It is summed up at the end, with the reason I no longer do it that way.

Install Node with a version manager if you write JavaScript. I use **mise**; nvm is the well-known alternative. Use the official installer if you only need Node to be there. In every case choose the LTS version. Today that is **Node 26**.

## Which version do you want?

| Version | Codename | State on 30 December 2026 | Supported until |
|---|---|---|---|
| 26 | Lithium | Active LTS. Choose this one | 30 April 2029 |
| 24 | Krypton | Maintenance LTS | 30 April 2028 |
| 22 | Jod | Maintenance LTS. Plan the move | 30 April 2027 |
| 20 and older, and 21, 23, 25 | | End of life. Upgrade now | Ended |

The dates come from the [Node.js release schedule](https://github.com/nodejs/Release#release-schedule), and they can change. Node 27 is an alpha for now. From 27 on there is one major version a year, and each one becomes LTS.

See what you have:

```bash
node -v
node -p process.release.lts   # the LTS name, or undefined
```

## Let your coding agent do it

Paste this into Claude Code, Codex, Cursor or whichever agent you use. It looks before it changes anything, because the right steps depend on how Node got onto your machine.

```text
Upgrade Node.js on this machine to the current LTS.

First, change nothing. Find out and tell me:
- my operating system and shell
- every node on my PATH (which -a node, or where.exe node on Windows), its version, and what installed it: nvm, fnm, Volta, mise, asdf, Homebrew, apt, the official installer or n
- my global npm packages (npm ls -g --depth=0)
- what this project asks for: .nvmrc, .node-version, .tool-versions, "engines" and "packageManager" in package.json, and the CI files

Read https://nodejs.org/en/about/previous-releases for the current LTS. Do not rely on memory.

Then show me a plan and wait for my yes. In the plan:
- upgrade with the tool that already manages Node. Do not add a second one
- if nothing manages it, propose mise (https://mise.jdx.dev) or nvm on macOS or Linux, and the official installer or nvm-windows on Windows
- no sudo npm, and no chown on system folders
- keep the old version until I say it can go
- if the project uses pnpm or yarn through Corepack, say how it will get them, because Node 26 does not include Corepack

After my yes, do it, open a new shell, and show me node -v, npm -v and the global packages. Then run this project's install, build and tests, and tell me what broke.
```

## Upgrade with mise, the way I do it

[mise](https://mise.jdx.dev) manages Node, and also Ruby, Python, Go and most other tools, so one program replaces nvm, rbenv and pyenv. You need no `sudo`.

[Install it](https://mise.jdx.dev/getting-started.html) and add it to your shell. On a Mac with zsh:

```bash
brew install mise
echo 'eval "$(mise activate zsh)"' >> ~/.zshrc
```

Open a new terminal and ask for the LTS:

```bash
mise use -g node@lts
node -v
```

`-g` makes it the version for your whole machine. When a newer one comes out:

```bash
mise upgrade node
```

mise waits 24 hours after a release before it offers it, so do not worry if you are a day behind.

In a project, leave out the `-g`. mise writes the version into `mise.toml`, and changes to it whenever you enter that folder:

```bash
mise use node@24
```

If your projects have an `.nvmrc`, tell mise to read it. It does not do so by itself:

```bash
mise settings add idiomatic_version_file_enable_tools node
```

**Install your command-line tools through mise too.** A package from `npm install -g` belongs to one Node version and disappears when you change it. This one stays:

```bash
mise use -g npm:typescript
```

I ran these steps in an empty home folder on a Mac on 30 December 2026, with a small package in place of TypeScript. Node went from 24.24.0 to 26.15.1, the project folder kept 24, and the package survived.

## Upgrade with nvm (macOS and Linux)

[nvm](https://github.com/nvm-sh/nvm) keeps each Node version in your home folder. You need no `sudo`, and each project can have its own version.

Install nvm, or update it, with the same command:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

Open a new terminal, then install the LTS and bring your global packages along:

```bash
nvm install --reinstall-packages-from=current 'lts/*'
nvm alias default 'lts/*'
node -v
```

I ran these on a Mac on 30 December 2026, going from 24.24.0 to 26.15.1. The global package I had installed on 24 was there on 26.

In each project, write down the version it needs. `nvm use` reads the file:

```bash
echo 26 > .nvmrc
nvm use
```

When nothing needs the old version any more:

```bash
nvm uninstall 24
```

If you installed nvm with Homebrew, its authors do not support that. They ask you to `brew uninstall` it and use the script.

## Upgrade with the official installer

Download the LTS installer from [nodejs.org/en/download](https://nodejs.org/en/download) and run it. To upgrade later, do the same with the newer one.

This is a good choice when you want one Node for the whole machine and do not switch between projects. On a Mac you may still need `sudo` to install global packages, which is the reason to prefer mise or nvm for development.

**On Windows**, nodejs.org recommends the `.msi` installer for the whole machine. If you need several versions, use [nvm-windows](https://github.com/coreybutler/nvm-windows). It is a different project from nvm, with its own commands. Inside WSL, use nvm as on Linux.

## Already using something else?

Stay with it. Two managers fighting over your `PATH` cause more trouble than either one solves.

| You have | Upgrade with |
|---|---|
| Homebrew | `brew upgrade node` |
| fnm | `fnm install --lts` |
| n | `n lts` |

## After the upgrade

- **`corepack: command not found`.** Node 26 does not include Corepack. Install the package manager itself, for example `npm install -g pnpm`, or `mise use -g pnpm`.
- **A native module fails to load.** It was built for the old version. Delete `node_modules` and install again.
- **`node -v` still shows the old version.** Open a new terminal, then look for a second copy with `which -a node`.
- **CI still runs the old version.** Change it there too, and in your Dockerfile.

## What this post said in 2016

It upgraded Node with [n](https://github.com/tj/n), installed through `sudo npm install -g n`, and passed your `PATH` through `sudo` when the command was not found. `n` is still maintained and still works.

The `sudo` is what I would leave out now. It runs package install scripts as root, and it leaves files in your npm folders that your own user cannot change. If you like `n`, give it a folder of your own instead:

```bash
export N_PREFIX=$HOME/.n
export PATH=$N_PREFIX/bin:$PATH
n lts
```

Related: [how to tell whether your Node is an LTS release](/nodejs/how-to-know-if-node-version-you-are-using-is-lts-release/) and [setting up Node.js in Ubuntu](/nodejs/setup-nodejs-in-ubuntu/).
