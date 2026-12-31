# January 2027: work with others, first notes

The January step under "Alongside: work with others" in the [first-quarter plan](../plans/2027-q1-experiments.md): read 211 Counts for Mon County and Open Referral's collaboration toolkit, and write one page. That page has two parts: what 211 hears that Google doesn't show us, and which parts of the toolkit fit a one-person project. Issue: #2525. Written 2026-12-29 from public pages only. Nobody was contacted.

## Part 1: what 211 callers ask for (not read yet)

**Blocked for automated reads on 2026-12-29.** West Virginia 211's data page (https://wv211.org/data) answered "429 Too Many Requests" twice, a minute apart. The 211 Counts site (https://wv.211counts.org/) answers its robots.txt with a 403, so under our rule ([automated reads](../operations/automated-reads.md)) nothing on it was read.

**What a person can do instead (about 10 minutes, in a browser):** open 211 Counts for West Virginia, filter to Monongalia County, set the last 12 months, and copy the top 10 need categories with their counts into the table below. Counts only, no caller details. This is reading a public page, not contacting anyone.

| Need category (211 Counts) | Requests, last 12 months | Do we have a page for it? |
|---|---|---|
| | | |

**The comparison with searches** waits for David's Search Console reading (about January 4, [reading sheet](../visibility/2027-01-real-searches.md)). Once both are in, list the needs 211 hears often that do not show up in our searches. Those are people who call and never search, and our pages may not reach them at all.

## Part 2: Open Referral's Resource Data Collaboration Toolkit

**What it is.** Open Referral published the toolkit on January 21, 2026 ([announcement](https://openreferral.org/introducing-open-referrals-data-collaboration-toolkit/), read 2026-12-29). The [overview](https://docs.google.com/document/d/11GMJ3IULa9riEjs94yvfP3pz52tm2ASBFcvuw9-SaPo/edit) has three parts: partnership tools, "data management policies and protocols", and technical tools. The announcement says the materials "are still in draft form". It was first tried with Washington Communities for Children, whose [pilot report](https://docs.google.com/document/d/1hrlDIfQAIZ32krdJ3LQk0Kg8vVSmAAn4XsgJIyuEGdM/edit) covers four small, rural regions from January to July 2025. The toolkit is free and licensed CC BY-SA 4.0.

**The main idea.** The pilot report says the goal is to move past "the long-persisting, never-succeeding strategy of building 'one website to rule them all'". Instead, local and statewide directories trade records. Local groups know local services, and the state's directories already keep the statewide ones.

### What fits a one-person project

| Toolkit part | Fit | Why, and what we already have |
|---|---|---|
| **Verification protocols** ("a reliable and consistent process for resource data maintenance over time") | **Fits best** | This is the part we are strongest in: a source and a checked date on every fact, a rolling re-check ([#2303](https://github.com/david-shortman/mon-county-community-hub/issues/2303)), a blind second check ([second check](../playbook/second-check.md)) and public corrections. February's step, our upkeep method on one page, is our version of this protocol. Reading theirs first could help us match their words. |
| **Data quality issue tracker** ("track data quality issues and collaboratively resolve them") | **Fits** | We already do this with GitHub issues labeled `needs-verification`. It is public, free, and anyone can see what is open. |
| **Style guide** (from Inform USA standards) | **Partly** | Our [writing rules](../playbook/writing-rules.md) cover plain language and neutral wording. Theirs covers how to name and describe a service in a directory. A few rules could carry over, such as how to write eligibility. |
| **Inclusion/exclusion policy** | **Partly** | Our charter and source rules decide what goes on the site, but not in one short list. Writing one would help another town copy our method. |
| **Flat-file spreadsheet template** and **HSDS** (the data standard) | **Fits, already built** | We publish our listings in HSDS form at `/api/v1/hsds/` (checked by `site/scripts/check-hsds.mjs`). A one-page note on how to load our file into their spreadsheet template would make an exchange easy. |
| **Silobuster / Record Matcher** (compare two directories) | **Later** | Useful once there is a second directory to compare with, for example West Virginia 211 or TheLink ([landscape](../playbook/landscape.md)). Comparing needs their data, and asking for it is David's call. |
| **Partnership guiding questions, agreement templates, position descriptions, collaboration survey** | **Not now** | These are for groups of organizations with staff. With one person and AI sessions, there is no one to sign an agreement with yet. They become useful in April if a group says yes. |
| **Resource navigator website (Connect211) and Airtable template** | **No** | We already have a site. Switching tools would cost time and add an account. |

### What this means for February and March

- **February (write our upkeep method on one page):** borrow the toolkit's names for the parts ("verification protocol", "issue tracker", "style guide") so a group that already knows Open Referral can follow it. Read their verification protocol template first, if it can be read without signing in.
- **March (offer it to one group):** an HSDS file plus our upkeep page is something we can hand over. The toolkit's agreement templates are there if a group ever wants something formal. Choosing the group and every message stay with David.

## Sources read

- Open Referral, "Introducing Open Referral's Data Collaboration Toolkit", January 21, 2026, https://openreferral.org/introducing-open-referrals-data-collaboration-toolkit/ (read 2026-12-29)
- Open Referral, "Resource Data Collaboration Toolkit: Overview", https://docs.google.com/document/d/11GMJ3IULa9riEjs94yvfP3pz52tm2ASBFcvuw9-SaPo/edit (read 2026-12-29, as a text export)
- Washington Communities for Children, "WCFC ECCS Phase 4 Report", https://docs.google.com/document/d/1hrlDIfQAIZ32krdJ3LQk0Kg8vVSmAAn4XsgJIyuEGdM/edit (read 2026-12-29, as a text export)
- West Virginia 211 data page, https://wv211.org/data (429 on 2026-12-29), and 211 Counts, https://wv.211counts.org/ (robots.txt 403 on 2026-12-29): not read
