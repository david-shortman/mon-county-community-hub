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
  return { find: find };
}

// Puts sentence matches together with the word search (search-plan.mjs).
// `items` are its results, `hits` are makeSay().find(q). The numbers were chosen
// on the practice half of content/say/exam.yaml plus search-queries.yaml.
//   - A crisis search keeps the word search's order: the right page is pinned.
//   - Short searches ("trash", "food stamps") lean on the word search.
//   - A long sentence, or one no page has every word of, leans on the sentences.
//   - The word search's first result always stays in the top 3.
export function blendSay(q, found, hits) {
  if (found.crisis) return found.items;
  var n = (String(q).match(/[a-z0-9]+/gi) || []).length;
  var a = n > 3 && (found.some || n >= 8) ? 0.1 : 0.3, w = n <= 3 ? 0.3 : 1;
  var route = function (d) { return String(d.url).split('#')[0].replace(/index\.html$/, ''); };
  var score = {}, by = {};
  found.items.forEach(function (d, i) { var r = route(d); if (!by[r]) by[r] = d; score[r] = (score[r] || 0) + a / (1 + i); });
  hits.forEach(function (h) { if (h.score < 0.12) return; var r = route(h); if (!by[r]) by[r] = h; score[r] = (score[r] || 0) + w * h.score; });
  var order = Object.keys(score).sort(function (x, y) { return score[y] - score[x]; });
  var first = found.items[0] && route(found.items[0]);
  if (first && order.indexOf(first) > 2) { order.splice(order.indexOf(first), 1); order.splice(2, 0, first); }
  return order.slice(0, 10).map(function (r) { return by[r]; });
}

// For the search page: the same code as an inline script.
export const inlineSay = () => 'var Say = { make: ' + makeSay.toString() + ', blend: ' + blendSay.toString() + ' };\n';
