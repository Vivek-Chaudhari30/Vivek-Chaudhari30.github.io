# vivek-chaudhari30.github.io

Personal portfolio of Vivek Chaudhari, AI software engineer. Live at **https://vivek-chaudhari30.github.io**.

Plain HTML, CSS, and vanilla JS. No framework, no build step. GitHub Pages serves `main` from the repo root.

## Structure

```
index.html              Home: hero, profile, experience, impact, skills, demos, results, GitHub (open-source PRs + recent builds), education, contact
html/work.html          Experience and projects in detail (anchors: #context-labs, #avenues-ai, #toya, #blastr-ai, #pagedserve, #grpo-zero,
                        #research, #learn-to-remember, #robocurate-bench, #failure-driven, #hackathons, #blue-envelope,
                        #constant-buffers, #open-source, #more)
html/skills.html        Skills grouped by area
html/about.html         About
html/contact.html       Contact
assets/css/site.css     All styles (light and dark: follows the system, overridden by the header toggle)
assets/js/site.js       Theme toggle (saved in localStorage), mobile nav, reveal on scroll, headshot fallback, step-through demo engine
assets/icons/           Skill icons from Simple Icons (CC0), rendered as monochrome masks
images/                 VC monogram, favicon, Open Graph image, touch icon
```

## Interactive demos

The three demos on the home page (PagedServe, GRPO-Zero, Blastr AI) are defined in `assets/js/site.js`. Each demo is a list of step snapshots, and `render()` makes the stage match a snapshot, so Next, Replay, and jumping to any step all stay consistent. Demos autoplay once when scrolled into view, stop as soon as the visitor interacts, and never autoplay when `prefers-reduced-motion` is set.

## Keeping numbers honest

Every project number on the site comes from the project's own GitHub README. PagedServe shows correctness results only (44/44 golden cases, bit-identical logits, KV utilization) because its README publishes no performance numbers until a pinned-GPU sweep is committed. GRPO-Zero shows the full-test-set run from 2026-10-29 (42.76% → 47.16% pass@1, n = 1,319). The open-source PR list on the home and Work pages is a snapshot as of November 2026: update the status pills when PRs merge.

## Run locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Skill icons use root-relative paths, so serve from the repo root rather than opening the files directly.

## Placeholders

All placeholders are filled in.

- [x] **Resume**: every "View resume" button links to the Google Drive copy (https://drive.google.com/file/d/1iyHjNIlwNmhAfoFey6BszGlsNfRY1gGX/view?usp=sharing). To swap it, search the HTML for `drive.google.com`.
- [x] **LinkedIn**: https://www.linkedin.com/in/vivek-kirankumar-chaudhari/
- [x] **Headshot**: `images/vivek.jpg` (4:5 portrait, About page) and `images/vivek-face.jpg` (square crop, home profile card). If either is removed, a "VC" initials tile is shown instead.
