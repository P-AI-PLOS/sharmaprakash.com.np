---
title: Running Docker as SSH Daemon
categories: devops
directory: devops
excerpt: "Run an SSH server in a Docker container with key login, and when docker exec is enough."
tags:
  - docker
comments: true
share: true
toc: true
category: ['code-quality']
cover: "/images/blog/generated/covers/2016-02-06-running-docker-as-ssh-daemon.png"
thumb: "/images/blog/generated/thumbs/2016-02-06-running-docker-as-ssh-daemon.png"
date: "2016-02-06T00:07:54+05:45"
last_modified_at: "2026-12-30T10:00:00+05:45"
use_featured_image: true
---

> **Rewritten on 30 December 2026.** The 2016 version used Ubuntu 14.04, which is out of support, and logged in as `root` with a password printed in the post. This one uses a key, an ordinary user and a port that only your own machine can reach.

You usually do not need SSH in a container. To get a shell in a running one:

```bash
docker exec -it <container-name> bash
```

See [`docker container exec`](https://docs.docker.com/reference/cli/docker/container/exec/). Run an SSH server in a container only when a tool can connect in no other way. To install Docker, follow [Docker's Ubuntu guide](https://docs.docker.com/engine/install/ubuntu/).

## The Dockerfile

```dockerfile
FROM ubuntu:26.04

RUN apt-get update \
 && apt-get install -y --no-install-recommends openssh-server \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /run/sshd

RUN useradd --create-home --shell /bin/bash dev \
 && install -d -m 700 -o dev -g dev /home/dev/.ssh

RUN printf 'PasswordAuthentication no\nKbdInteractiveAuthentication no\nPermitRootLogin no\n' \
    > /etc/ssh/sshd_config.d/10-local.conf

EXPOSE 22
CMD ["/usr/sbin/sshd", "-D", "-e"]
```

## Build, run and connect

```bash
docker build -t sshd-local .
docker run -d --name sshd-test -p 127.0.0.1:2222:22 sshd-local
```

Add your **public** key to the running container:

```bash
docker exec -i sshd-test sh -c 'cat > /home/dev/.ssh/authorized_keys && chown dev:dev /home/dev/.ssh/authorized_keys && chmod 600 /home/dev/.ssh/authorized_keys' < ~/.ssh/id_ed25519.pub
ssh -p 2222 dev@127.0.0.1
```

`127.0.0.1:` in `-p` keeps the port off your network. The image holds the SSH host keys made when it was built, so do not share or publish it.

When you have finished:

```bash
docker rm -f sshd-test
docker rmi sshd-local
```

## Let your coding agent do it

```text
I want to reach a Docker container over SSH.

First, change nothing. Tell me whether Docker is running, which containers and images are involved, and which ports are in use. Then ask what needs SSH, and say if docker exec would do instead.

If SSH is needed, read https://docs.docker.com/reference/cli/docker/container/run/ and the current Ubuntu image tags before writing anything. Do not rely on memory.

Show me the Dockerfile and the commands and wait for my yes. Use key login only, no root login, no password in the Dockerfile, and publish the port on 127.0.0.1 only. Copy only my .pub key. Never read or copy a private key. Do not stop or remove any container or image that you did not create.

At the end, show me docker ps and the output of one command run over SSH.
```

## What this post said in 2016

It built an image from Docker's own SSH example: set the root password with `chpasswd`, allowed root login, published port 22 on a random host port with `-P`, then found the port with `docker port` and connected. The shape is the same today. The password and root login are the parts to drop. Docker's example page has since been removed.
