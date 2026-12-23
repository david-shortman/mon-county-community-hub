# The town look

David picked this look on December 22, 2026, from mockups they tried on their phone. It went on the home page, search and five answer pages first. The same day David said to put it on every page. The explaining pages use the same colors and heading font with their own layout ([`explaining-pages.md`](explaining-pages.md)).

## The idea

- **Home is the town itself:** a short photo of High Street, one line on what this is, one box to say what is going on, and plain rows.
- **An answer page is a neighbor's answer:** the answer first, then what to do now, then the rules that protect you, then the questions people ask.
- **Color means focus.** The deep teal block shows only where there is one thing to do now. One per page. Yellow is only for the buttons in it.

## Rules

- **Help stays high.** On a phone, the search box, 211, 911 and 988 are all on the home page's first screen.
- **Under 50 KB.** The home page and bill page load one heading font and use system text. The photo is a 440 px band of about 11 KB.
- **Never fold a shutoff or an emergency.** Folds are for questions that can wait. Every fold has a hint, and prints open.
- **Search:** a clear match gets the teal block with "Start here". A guess never does: outside a crisis search, the match must score 0.40 or more (`sureSay` in `say.mjs`). Words that sound like danger make the 911 and 988 line big, and put the pages that fit ahead of chance matches.
- **The photo comes from `content/photos.yaml`,** with its credit at the bottom of the page.

## Where it lives

Colors and fonts are the tokens in `site/src/layouts/Base.astro`. Layout and shapes are in `site/src/styles/press.css`, then headings, rows and the teal block in `town.css`. The home page's rows are in `content/home.yaml`. `npm run check-contrast` holds every text color to 7 to 1 in light and dark, on every build. Embeds copy the colors (`Embed.astro`).

## What came out with the old look

The sandstone background, Newsreader headings, quilt corners on cards, thick and thin double rules, square corners, and the quilt block on the 404 page. The 404 page has a "dead end" road sign. Link preview pictures (`share-cards.mjs`) changed to match on the same day.

## Making another answer page

1. Write the title as the answer, not the topic.
2. Put the one thing to do in `<section class="tn-ask">`, with `<a class="tn-go">` buttons.
3. Keep every fact, source and checked date. Move long parts into `Fold`, never urgent ones.
4. Keep the old section links (`id`s) working.
5. Get a second check, since most of these pages are high stakes.

## Not known yet

No resident has tried it on the live site. Nobody has tested it with a screen reader.
