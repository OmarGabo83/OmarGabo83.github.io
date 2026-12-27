# Articles — how to add a new article

Structure:

```
articles/
  index.html            ← listing page (one card per article)
  articles.css          ← shared article styles
  <slug>/index.html     ← one folder per article, e.g. salesforce-companies-egypt/
```

## Steps

1. Copy an existing article folder and rename it to the new slug (lowercase, hyphens):
   `cp -r articles/salesforce-companies-egypt articles/my-new-article`
2. Edit `articles/my-new-article/index.html`:
   - `<title>`, meta description, canonical URL, og/twitter tags, JSON-LD headline/date
   - Date, reading time, `<h1>`, lead paragraph, body, tags
   - Share links: update the encoded URL in the LinkedIn/X links and the copy-link script
3. Add a card for it at the top of the `.article-grid` in `articles/index.html`
   (copy an existing `.article-card`, update date/title/summary/tags/link).
4. Publish: upload the new folder + updated `articles/index.html` to the
   `OmarGabo83.github.io` repo, keeping the same paths. Never touch
   `.well-known/assetlinks.json`.
5. Verify live: open `https://omargabo83.github.io/articles/` and the article URL,
   check mobile layout and share preview.

## Rules

- Facts only: no invented numbers, results, or claims. Cite sources for research.
- No "Junior / Aspiring / Administrator" claims about Omar.
- Arabic RTL primary; keep product names (Sales Cloud, Service Cloud) in English.
- Reading time ≈ words ÷ 180, rounded up.
