# Mosquito888: what's still needed before launch

The site lives in `site/`. Mosquito edits **site/content.js** (words, links) and **site/images/** (photos).

## From Mosquito
- [ ] WeChat ID and email, in the order she checks them fastest (CONTACT in content.js)
- [ ] Instagram handle spelling confirmed: currently `mosuqito0912` (probably `mosquito0912`?)
- [ ] Approve the story text (STORY in content.js)
- [ ] Reviews: photos of guest reviews → typed into REVIEWS (first names only)
- [ ] Photos, with these exact names in site/images/:
  - hero-food.jpg, hero-skyline.jpg, hero-streets.jpg, hero-festival.jpg, hero-tea.jpg, hero-market.jpg
  - biz-canton-1.jpg, biz-canton-2.jpg, biz-market-1.jpg, biz-market-2.jpg, biz-foshan-1.jpg, biz-foshan-2.jpg
- [ ] Permission from guests whose faces appear (guest-lanterns, guest-great-wall, guest-beijing-walk)
- [ ] 2 video links (Preply intro, Tianhou Temple) and whether each was filmed upright or wide
- [ ] Preply profile link, levels taught, lesson length (LESSONS)
- [ ] Rainbow choice: "classic" or "mixed" (LOOK in content.js)
- [ ] Doodles (optional): see site/images/doodles/README.txt
- [ ] Rewrite the 30 "Today in China" drafts in her own voice (can happen after launch)

## Setup
- [x] Master copy: GitHub repo PedPuj/mosquito888, published by Cloudflare Pages (free plan) at https://mosquito888.pages.dev
- [ ] Invite Mosquito to the GitHub repo as a collaborator (needs her GitHub username)
- [ ] Formspree form → FORM_ENDPOINT in content.js
- [ ] Domain (optional), e.g. mosquito888.com
- [ ] Bad-language warning on the form (another friend is doing this; hook point is marked in app.js)
- [ ] Before adding new photos, run: `python3 -I tools/strip_photo_metadata.py site/images`
- [ ] Set showDoodleSpots back to false
