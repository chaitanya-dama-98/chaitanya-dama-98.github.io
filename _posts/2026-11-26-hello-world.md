---
title: "Hello, world: why I'm starting a blog"
description: "First post: what this blog is for, how it's built, and what to expect."
tags: [meta, jekyll]
---

Every developer's blog starts with a `hello world`, so here's mine.

## Why write?

Writing things down is the best way I know to actually understand them. If I can't explain
something in a few paragraphs, I probably don't get it yet. This blog is where I'll:

- document things I figure out, so future me (and maybe you) doesn't have to again
- share small projects and experiments
- think out loud about tools, security and open source

## How this site is built

It's a plain [Jekyll](https://jekyllrb.com/) site hosted on GitHub Pages. Each post is just a
Markdown file in `_posts/`. Push to `main`, and GitHub builds and deploys it.

```bash
# write a new post
touch _posts/2026-11-27-my-next-post.md
git add . && git commit -m "New post" && git push
```

Code blocks get syntax highlighting and a copy button:

```python
def greet(name: str) -> str:
    """Return a friendly greeting."""
    return f"Hello, {name}!"

print(greet("world"))
```

> Tip: there's a light/dark toggle in the top right. It also follows your system setting.

## What's next

More posts, soon. Subscribe via [RSS]({{ '/feed.xml' | relative_url }}) if you'd like to follow along.
