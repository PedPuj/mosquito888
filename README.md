# Mosquito888

Website for Mosquito: English–Chinese interpreter and guide in Guangdong.

**Live site:** https://mosquito888.pages.dev

## Where things are
| What | Where |
|---|---|
| Words, links, contact details, reviews, videos, daily entries, tips | `site/content.js` ← **edit this** |
| Photos | `site/images/` |
| Hand-drawn doodles | `site/images/doodles/` (see the README there) |
| Design and page code | `site/index.html`, `site/style.css`, `site/app.js` |
| Remove location data from photos | `python3 -I tools/strip_photo_metadata.py site/images` |
| What's missing before launch | `LAUNCH-CHECKLIST.md` |

## How changes go live
This repository is the **master copy**. Cloudflare Pages (free plan) publishes the `site` folder
automatically every time a change is saved to the `main` branch, usually within a minute.
The free plan allows 500 updates a month, so there's no need to worry about saving often.

Easiest way to edit (no software needed):
1. Open the file on github.com, e.g. `site/content.js`.
2. Click the pencil ✏️ icon, make the change, then click **Commit changes**.
3. Wait a minute and refresh the website.

To add photos: open the `site/images` folder on github.com → **Add file** → **Upload files**.
Use the exact file names listed in `LAUNCH-CHECKLIST.md`.

If the page breaks after an edit, the change can be undone from the commit history.

## Preview on your computer
Open `site/index.html` in a browser, or run:
```
python3 -m http.server 8000 --directory site
```
and visit http://localhost:8000
