# vivek-chaudhari30.github.io · `minimal` branch

An alternative, text-first version of the portfolio: one serif column, a first-person bio, and date lists. The original design stays on `main`, which is what GitHub Pages serves at https://vivek-chaudhari30.github.io.

Live preview of this branch: https://raw.githack.com/Vivek-Chaudhari30/Vivek-Chaudhari30.github.io/minimal/index.html

## Structure

```
index.html          About: bio with inline links and a round portrait
projects.html       Research, systems, hackathons, and more builds, newest first
experience.html     Work, education, skills
open-source.html    Pull requests to other projects (snapshot as of Nov 2026)
style.css           All styles; light and dark follow the system, overridden by the header toggle
theme.js            Light/dark toggle, remembered in localStorage (same key as main)
images/             Portrait, favicon, Open Graph image
```

All links are relative, so the pages work from any host or subfolder.

## Make this the live site

Merge `minimal` into `main`, or point GitHub Pages at this branch (Settings → Pages → Branch).

## Run locally

```bash
python3 -m http.server 8765
```
