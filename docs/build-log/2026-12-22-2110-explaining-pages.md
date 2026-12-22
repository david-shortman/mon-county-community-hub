# New explaining pages

David picked version B from two mockups and asked for a step-by-step walkthrough. The decision is in `docs/decisions/`, and the rules, look and proof for each example are in [`docs/design/explaining-pages.md`](../design/explaining-pages.md).

## What shipped

- `/about/` rebuilt, `/how-it-works/` replaced by six plain steps, `/partners/` and `/hard-questions/` shortened, and new `/one-mistake/` and `/who-is-david/`.
- `/the-idea/` and `/how-we-check/` forward to the new pages. The technical details from the old How it works moved to [`docs/how-the-site-works.md`](../how-the-site-works.md).
- The first photo on the site, with a credit record and a test.
- The scroll story of the recycling listing came out. Its two tests now check the other scroll story, on When it gets decided.

## What I considered

- **Keeping the old pages and adding new ones.** That makes six overlapping pages into eight.
- **The new look everywhere.** Not asked for. It loads only on these pages.

Cost: $0.
