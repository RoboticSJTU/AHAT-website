# AHAT — Website Design Spec

Every page on this site (the portal `index.html` and each `works/*.html` page) must follow these rules so that the site reads as one project.

## 1. Information architecture

- **`index.html` (overview).** Keep it short. It has only three parts:
  1. Hero: project name plus a one-sentence goal.
  2. About: what AHAT is, why the goal is split into sub-problems, and a short list of challenges (Any task / Any house / Any robot).
  3. Timeline: one card per milestone. Each card has a venue/date, a short name, the full title, **one short "Problem solved" paragraph**, and buttons ("Read more" goes to the detail page; "Paper" is optional).
- **`works/<slug>.html` (detail page per milestone).** Self-contained, with this fixed order:
  1. Breadcrumb, tags, title, authors, affiliations, link buttons (paper, arXiv, any external/original project page, BibTeX)
  2. **"Where this fits in AHAT"** context box with the pipeline chips, current stage highlighted
  3. The problem, then a one-sentence TL;DR
  4. Method (numbered steps plus an optional figure)
  5. Results (3 headline stats plus a table)
  6. Citation (BibTeX with a copy button)
  7. Pager (previous / next milestone)
- Unreleased milestones use the same template, with the "coming soon" button and a `.note` box instead of method and results.

## 2. Visual language

| Token | Value |
| --- | --- |
| Background | `--paper #faf9f6`, alt `--paper-2 #f3f1ec`, cards `#fff` |
| Text | `--ink #1b1b1a`, `--ink-2 #44423e`, `--muted #7a776f` |
| Rules | `--rule #e4e1d9`, `--rule-strong #cfcbc0` |
| Accent (only one) | `--accent #c4532d` (terracotta) |
| Display font | Instrument Serif (titles, big numbers, TL;DR) |
| Body font | Inter |
| Labels | JetBrains Mono, uppercase, letter-spaced |

Principles: generous whitespace, thin 1px rules instead of shadows, a single accent colour, no gradients, no dark hero blocks. Reading pages use the 720px column (`.wrap-read`).

## 3. Adding a new milestone

1. Copy `works/tgpo.html` to `works/<slug>.html` and replace the content. Keep the section order.
2. Update the pipeline chips in the context box so the new stage has the `.here` class.
3. Add an `<li class="tl-item">` to the timeline in `index.html`. Add `is-upcoming` if the work is unpublished.
4. Update the pager links on the neighbouring pages.
