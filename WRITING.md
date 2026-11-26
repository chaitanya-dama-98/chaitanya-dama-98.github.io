# Writing a new post

1. Create a file in `_posts/` named `YYYY-MM-DD-short-title.md`, for example
   `_posts/2026-12-01-debugging-a-flaky-test.md`.
2. Start it with front matter:

   ```yaml
   ---
   title: "Debugging a flaky test"
   description: "One-line summary shown on the home page and in search results."
   tags: [testing, python]
   ---
   ```

3. Write the post in Markdown below the front matter. Use fenced code blocks with a
   language name (` ```python `) for syntax highlighting.
4. Put images in `assets/img/` and reference them as `![alt text](/assets/img/name.png)`.
5. Commit and push to `main`. GitHub Pages rebuilds the site in a minute or two.

Posts dated in the future are not published until that date.

## Previewing locally (optional)

Needs Ruby 3.3 (`brew install ruby@3.3`; the GitHub Pages gem doesn't support Ruby 4 yet), then:

```bash
export PATH=/opt/homebrew/opt/ruby@3.3/bin:$PATH LANG=en_US.UTF-8
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve --livereload
```

Open http://localhost:4000.

## Customising

- Site title, tagline, author name and nav links: `_config.yml`
- Colours and fonts: the tokens at the top of `assets/css/main.css`
- About page: `about.md`
