# When a news story is enough to publish

Some useful facts show up in local news before, or instead of, an official page. This page says when agents may publish one without asking David, and how to word it. It adds to the [source order](source-order.md): an owner's page still comes first when it has the fact.

It comes from one case. In December 2026 the warming shelter opened, The Dominion Post reported it, and our page said "Not announced yet" for six more days while the question waited. David's answer was that the yes was obvious, and that we should write down why so the next one does not wait.

Cost: $0.

## What made it obvious

Ask these seven questions. They are the whole test.

1. **Who said it?** The story names a person who runs the thing, an official document, or a public meeting. "Sources say" and a story about another story do not count.
2. **Is the outlet trusted?** It is marked `trusted: true` in [`content/source-tiers.yaml`](../../content/source-tiers.yaml).
3. **Does anything else agree?** Another source that learned it on its own, or an official page that matches part of it (the same operator, place or phone). Two stories from one press release are one source.
4. **Does anything disagree?** Look for it on purpose. A conflict stops the publish.
5. **Is it still current?** The story is dated, and today falls inside the time it covers.
6. **Which mistake is worse?** Compare a person acting on it if it is wrong with a person never hearing it if it is right.
7. **Can a reader check?** There is a number or page to confirm with before they go.

## What each kind of fact needs

| If we are wrong, someone could | Examples | What is enough | Who decides |
|---|---|---|---|
| **Lose a little time** | An event, a new shop, a park reopening | One trusted outlet | The agent |
| **Miss help or make a hard trip** | Shelter or pantry hours, a warming center, a closing, a sign-up window | All seven questions pass, and question 3 has a real answer | The agent, after a [second check](second-check.md) |
| **Lose money, rights, health or safety** | Benefit rules and amounts, legal deadlines, voting, medical facts, crisis lines | News is never enough. Use the owner's or a government page | Not published on news |

Two limits hold for every row:

- **Phone numbers never come from news alone.** Use the number on the owner's page, or 211.
- **Nothing about a private person, an accusation or a crime** is published from news.

If a fact could fit two rows, use the lower one in the table.

## How to say it

- Say who reported it and when: "Reported by The Dominion Post on December 16, 2026."
- Say what we could not find: "We have not found the schedule on the shelter's own website."
- Say "reported", not "confirmed". Never turn a season schedule into "open tonight".
- Give the number to call before someone goes.
- Link the story. Use only the fact, never the story's wording beyond a short quote in the record.

## It has to expire

A fact that rests on news comes down, or changes to "not confirmed lately", when any of these happens:

- the dates in the story pass
- nobody has re-read the sources for 7 days (30 days for the first row)
- any source disagrees
- the owner publishes the fact, and then the owner's page replaces the news

## Trusted outlets

An outlet is `trusted: true` when it has its own reporters, puts names and dates on its stories, says how to reach the newsroom, and covers this area. It is about how the outlet works, never about its opinions. Opinion pieces, sponsored posts and press releases do not count, even from a trusted outlet.

An outlet earns or loses this by its record. When a fact we published from an outlet turns out wrong, add a dated line under `misses`. Two misses in 12 months, and `trusted` comes off until David decides.

## When it still goes to David

- An outlet that is not on the list
- A fact that passes six questions, where the seventh is a judgment call and waiting could hurt someone. Ask the same day, and say which question is open
- Anything on the narrow list in [`COORDINATION.md`](../COORDINATION.md)

## How we will know it works

Check on January 31, 2027:

- **Main measure:** how many days a fact that passed the test waited before it was on the site. The shelter waited 6 days. The goal is 1 or less.
- **Safety measure:** facts published this way that turned out wrong. The goal is 0. One is enough to review this page.

## Sources checked

This is a house rule, from David's direction on December 22, 2026. The outlet list is a starting point from the sites already named in `content/source-tiers.yaml`. No outlet's record of corrections was measured; the `misses` notes start that record.
