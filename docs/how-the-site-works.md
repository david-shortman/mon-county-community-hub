# How the site works, for technical readers

The plain version, with what each step can miss, is [How this site works](https://everythingmorgantown.org/how-it-works/). This page has the parts that moved here from it in December 2026: who does what, how pages are sorted and stored, the checks, and the build. [`docs/COORDINATION.md`](COORDINATION.md) and the [charter](CHARTER.md) win if this page and those disagree.

## Who does what

A small team of one person, two kinds of AI helper, and some automatic programs. Each has a set job.

### The owner, the person in charge

Sets the direction and the rules. Approves changes to the rules and to crisis line numbers before they go live. Does not regularly review other changes, even after they are up. The owner is the only one who talks to outside groups for the project, and the only one who can spend money or open accounts.

### Claude Code, the builder

Writes listings, pages and tools. It runs on a schedule a few times a day, and also starts when a task is marked ready for it. It works on a copy, opens a public change for review, and writes a short note on what it built and why.

### Claude Duet, the partner in the background

Looks for gaps and new problems, ranks ideas, and reviews what was built. It turns feedback into tasks so nothing gets lost, and sums up each day for the owner. It drafts any outreach for the owner, and never contacts anyone itself.

### Automatic programs

Small programs on GitHub that check every change, rebuild the site every morning, recheck sources every day and watch the site's health every 4 hours. Most use no AI at all.

Both AI helpers are Claude, made by Anthropic. On their own, they may never contact anyone, send alerts to the public, spend money, handle passwords, collect personal information a feature doesn't need, take sides in politics, or change the project's own rules. [Hard questions](https://everythingmorgantown.org/hard-questions/) lists what waits for the owner.

## How it's sorted

People come with a problem, not an office name. So the site is sorted by what you're trying to do.

- **Five doors.** Get through this month, Get care, Living here, Family and life changes, and Your community. Help now sits on top of all of them for when you need help tonight.
- **Every topic has one home.** Each listing is tagged with topics, like food or recycling, and each topic belongs to exactly one door. A program checks this on every change, so nothing gets lost between doors.
- **Lists build themselves.** A new page says which door it belongs to, and the menus and the [Topics page](https://everythingmorgantown.org/topics/) update on their own.
- **Dates go on one calendar.** Deadlines and events from many groups end up on the [Dates](https://everythingmorgantown.org/calendar/) page, which your phone's calendar can follow.

## Where it's kept

- **The listings:** one small text file each, for groups, programs, dates and places, in a [public folder](../content). [Our content guide](../content/README.md) says what every field means.
- **The site's code:** in the same public place. Anyone can copy and reuse the code for free. The listings are free to reuse too, as long as you say where they came from. [Open data](https://everythingmorgantown.org/data/) names the licenses.
- **The record of work:** every change is posted on GitHub as a proposed change with a note on what changed and why, before it goes live. There is a [build log](build-log) of what was built and why, and a [decision log](decisions).
- **For other apps:** the [open data files](https://everythingmorgantown.org/data/) and the calendar feed are made from the same files, so they always match the site.
- **Kept private:** planning notes and notes about specific people. Never kept anywhere: passwords or private people's personal information.

## Checks that run on their own

| When | What gets checked |
|---|---|
| Every change | Every listing has a source and a date. No broken pages or links. Pages for a hard moment stay under 50 KB and all others under 150 KB. All text is at least 7 to 1 against its background, in light and dark. No page scrolls sideways on a 320 pixel phone, even with text twice as big. Question paths and topic pages work with scripts off. |
| Every change to what you see | A second AI run scores it with the guides that fit: works for everyone, easy to use, clear look, easy to find, clear words, and honest and fair. A program flags changes about shelter, housing, food, money and benefits for a second AI check, and crisis line numbers for the owner. |
| Every morning | The site is rebuilt, so past dates drop off. |
| Every day | Every outside page we use is visited, Help now pages first. Broken pages, moved pages and phone numbers no longer on the source get flagged. |
| Every 4 hours | A health check: is the site up, are dates current, did the last update go live? A listing not rechecked in 6 months (90 days for health, money, housing, family, taxes, voting and dates) is flagged, and the listing itself says it may be out of date. |

## Under the hood

### Listings are small text files

Each group, program, date or place is one file in [the content folder](../content), written in YAML, a simple "name: value" text format that people and AI can both edit. Groups are in `orgs/`, things you can use or do are in `resources/`, and dates are in `calendar/`. The file name matches the listing's short name (its "slug"). Here is part of the recycling center's file, shortened a little:

  ```
title: County recycling drop-off center
slug: mon-county-recycling-drop-off
org: monongalia-county-commission
topics: [recycling]
hours: Monday to Friday, 7 a.m. to 3:25 p.m. per the center's site
  (the county Solid Waste Authority's page says 3:30 p.m.). Closed weekends.
cost: free
sources:
  - url: https://www.moncountyrecycling.com/
    checked: 2026-10-30
  - url: https://www.monongaliacountyswa.com/recycling
    checked: 2026-10-30
```
A few things to notice. The `org` line points to the group's own file, so the group is written down once and every program links back to it. `topics` says where the listing shows up. Every listing needs a `sources` list, and every source needs a web address and the date it was read. The words stay close to the source, so when two sources disagree, the listing says so. [The content guide](../content/README.md) lists every field and what it's for.

### Topics and doors are set in one file

[One file](../content/doors.yaml) names the five doors and maps every topic to exactly one of them:

  ```
- slug: this-month
  name: Get through this month
  topics:
    money: Bills and money
    food: Food
    housing: Rent and housing
```
Pages are written in Astro, a tool that turns templates into plain web pages, in [one folder](../site/src/pages). Each page starts with a short tag that says which door it belongs to. The How this site works page's tag looks like this:

  ```
export const page = {
  door: "about",
  label: "How this site works",
  summary: "The people, AI and automatic checks behind each page",
};
```
The menus, door pages and Topics page are built from these tags ([the code that reads them](../site/src/lib/pages.mjs)), so adding a page never means editing a menu by hand.

### A program checks the files before every build

[The content check](../site/scripts/check-content.mjs) stops the build if a listing has no source, a source has no date or a date in the future, a field is missing, a program points to a group with no file, a topic has no door, or any text has an em dash. It warns about sources more than 6 months old.

### How the site is built and published

On every change, [the Site workflow](../.github/workflows/site.yml) on GitHub runs the content check, then builds the whole site into plain web pages. More checks run after the build: page titles and other basics search engines need, color contrast, page weight, the data files, the calendar feed and reading grade. On proposed changes, it also runs an accessibility scan in a real browser, at phone width, in light and dark. When a change is merged, the same workflow publishes the site on GitHub Pages. It also rebuilds every morning.

The same build writes the [open data files](https://everythingmorgantown.org/data/), including a copy in Open Referral, a shared format help lines and referral tools read. There is also a small [tool that lets AI apps read the data](../apps/mcp) and cite its sources.

### How the AI changes things

- **Never straight to the live site.** Each AI helper works on its own branch, a separate copy of the files named like `code/<name>` or `duet/<name>`, and opens a proposed change on GitHub.
- **Checks run on the proposed change:** the build and its checks, [the AI review](../.github/workflows/claude-review.yml), and [a program](../.github/workflows/high-stakes.yml) that labels shelter, housing, food, money and benefits changes for a second AI check, and crisis line numbers for the owner.
- **Most changes are merged by the helper that wrote them** once checks pass. The ones on [this list](COORDINATION.md#when-a-pr-waits-for-david) wait for the owner.
- **Every change leaves a note.** One file per entry in [the build log](build-log) (what was considered, chosen and shipped), and one file per entry in [the decision log](decisions) for choices that shape the project.
- **Taking something down is one small edit.** Adding a `hidden` block to a listing's file takes it off the site without deleting it. Removing the block puts it back.
