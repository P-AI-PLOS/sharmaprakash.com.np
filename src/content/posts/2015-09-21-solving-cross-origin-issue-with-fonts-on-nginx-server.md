---
title: "Solving Cross-origin Issue With Fonts on Nginx Server"
category: ['Devops']
cover: "/images/blog/generated/covers/2015-09-21-solving-cross-origin-issue-with-fonts-on-nginx-server.png"
thumb: "/images/blog/generated/thumbs/2015-09-21-solving-cross-origin-issue-with-fonts-on-nginx-server.png"
categories: devops
directory: devops
excerpt: "Fix cross-origin web font errors with one nginx header."
tags:
  - nginx
  - cors
  - rails
comments: true
share: true
date: "2015-09-21T19:38:15+05:45"
use_featured_image: true
last_modified_at: "2026-12-30T10:00:00+05:45"
---

> **Rewritten on 30 December 2026.** The old rule allowed every site to use the fonts, scripts and styles. This one names your site and covers only fonts.

A web font loaded from another origin needs the [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) header `Access-Control-Allow-Origin`, or the browser will not use it. Add the header on the nginx server that **serves the fonts**:

```nginx
location ~* \.(woff2?|ttf|otf|eot)$ {
  add_header Access-Control-Allow-Origin "https://www.example.com" always;
}
```

Replace the address with the origin of the page that uses the font: scheme and host, with no path and no slash at the end. Use `"*"` only if any site may use your fonts.

Test and reload:

```bash
sudo nginx -t && sudo nginx -s reload
curl -sI https://assets.example.com/path/to/font.woff2
```

## If the header is missing

- **Other headers have gone from the fonts.** A `location` with its own `add_header` no longer inherits the `add_header` lines above it. Repeat them in the block. See the [headers module](https://nginx.org/en/docs/http/ngx_http_headers_module.html).
- **Another `location` matches first.** nginx uses the first matching regular expression in the file.
- **A CDN still has the old response.** Purge the font files there.

The rule was tested with nginx 1.30.9 on macOS: the font came back with the header, an HTML page did not, and a header set at server level was absent from the font response.

## Let your coding agent do it

```text
Fix the cross-origin error on our web fonts.

First, change nothing. Tell me the exact error from the browser console, the page origin and the font URL, what serves the font (nginx, a CDN or the app), the headers from curl -sI on the font, and the location blocks and add_header lines that apply to it.

Read https://nginx.org/en/docs/http/ngx_http_headers_module.html. Do not rely on memory.

Show me the diff and wait for my yes. Allow only our own origins, not "*", unless I say the fonts are public. Keep the other headers. Do not print certificates or keys, and do not edit a production server directly if the config lives in a repository.

After my yes, run nginx -t before any reload, then show me the response headers again.
```

## What this post said in 2015

It added `Access-Control-Allow-Origin "*"` for font, CSS and JavaScript files, so that a Rails app could embed fonts from another URL.
