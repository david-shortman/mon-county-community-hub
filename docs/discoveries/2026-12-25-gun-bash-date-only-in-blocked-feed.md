# Cheat Lake VFD's Gun Bash date is only in a calendar feed robots may not read

- **Found:** 2026-12-24 (Eastern), during rolling re-check round 35 (#2303). Issue: #2468.
- **What we found:** The fire department's events page describes its yearly Gun Bash but gives no date. The date was in the department's public Google Calendar feed, which the page shows. Google's robots.txt asks robots not to read that feed, so a checker that follows robots rules cannot confirm the date.
- **Evidence:** https://www.cheatlakefire.org/events (read 2026-12-24) says "Annual Gun Bash *$ 30 per ticket*" with no date or time. The feed at calendar.google.com was refused by its robots.txt on 2026-12-24.
- **Why it matters:** People looking for the event on a page cannot find the day without the embedded calendar, and tools that follow robots rules cannot list it.
- **Who keeps it:** Cheat Lake Volunteer Fire Department.
- **Status:** open.
