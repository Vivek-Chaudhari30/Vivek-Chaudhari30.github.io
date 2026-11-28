# vivek-chaudhari30.github.io

Personal portfolio of Vivek Chaudhari, live at **https://vivek-chaudhari30.github.io**. A text-first design: one serif column, a first-person bio, and date lists. Plain HTML and CSS, no build step; GitHub Pages serves `main` from the repo root.

The previous, card-and-demo design lives in git history at commit `3492c8f`.

## Structure

```
index.html          About: bio with inline links and a round portrait
projects.html       Research, systems, hackathons, and more builds, newest first
experience.html     Work, education, skills
open-source.html    Pull requests to other projects (snapshot as of Nov 2026)
style.css           All styles; light and dark follow the system, overridden by the header toggle
theme.js            Light/dark toggle, remembered in localStorage
404.html            Shown by GitHub Pages for any missing path (uses root-absolute URLs)
robots.txt          Points crawlers to the sitemap
sitemap.xml         The four pages; bump <lastmod> when content changes
images/             Portrait (vivek-face.jpg is cropped from vivek.jpg), favicon, og.jpg share image
html/*.html         Redirects from the old design's URLs (work, skills, about, contact)
```

All links are relative, so the pages work from any host or subfolder.

## Run locally

```bash
python3 -m http.server 8765
```
