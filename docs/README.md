# Portfolio site (Jekyll)

GitHub Pages builds this folder by itself (Settings → Pages → Deploy from a branch → `main`, folder `/docs`).
There is no build step to maintain: edit a file, push, and the site updates in a minute or two.

Live at `https://dmadegbola.me/`.

## Where things are

| To change | Edit |
|---|---|
| Name, headline, email, GitHub, LinkedIn, X | `_data/person.yml` |
| Jobs, education, hands-on IT | `_data/experience.yml` |
| Skills (About page) | `_data/skills.yml` |
| Project groups and their order | `_data/areas.yml` + one small page per group in `projects/` |
| Outside work | `_data/outside.yml` |
| Photos and their alt text | `_data/photos.yml` + files in `assets/photos/` |
| A project | one file in `_projects/` |
| A thought (article) | one file in `_posts/` |
| Colours, fonts, spacing | `assets/css/site.css` (tokens at the top) |
| Living background on Home and About | `_includes/art.html` (the scenes are drawn in `assets/js/art.js`) |

## Add a project

Copy a file in `_projects/` and change its front matter:

```yaml
---
title: Tree detection from LiDAR
area: remote-sensing        # an id from _data/areas.yml
status: Planned             # Complete, Live, In progress or Planned
order: 2                    # position inside its group
home_order: 5               # optional: show it on the home page, in this order
summary: One or two sentences for the Projects list.
short: One shorter sentence for the home page.
list_meta: Tools, shown muted after the summary
kind: Study project, course name   # label course work honestly
tools: Python, GeoPandas
when: "2027"
links:
  - label: Code on GitHub
    url: https://github.com/david-adegbola/...
---
```

The Projects page shows at most two projects per group, in `order`; a group with more gets an "All N →" link to its own page. Groups sit side by side in the order of `_data/areas.yml`: keep groups of the same size next to each other (two and two, then one and one) so the rows line up.

Then write the page in Markdown under these headings: `## Problem`, `## Data`, `## Method`, `## Results`, `## What I'd do next`. Leave out a heading you have nothing true to say under. Never invent numbers or results.

## Add a thought

Create `_posts/YYYY-MM-DD-short-title.md`:

```yaml
---
title: What a soil sample has to record
summary: One sentence for the list (optional).
---

Your text in Markdown…
```

The Thoughts link appears in the menu once the first post exists. A file in `_drafts/` is not published.

## Add a photo

Photos must have **all metadata removed** before they go in `assets/photos/` (phone photos carry GPS location).
Export as WebP, about 1800 px on the long side, then add an entry to `_data/photos.yml` with `file`, `alt`, `width`, `height`.

## Rules

One typeface (Hanken Grotesk, Regular and Bold), four sizes at most, one neutral and one accent, no dividers, no animation except the living background, which never sits behind text, no em dashes, plain copy, nothing invented.
