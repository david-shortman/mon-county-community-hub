// The 8 starting initiatives (docs/decisions/2026-11-24-0328-director-operating-model.md)
// and the rules that file an open issue or PR under one of them (switch-over step 4).
// Each initiative becomes a GitHub milestone with the same title.

export const INITIATIVES = [
  { key: 'found', title: 'Get found', goal: 'People who search for help find our answer pages' },
  { key: 'month', title: 'Getting through the month', goal: 'Plain, sourced help pages for housing, food, money, benefits and health care' },
  { key: 'facts', title: 'Fact checking', goal: 'Every fact on the site is confirmed on a current official page' },
  { key: 'partners', title: 'Partners and shared data', goal: 'Local groups use, link to or share data with the hub' },
  { key: 'voice', title: 'Public voice', goal: 'People understand what the project is and how it works' },
  { key: 'explore', title: 'Explore and tools', goal: 'People can browse, save and print what fits them' },
  { key: 'gov', title: 'Local government', goal: 'Residents can follow what their councils and commission decide' },
  { key: 'upkeep', title: 'Upkeep', goal: 'The pipeline stays healthy and cheap' },
];

// Items the decision's table names by number.
export const NAMED = {
  89: 'found', 1727: 'found',
  1868: 'month', 1871: 'month', 1876: 'month', 1948: 'month', 2005: 'month',
  165: 'facts', 1850: 'facts',
  23: 'partners', 24: 'partners', 26: 'partners', 922: 'partners', 1353: 'partners', 1937: 'partners',
  1811: 'voice', 1817: 'voice', 1825: 'voice', 1835: 'voice', 1841: 'voice', 1870: 'voice',
  2036: 'explore', 2037: 'explore', 2038: 'explore', 2039: 'explore', 2040: 'explore', 2041: 'explore',
  1899: 'explore', 1916: 'explore', 1370: 'explore',
  2084: 'gov',
  2050: 'upkeep', 2051: 'upkeep', 2052: 'upkeep', 2092: 'upkeep', 2093: 'upkeep',
};

// Checked in order; the first match wins. Each test gets { title, labels }.
export const RULES = [
  ['facts', ({ title, labels }) => labels.includes('needs-verification') || labels.includes('source-check') || /\b(re-read|take off|taken down|with proof)\b/i.test(title)],
  ['gov', ({ title }) => /\b(agenda|minutes|city council|county commission|commission|council|meeting record|board of education|planning|zoning|ordinance|levy|election|vote|voting)\b/i.test(title)],
  ['voice', ({ title }) => /\b(first post|blog|chronicle|dispatch|criticism|about (the|this) (project|site)|press|newsletter|how we work)\b/i.test(title)],
  ['found', ({ title }) => /\b(shorter titles|search|seo|findab|page titles?|descriptions?|www|sitemap|google|bing)\b/i.test(title)],
  ['partners', ({ title }) => /\b(partner|open data|share data|shared data|embed|widget|data feed|data-sharing)\b/i.test(title)],
  ['explore', ({ title }) => /\b(topics? page|interest chips|surprise me|explainers?|interactive|explorer|printouts?|print|printed|printable|town pages?|map|bus|mcp|save|saved|calendars?|filter|browse|spanish|translations?|translated|in your language|other languages)\b|^languages:/i.test(title)],
  ['month', ({ title }) => /\b(after you apply|after-you-apply|what happens next|getting online|lifeline|financial assistance|card fields|housing|rent|renter|eviction|landlord|snap|wic|food|pantry|pantries|meals?|medicaid|medicare|benefits?|money|tax|taxes|health care|healthcare|medical|utility|utilities|bills?|child care|shelter|unemployment|disability|aging|veterans?|mental health|drugs?|alcohol|insurance|prescriptions?|dental|pre-k|head start|jobs?|grants?|loans?|doctor|sick)\b/i.test(title)],
  ['upkeep', ({ title, labels }) => labels.includes('type:process') || /\b(checklist|triage|sprint|needs register|personas|feedback inbox|identity|rename|retro|scorecard|pipeline|check|checks|workflow|budget|build|test|tests|ci|lint|script|label|schema|loader|cleanup|rule|rules)\b/i.test(title)],
];

// The initiative key for one open item, or null when it is paused (hold: legal)
// or no rule matches (it then needs a person or a later run to sort it).
export function classify({ number, title = '', labels = [] }) {
  if (labels.includes('hold: legal')) return null;
  if (NAMED[number]) return NAMED[number];
  for (const [key, test] of RULES) if (test({ title, labels })) return key;
  return null;
}

export function byKey(key) {
  return INITIATIVES.find((i) => i.key === key);
}
