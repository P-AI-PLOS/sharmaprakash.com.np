---
layout: single
title: List Node Packages Installed
categories: nodejs
directory: nodejs
excerpt: "List global and project Node packages with npm ls."
tags:
comments: true
share: true
date: "2015-11-05T19:16:11+05:45"
category: ['code-quality']
cover: "/images/blog/generated/covers/2015-11-05-list-node-packages-installed.png"
thumb: "/images/blog/generated/thumbs/2015-11-05-list-node-packages-installed.png"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Updated on 30 December 2026.** Since npm 7, `npm ls` shows only the top level by default. Add `--all` for the full tree.

To list the packages installed globally:

```bash
npm ls -g
```

In a project, leave out `-g`:

```bash
npm ls
```

For the full tree, with every dependency of every package:

```bash
npm ls --all
```

To find out why one package is there:

```bash
npm explain <package-name>
```

`npm list` does the same as `npm ls`. `--depth=0`, which this post used in 2015, still works and now gives the same result as the default.

These were run with npm 11.21.3 on macOS. With pnpm the global list is `pnpm ls -g`. See the [`npm ls` documentation](https://docs.npmjs.com/cli/v11/commands/npm-ls) for the other options.

## Let your coding agent do it

```text
List the Node packages on this machine and in this project.

Change nothing: no install, update, uninstall or audit fix.

Tell me which node and npm you used (which -a node npm, node -v, npm -v), then show the global packages (npm ls -g) and this project's direct dependencies. Use pnpm or yarn for the project if its lockfile says so. If there are several Node versions, say that each has its own global packages and which one you listed. Point out anything listed as missing, invalid or extraneous.
```
