# Project playbook

Proven practices from civic tech, open data, nonprofit work, evaluation, and fact-checking, boiled down to what this project should do. We build on what has worked elsewhere instead of inventing everything ourselves.

Every session should skim this page before picking work in the [daily loop](../CHARTER.md#how-claude-works-the-daily-loop). If a practice here conflicts with the [charter](../CHARTER.md) or [COORDINATION.md](../COORDINATION.md), those win.

## The 19 practices we adopt

**Build for residents**

1. **Start from a real resident question.** Every build begins with a question someone here would ask, recorded in the findability test. [Detail](civic-tech.md#start-with-real-resident-questions)
2. **Works on any phone, for everyone.** Meet WCAG 2.2 AA and design for small screens on a weak signal. [Detail](civic-tech.md#works-for-everyone-on-any-phone)
3. **Plan for who keeps it running.** Volunteer civic tech often dies when its makers leave, so open data and clear docs must outlast us. [Detail](civic-tech.md#plan-for-who-keeps-it-running)

**Open data**

4. **Publish listings in HSDS.** Keep YAML as the source, and also export Open Referral's shared format so other tools can reuse our listings. [Detail](open-data.md#publish-service-listings-in-hsds)
5. **Use open topic labels, not the 211 taxonomy.** The 211 taxonomy is copyrighted and licensed, so never copy its codes or terms. [Detail](open-data.md#use-open-topic-labels-not-the-211-taxonomy)
6. **License every export.** State CC BY 4.0 and the credit line, and never mix in data with stricter terms. [Detail](open-data.md#license-what-we-publish-every-time)

**Work alongside the community**

7. **Write down our theory of change.** Check each build against the assumptions it rests on. [Detail](community-practice.md#theory-of-change)
8. **Measure with Results-Based Accountability's three questions.** How much did we do (Use), how well (Findability), is anyone better off (Action and Recognition). [Detail](community-practice.md#results-based-accountability)
9. **Lead with assets.** Treat `content/orgs/` as a map of who already helps, before naming gaps. [Detail](community-practice.md#asset-based-community-development)
10. **Connect, don't compete.** Link out, credit by name, keep data open, and never fundraise against local groups. [Detail](community-practice.md#connect-dont-compete-the-directory-problem)

**Measure honestly**

11. **Claim contribution, not attribution.** Say "helped" or "contributed to," backed by evidence, never "caused." [Detail](measurement.md#claim-contribution-not-attribution)
12. **Write the measurement plan before shipping.** Commit what we will measure and what counts as success before the change goes live. [Detail](measurement.md#write-a-measurement-plan-before-a-change-ships)
13. **Report honestly.** Publish results that show no change, show raw counts, and report counts under 10 as "fewer than 10." Analytics stay cookieless and aggregate. [Detail](measurement.md#report-honestly-nulls-no-cherry-picking-small-numbers)

**Earn trust**

14. **Disclose AI, and never state a fact a source does not support.** Say plainly that AI writes the site. Every fact traces to a source the agent opened. [Detail](trust-and-ai.md#disclose-ai-involvement-in-plain-words), [sourcing rule](trust-and-ai.md#treat-ai-output-as-unchecked-until-sourced)
15. **Fix errors in the open.** Publish a corrections policy and put a "report a problem" link on every listing. [Detail](trust-and-ai.md#publish-a-corrections-policy-and-follow-it)

**Reach people through those they trust, and directly**

16. **Two front doors.** Make librarians, pantry staff, health workers, and 211 faster at their jobs, and let anyone find help on their own. Stay open to new ways of sharing information. [Detail](reaching-people.md#principles)
17. **Fresh, checked, and easy to pass on.** Show the checked date and let anyone print, text, or share a listing in one tap. [Detail](reaching-people.md#1-make-it-easy-to-pass-on)
18. **Say what happens next.** Every listing says what to bring, what the first call is like, and who can help, offered as a normal choice. [Detail](reaching-people.md#6-say-what-happens-next)
19. **Open any hour, no name needed, no judgment.** Everything works on a phone at 2 a.m. without an account, and the words make asking feel normal. [Detail](reaching-people.md#9-a-what-help-might-i-get-path-open-any-hour)

## The areas

| File | Covers |
|---|---|
| [checking-corrections.md](checking-corrections.md) | How a reported correction is checked before it changes a listing: confirm on a source, a separate source for new phone numbers and addresses, "still correct" stamps a date, hide risky items while checking |
| [civic-tech.md](civic-tech.md) | GOV.UK Service Standard, U.S. Digital Services Playbook, 18F methods, Code for America, Digital Public Goods Standard, accessibility |
| [open-data.md](open-data.md) | Open Referral HSDS, the 211 taxonomy, Open311, iCalendar, schema.org, West Virginia and county data portals, licensing |
| [community-practice.md](community-practice.md) | Theory of change, logic models, Results-Based Accountability, collective impact, asset-based community development, community-centered design, the directory problem |
| [measurement.md](measurement.md) | Contribution analysis, tracked links, partner numbers, baselines, measurement plans, ethical tests, privacy-respecting analytics, honest reporting |
| [trust-and-ai.md](trust-and-ai.md) | AI disclosure, sourcing rules, review of high-stakes information, corrections, reporting problems, transparency |
| [landscape.md](landscape.md) | Living map of peer projects putting AI to work for communities, including failures and shut-downs, with what we can adopt and how we could amplify each |
| [example-walkthroughs.md](example-walkthroughs.md) | Step-by-step walkthroughs about a clearly labeled made-up person, using real sourced programs: the rules and a checklist |
| [freshness-by-fact.md](freshness-by-fact.md) | How long each kind of fact stays fresh (hours 90 days, costs and who can get help 180, events read just before the day), and the Health check line that lists the re-reads due |
| [funder-lens-cities-deliver.md](funder-lens-cities-deliver.md) | What the Cities Deliver AI program funds, its seven principles mapped to our charter, lessons to adopt, and project directions for Mon County |
| [help-tone.md](help-tone.md) | Tone for help pages: self-serve first, offering a person as a normal choice, saying who qualifies, and no shame words, with before and after examples from our pages |
| [public-data-first.md](public-data-first.md) | Use public government pages and data first; West Virginia FOIA requests only as a rare backup that David decides, with where to look in Mon County |
| [reaching-people.md](reaching-people.md) | How the site reaches residents through trusted helpers and directly at any hour: warm handoffs, print and text, no-name and after-hours help, and what needs David's yes |
| [research-method.md](research-method.md) | From a resident's question to checked facts: list who would own the answer, search their sites first, broaden with set patterns, keep leads apart from facts, and log what was tried |
| [what-people-search-for.md](what-people-search-for.md) | What residents ask for help with, the words they search in, and what they need next, by topic, to shape landing pages |
| [where-people-are-online.md](where-people-are-online.md) | Showing up in search, AI assistants and local groups' own pages: what is already built (llms.txt, JSON-LD, the API, the MCP server, Pass it on, flyers) and the draft share kit for each guide |
| [second-check.md](second-check.md) | Running the blind second check on top-tier changes: the claim packet, a different session checks it, the verdict, and what blocks a merge |
| [writing-rules.md](writing-rules.md) | How we write about this place and the project: credit local news, no deficit or efficiency framing, no claims we can't show, keep who runs and funds it current |
| [reread-proof.md](reread-proof.md) | Proof of a re-read: a source's checked date moves only with a quote copied from the page, a call on that date, or a program read, and the check that warns when it is missing |
| [slanted-sources.md](slanted-sources.md) | Sources with their own interest (advocacy groups, businesses, campaigns): use them for facts about themselves, and an official or neutral source for rights, rules and other groups |
| [source-order.md](source-order.md) | Which source to trust for which fact: the owner first, then another office, then news, then directories, and what each tier may support |
| [when-news-is-enough.md](when-news-is-enough.md) | When a local news story is enough to publish without asking David: seven questions, how much each kind of fact needs, trusted outlets, wording and expiry |

## Keeping this current

- Each file ends with the date its sources were checked. Re-check sources every 6 months, the same rule as `content/`.
- Some source sites blocked our automated reader. Where we relied on search results for a page instead of reading it, the PR that added the file says so.
- To change a practice, open a PR that edits the detail file and this summary together.
