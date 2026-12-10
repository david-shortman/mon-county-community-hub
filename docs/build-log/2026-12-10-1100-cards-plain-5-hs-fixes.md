# Round 5 plain language cards: second check fixes

**PR:** #1851. **When:** 2026-12-10, scheduled run.

## What changed

- Merged `main` into the branch.
- CFPB mortgage card: "Who it is for" now matches the CFPB page (missed a payment, or worried you will). The foreclosure notice sentence came off, with a correction entry.
- Weatherization card: the Westover office and 304-363-4367 stay. The checker read the agency's other site and did not find them, but the agency's Monongalia County office page states both. The source now carries that quote and a new checked date.
- RDVIC card: `cost: free` stays. The checker did not find it, but RDVIC's What We Do page says "Our services are confidential and free of charge." The source now carries that quote.
- Taken out of this PR and left as they are on `main`:
  - AARP Tax-Aide and WVU student emergency funds: their owner sites refuse our reader (403), so a person needs to read them (#2269).
  - Adult Protective Services: the new "If it is an emergency, call 911" line is safety advice, so that wording is David's call (#2270).
  - Lifeline: the rewrite said households qualify "in two ways", but USAC also lists a third path for survivors of domestic violence and related crimes. The card keeps its `main` wording, which makes no count.

## Why

Every live claim on a high-stakes card needs an owner page that says it. Where the checker missed a page that does say it, we added a quote instead of cutting a true fact.
