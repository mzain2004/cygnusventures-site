# How to add a blog post

Files starting with "_" are ignored, so this guide never shows on the site.

1. Copy an existing post in this folder and rename it. The file name becomes the link,
   for example `my-new-post.md` becomes cygnusventures.dev/blog/my-new-post
2. Edit the top section between the `---` lines:

```
---
title: "Your post title"
description: "One or two sentences. Google and LinkedIn show this under the title."
date: 2026-12-20
author: Muhammad Zain
tags: [Website security, Clinics]
draft: true
---
```

3. Write the post below it in Markdown: `## Heading`, `- bullet`, `**bold**`, `[link text](https://...)`.
4. Keep `draft: true` while you work. Drafts show on preview links but never on the live site.
5. When it is ready, change it to `draft: false` (or delete the line) and push to main.

The blog list, post page, sharing image, sitemap and RSS feed all update by themselves.
