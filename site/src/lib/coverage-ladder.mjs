// The health coverage ladder (/coverage-by-income/, for David's request of
// 2026-12-09). Shared by the page (at build time) and the browser, so the
// table, the examples and the try-it tool always agree. Every number comes
// from content/facts/coverage/, which cites the official page for each one.
//
// This file only compares a monthly income with published limits. It never
// decides who qualifies: the words it returns say "may", "under the limit"
// and "close to the limit", and every result ends with the official place to
// apply. Only the agency decides (see the disclaimer on the page).

// Household sizes the ladder covers. The state's Medicaid chart stops at 4.
export const SIZES = [1, 2, 3, 4];

// How close counts as "close to the limit": within 10% over it. Income is
// counted in ways this page can't (MAGI), so near a line we say apply anyway.
export const NEAR = 0.1;

// The poverty guideline for a household, dollars a year.
export const guideline = (pov, size) => pov.base + pov.per_person * (size - 1);

// A percent of the guideline as dollars a year, rounded down.
export const pctYearly = (pov, size, pct) => Math.floor((guideline(pov, size) * pct) / 100);

// The limits table for each size, in dollars a year. Medicaid, pregnancy and
// WVCHIP use the state's printed figures; the Marketplace lines are percents
// of the federal guideline worked out here.
export function limitsFor(L, size) {
  return {
    medicaid: L.medicaid.yearly[size] ?? null,
    // The baby counts as a person (the state's rule), so a pregnant household
    // of N is checked against the limit for N + 1, the same as ladder() does.
    pregnancy: L.pregnancy.yearly[size + 1] ?? null,
    chip: L.chip.yearly[size] ?? null,
    silver: pctYearly(L.pov, size, L.market.silver_savings_upto),
    market: pctYearly(L.pov, size, L.market.upto),
    floor: pctYearly(L.pov, size, L.market.from),
  };
}

// A yearly figure as "about $X a month", rounded down to the dollar.
export const perMonth = (yearly) => Math.floor(yearly / 12);
export const dollars = (n) => '$' + Math.round(n).toLocaleString('en-US');

// Where a monthly income sits on the ladder. Returns plain-language steps,
// each { id, level: 'under' | 'near' | 'over', title, why }. `pregnant`
// counts the baby, so it adds 1 to the household (the state's rule).
export function ladder(L, { size, monthly, pregnant = false, kids = false }) {
  const yearly = Math.max(0, monthly) * 12;
  const out = [];
  const lim = limitsFor(L, size);
  const where = (limit) => (yearly <= limit ? 'under' : yearly <= limit * (1 + NEAR) ? 'near' : 'over');
  const m = (y) => dollars(perMonth(y));

  if (pregnant) {
    const n = Math.max(2, size + 1);
    const p = L.pregnancy.yearly[n];
    out.push(p
      ? { id: 'pregnancy', level: where(p), title: 'Medicaid for pregnancy', why: `The limit for ${n} people (counting the baby) is ${m(p)} a month.` }
      : { id: 'pregnancy', level: 'near', title: 'Medicaid for pregnancy', why: `The state's chart stops at 4 people, and the baby makes ${n}. Apply to find out.` });
  }
  const med = where(lim.medicaid);
  out.push({ id: 'medicaid', level: med, title: 'WV Medicaid for adults', why: `The limit for ${size} ${size === 1 ? 'person' : 'people'} is ${m(lim.medicaid)} a month.${med === 'over' ? ' The next step up is below.' : ''}` });
  if (med !== 'under') {
    const mk = where(lim.market);
    out.push({ id: 'market', level: mk, title: 'A HealthCare.gov plan with a tax credit', why: `Tax credits go up to ${m(lim.market)} a month for ${size} ${size === 1 ? 'person' : 'people'}.${mk === 'over' ? ' You can still buy a plan at full price, or look at a plan through work.' : ''}` });
    if (mk !== 'over' && yearly <= lim.silver) out.push({ id: 'silver', level: 'under', title: 'Lower deductibles on silver plans', why: `For income up to ${m(lim.silver)} a month.` });
  }
  if (kids && lim.chip) {
    out.push({ id: 'kids', level: where(lim.chip), title: 'Medicaid or WVCHIP for the children', why: `WVCHIP's highest plan goes up to ${m(lim.chip)} a month for ${size} people.` });
  }
  return out;
}

// The words for each level. Never "you qualify".
export const LEVEL_WORDS = {
  under: 'Under the limit. You may qualify.',
  near: 'Close to the limit. Apply anyway: the way income is counted can change the answer.',
  over: 'Over the published limit.',
};
