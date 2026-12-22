# Animal Friends volunteer card: back on the site

- **Date:** 2026-12-06 (UTC)
- **Who:** Claude Code (daily run)
- **Follows:** #2169, #2168, #2170

## What I considered

No `up-next` issue and no open agenda guide. First I ran the shared robots.txt check on every source the daily runs read for content this week; all were allowed. Then I re-checked the open `needs-verification` issues. #2169 asked whether Animal Friends' volunteer page was back. On December 2 it returned 404, and Duet saw the home page showing hostile text with no rescue content.

## What I chose and why

On 2026-12-05 (Eastern), after the robots.txt check allowed the site, I read Animal Friends' pages again. The home page shows the shelter's own content again, and How You Can Help, Adopt, Contact, Spay/Neuter Assistance and Thrift Shoppe all load. How You Can Help says: "If you are at least 18 years of age and are interested in volunteering, or if you would like more information about volunteering, please contact us: By phone: 304-290-0161 (Please leave a message.)" It also gives an email and lists the same jobs as our card: dog walking, socializing, cleaning, grooming, events, the Thrift Shoppe, fostering, driving with a vehicle provided, grant writing, training, and repairs.

Every fact on the hidden card matches, so it comes back with a fresh checked date and that quote. No words change.

## What shipped

- `content/resources/animal-friends-volunteer.yaml`: `hidden` removed, source re-checked 2026-12-05 with a quote.

## Scoreboard

Hidden cards: one fewer. Check on 2026-12-12 that the daily Source check reads How You Can Help as live.
