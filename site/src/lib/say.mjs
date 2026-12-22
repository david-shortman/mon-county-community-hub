// Sentence search: compares what someone typed with example sentences for each
// page (content/say/sentences.yaml). No AI and no network when it runs.
export function makeSay(data) {
  var NO = {}; 'a an the and or of to for in on at by from with my me i im we our you your it its this that is are was be do does am so just really but have has had there u ive id'.split(' ').forEach(function (w) { NO[w] = 1; });
  var norm = function (q) { return q.toLowerCase().replace(/[\u2019']/g, '').match(/[a-z0-9]+/g) || []; };
  var stem = function (w) { return w.length > 4 ? w.replace(/(ing|ies|ied|ed|es|s|ly)$/, function (m) { return m === 'ies' || m === 'ied' ? 'y' : ''; }) : w; };
  var chunks = function (x, o) { var z = '<' + x + '>'; if (x.length > 3) for (var j = 0; j + 4 <= z.length; j++) o.push('c:' + z.slice(j, j + 4)); };
  var feats = function (q) { var o = [], k = norm(q).filter(function (x) { return !NO[x]; }).map(stem); k.forEach(function (x, i) { o.push('w:' + x); if (i) o.push('p:' + k[i - 1] + ' ' + x); chunks(x, o); }); return o; };
  var W = { w: 1, p: 0.6, c: 0.35 }, docs = [], df = {};
  Object.keys(data.names).forEach(function (p) { (data.ex[p] || []).concat([data.names[p]]).forEach(function (s) { docs.push({ p: p, f: feats(s) }); }); });
  docs.forEach(function (d) { var s = {}; d.f.forEach(function (x) { if (!s[x]) { s[x] = 1; df[x] = (df[x] || 0) + 1; } }); });
  var vec = function (f) { var v = {}, n = 0, x; f.forEach(function (x) { v[x] = (v[x] || 0) + W[x[0]] * Math.log(1 + docs.length / ((df[x] || 0) + 0.5)); }); for (x in v) n += v[x] * v[x]; n = Math.sqrt(n) || 1; for (x in v) v[x] /= n; return v; };
  docs.forEach(function (d) { d.v = vec(d.f); });
  function find(q) { var v = vec(feats(q)), by = {}; docs.forEach(function (d) { var s = 0; for (var x in v) if (d.v[x]) s += v[x] * d.v[x]; (by[d.p] = by[d.p] || []).push(s); }); return Object.keys(by).map(function (p) { var a = by[p].sort(function (x, y) { return y - x; }); return { page: p, url: (data.base || '') + p, meta: { title: data.names[p] }, excerpt: (data.about || {})[p] || '', score: a[0] * 0.6 + (a[1] || 0) * 0.25 + (a[2] || 0) * 0.15 }; }).sort(function (x, y) { return y.score - x.score; }).slice(0, 5); }
  function page(p) { return { page: p, url: (data.base || '') + p, meta: { title: data.names[p] }, excerpt: (data.about || {})[p] || '' }; }
  return { find: find, page: page };
}

// Puts sentence matches together with the word search (search-plan.mjs).
// `items` are its results, `hits` are makeSay().find(q). The numbers were chosen
// on the practice half of content/say/exam.yaml plus search-queries.yaml.
//   - A crisis search keeps the word search's order: the right page is pinned.
//   - Short searches ("trash", "food stamps") lean on the word search.
//   - A long sentence, or one no page has every word of, leans on the sentences.
//   - The word search's first result always stays in the top 3.
export function blendSay(q, found, hits) {
  var top = found.items.slice(0, 10); // later ones wait behind "Show more results"
  if (found.crisis) return top;
  var n = (String(q).match(/[a-z0-9]+/gi) || []).length;
  var a = n > 3 && (found.some || n >= 8) ? 0.1 : 0.3, w = n <= 3 ? 0.3 : 1;
  var route = function (d) { return String(d.url).split('#')[0].replace(/index\.html$/, ''); };
  var score = {}, by = {};
  top.forEach(function (d, i) { var r = route(d); if (!by[r]) by[r] = d; score[r] = (score[r] || 0) + a / (1 + i); });
  hits.forEach(function (h) { if (h.score < 0.12) return; var r = route(h); if (!by[r]) by[r] = h; score[r] = (score[r] || 0) + w * h.score; });
  var order = Object.keys(score).sort(function (x, y) { return score[y] - score[x]; });
  var first = top[0] && route(top[0]);
  if (first && order.indexOf(first) > 2) { order.splice(order.indexOf(first), 1); order.splice(2, 0, first); }
  return order.slice(0, 10).map(function (r) { return by[r]; });
}

// What can be shown before the word search arrives, which takes 10 seconds or
// more on a weak signal. `pin` is the page a crisis search puts first, if any.
//   - A crisis search: that page, then the pages in `also` that fit with it.
//   - A sentence with one clear match: the closest pages.
//   - Otherwise nothing yet. When `late` says the person has waited a while, a
//     fairly good match shows even if a second page is close. A weak match never
//     does: a wrong page first is worse than a longer wait.
export function earlySay(q, hits, pin, page, late, also) {
  if (pin) return [pin].concat(also || []).map(page);
  var n = (String(q).match(/[a-z0-9]+/gi) || []).length;
  var near = hits.filter(function (h) { return h.score >= 0.12; }).slice(0, 3);
  var clear = n > 3 && hits[0] && hits[0].score >= 0.22 && hits[0].score - (hits[1] ? hits[1].score : 0) >= 0.06;
  return clear || (late && n > 1 && hits[0] && hits[0].score >= 0.25) ? near : [];
}

// Adds the full results under what is already on the screen, so nothing a
// person is reading or about to tap moves.
// Whether the first page has earned the big "Start here" block. A crisis search
// has. Anything else needs a strong match: at 0.40 and up every first page in
// the exam was right, while "my medicaid got cut off" once matched the SNAP page
// at 0.38. When unsure, a plain list.
export function sureSay(q, hits, pin) {
  if (pin) return true;
  var n = (String(q).match(/[a-z0-9]+/gi) || []).length;
  return !!(n > 3 && hits[0] && hits[0].score >= 0.4 && hits[0].score - (hits[1] ? hits[1].score : 0) >= 0.06);
}

export function addUnder(shown, items) {
  var route = function (d) { return String(d.url).split('#')[0].replace(/index\.html$/, ''); };
  var have = shown.map(route);
  return items.filter(function (d) { return have.indexOf(route(d)) < 0; }).slice(0, Math.max(0, 10 - shown.length));
}

// The word search's pages that are not on the screen yet, for "Show more results".
export function restOf(shown, items) {
  var route = function (d) { return String(d.url).split('#')[0].replace(/index\.html$/, ''); };
  var have = shown.map(route);
  return items.filter(function (d) { return have.indexOf(route(d)) < 0; });
}

// The line above the results. It only gives a number when every page on the
// screen came from the word search: pages found by sentence may not have the
// words at all. `found.total` is how many pages have every word typed (#2225).
export function countLine(typed, shown, found, early) {
  var route = function (d) { return String(d.url).split('#')[0].replace(/index\.html$/, ''); };
  var words = found.items.map(route);
  if (early || found.some || !found.total || shown.some(function (d) { return words.indexOf(route(d)) < 0; })) return 'These pages look closest to "' + typed + '".';
  if (found.total > shown.length) return 'Showing ' + shown.length + ' of ' + found.total + ' pages that match "' + typed + '".';
  return found.total + (found.total === 1 ? ' page matches "' : ' pages match "') + typed + '".' + (shown.length > found.total ? ' The rest have some of your words.' : '');
}

// For the search page: the same code as an inline script.
export const inlineSay = () => 'var Say = { make: ' + makeSay.toString() + ', blend: ' + blendSay.toString() + ', early: ' + earlySay.toString() + ', sure: ' + sureSay.toString() + ', under: ' + addUnder.toString() + ', rest: ' + restOf.toString() + ', count: ' + countLine.toString() + ' };\n';
