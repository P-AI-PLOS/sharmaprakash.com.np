---
layout: single
title: "How to Set Up Node.js on Ubuntu"
categories: nodejs
directory:  nodejs
excerpt: "Install Node.js on Ubuntu with nvm or NodeSource, and install global packages without sudo."
tags:
author:
comments: true
share: true
published: true
date: "2015-10-09T20:42:12+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-10-09-setup-nodejs-in-ubuntu.png"
thumb: "/images/blog/generated/thumbs/2015-10-09-setup-nodejs-in-ubuntu.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** The 2015 version added the NodeSource repository for Node.js 6, which is long past its end of life.

Do not rely on `apt install nodejs` if you want the current release. Ubuntu 26.04 ships Node 22, and 24.04 ships Node 18, which is past its end of life. For development, use a version manager such as nvm. For a server that needs one Node for the whole machine, use the NodeSource repository. Today the LTS is **Node 26**.

## For development: nvm

Follow [How to upgrade Node.js](/nodejs/upgrade-nodejs-using-npm/#upgrade-with-nvm-macos-and-linux). The same commands install it for the first time. Leave out `--reinstall-packages-from=current`, as there is nothing to bring along yet. You need no `sudo`.

## For the whole machine: NodeSource

[NodeSource](https://github.com/nodesource/distributions) is not part of Ubuntu or the Node.js project. Download the script, read it, then run it.

```bash
sudo apt install -y curl
curl -fsSL https://deb.nodesource.com/setup_26.x -o nodesource_setup.sh
less nodesource_setup.sh
sudo -E bash nodesource_setup.sh
sudo apt install -y nodejs
node -v
```

## Global packages without sudo

With nvm, `npm install -g` already works as your own user. With a system Node, give npm a folder in your home. This is the manual method in the [npm documentation](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally):

```bash
npm config set prefix ~/.local
echo 'PATH=~/.local/bin:$PATH' >> ~/.profile
source ~/.profile
```

To see where global packages live, and which ones you have:

```bash
npm root -g
npm ls -g
```

The `prefix` setting, `npm root -g` and `npm ls -g` were run on macOS with Node 26.15.1 and npm 11.21.3, in a temporary home folder.

## Let your coding agent do it

```text
Set up Node.js on this Ubuntu machine.

First, change nothing. Tell me:
- the Ubuntu version and architecture
- every node and npm on my PATH (which -a node npm), their versions, and what installed them: apt, NodeSource, nvm, snap or something else
- my global npm packages, and what npm config get prefix says
- whether this is a development machine or a server, if you can tell. If not, ask me

Read https://nodejs.org/en/about/previous-releases for the current LTS, and the install page of nvm or NodeSource for the commands. Do not rely on memory.

Then show me a plan and wait for my yes. Do not add a second way of installing Node beside one that works. Do not use sudo with npm, and do not chown system folders. Ask before you run any script with sudo, and show me the script first.

After my yes, do it, open a new shell, and show me which -a node, node -v and npm -v.
```

## What this post said in 2015

It ran the NodeSource script for Node 6 through `sudo`, then dealt with `npm` needing `sudo`. It offered two fixes: take ownership of `/usr/lib/node_modules` with `sudo chown -R`, or move npm's global folder into your home. The second was the preferred one then and is still sound. The first is left out, because it hands files that `apt` manages to your user.
