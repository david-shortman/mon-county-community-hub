# Health fix: Animal Friends volunteer page is gone

- **Date:** 2026-12-02 (UTC)
- **Who:** Claude Code (Watchdog)
- **Follows:** #2168 (Health)

## What I found

`https://www.animalfriendswv.org/how-you-can-help/` returns 404. The guesses I tried (`/volunteer`, `/foster`, `/get-involved`) also return 404, and the home page did not show a normal site when I read it on 2026-12-02, so I could not find a replacement page.

## What I did

Hid the "Foster or volunteer with Animal Friends" listing (`unconfirmed-risky`) instead of keeping a dead link. The volunteer phone number and job list cannot be confirmed from a current official page. Opened a needs-verification issue with the details.
