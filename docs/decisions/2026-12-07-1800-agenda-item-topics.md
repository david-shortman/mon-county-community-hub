# Neutral topic tags on agenda items

- **Date:** 2026-12-07
- **Decided by:** the 14-day rule in `docs/COORDINATION.md` ("Keeping David's queue small"). The November 23 decision list (#2091) recommended "yes, starting with neutral topic tags on agenda items", with no answer in 14 days, so that answer applied on December 7 (#2084). David can reverse it on #2084 at any time.
- **Decision:** an item in an agenda guide (`content/agendas/`), and an action in a minutes record (`content/minutes/`, added 2026-12-08), may carry `topics`: one or more ids from the fixed list below, kept in `TOPICS` in `site/src/lib/agendas.mjs`. `npm run check-content` rejects any other id. Each topic has a page, `/meetings/topics/<id>/`, that lists every tagged agenda item and recorded decision across all bodies by meeting date, and each tagged item or action links to it.
- **The list:**

  | Id | Label | Tag an item when its title, line or the agenda names |
  |---|---|---|
  | `budget-and-taxes` | Budget, taxes and fees | a budget, a budget revision, a levy, a tax, a fee or rate a body sets for itself, an audit, or a financial report |
  | `roads-and-transit` | Roads, sidewalks and transit | streets, sidewalks, traffic, parking, bridges, bus service, trails used for travel, or transportation plans |
  | `housing-and-land` | Housing, land and buildings | housing, land, lots, property a body owns, buys or sells, building demolition, or vacant and dilapidated buildings |
  | `zoning-and-planning` | Zoning and planning | a zoning map or text change, a variance, a conditional use, a subdivision or site plan, or a comprehensive plan |
  | `utilities` | Water, sewer and trash | water, sewer, stormwater, trash, recycling, or a utility's own rates and projects |
  | `parks` | Parks and recreation | parks, pools, rinks, recreation programs, or park property |
  | `public-safety` | Police, fire and emergencies | police, fire, emergency medical service, 911, or emergency management |
  | `health` | Health | public health, a health department program, or a health service |
  | `appointments` | Board appointments | naming people to boards and commissions |
  | `staff` | Staff and pay | hiring, staff positions, pay or benefits for a body's own staff |
  | `contracts` | Contracts and purchases | a contract, bid, agreement, grant award, purchase or lease, whatever it is for |

- **Rules:**
  1. **Only from the record's own words.** Tag an item only with a topic its title, its sub-items or its line (which comes from the agenda or packet) names. If the agenda gives no detail, the item gets no topic. Never guess what an item is about.
  2. **Procedural items get none.** Call to order, minutes, roll call, public comment with no subject, reports with no subject, adjournment.
  3. **Payments count as budget.** A requisition, bills to be paid, accounts payable or a tax district payment is `budget-and-taxes`, because it spends a body's own money. A Sheriff's office, police department or 9-1-1 hire is `staff` and `public-safety`.
  4. **As many as fit, no ranking.** A contract to repave a street is `contracts` and `roads-and-transit`. Topics are never ordered by importance, and no item is marked as more important than another.
  5. **The topic page counts and lists, in date order.** It may say how many items it lists. It never picks "what matters", sums up a trend, or says why something came up. That would be ranking, which the agenda guide rules forbid (rule 4 of [2026-10-31-2132](2026-10-31-2132-agenda-guide-neutrality.md)).
  6. **Labels describe a subject, not a side.** A new topic needs a label that someone on either side of an issue would accept, and a change to this file.
- **Why:** David asked for derived information from meetings, not just one meeting at a time (#2084): what is being discussed, and how items move across meetings. A fixed list, checked by the data check, keeps tags descriptive and the same across bodies, so "every item about water and sewer" can be read across the City, the County, MUB and the towns in one place.
- **Not decided here:** following one matter across meetings (step 3 of #2084), and any count or ranking beyond rule 4 (step 5, a question for David).
