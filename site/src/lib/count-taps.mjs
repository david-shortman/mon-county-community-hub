// Counts taps that mean someone is acting on what they found: a call, a text,
// directions, a calendar file, a group's website, print or share. The page
// view counter (GoatCounter, #1352) gets one plain event, like
// "call-this-month": the kind of tap and the part of the site. Never the page,
// the listing, the number, the link, or anything typed or picked.
//
// Never counted: any page with the crisis strip (Base.astro leaves the script
// off), crisis lines, and domestic or sexual violence groups and listings
// wherever they show up. Base.astro passes those in `skip`.

export const KINDS = ['call', 'text', 'directions', 'calendar', 'website', 'print', 'share'];

// Crisis lines, digits only: 911, 988, the Crisis Text Line and HELP4WV.
export const CRISIS_NUMBERS = ['911', '988', '741741', '8444357498'];

// Runs in the browser, copied into the page as text: it can't use anything
// outside itself. Returns kindOf so tests can check it.
export function countTaps(win, area, skip) {
  var doc = win.document;
  var digits = function (s) { return s.replace(/[?&].*$/, '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); };
  var kindOf = function (el) {
    // A private listing's card: nothing in it counts.
    for (var c = el; c; c = c.parentElement) if (c.id && skip.ids.indexOf(c.id) > -1) return null;
    if (el.tagName === 'BUTTON') return el.matches('.pi-print, #print-steps') ? 'print' : el.matches('.share, .pi-share') ? 'share' : null;
    var href = el.getAttribute('href') || '';
    if (/^(tel|sms):/i.test(href)) {
      var n = digits(href);
      if (skip.numbers.indexOf(n) > -1) return null;
      return /^tel:/i.test(href) ? 'call' : n ? 'text' : 'share'; // sms: with no number is "text this to myself"
    }
    if (/^webcal:/i.test(href) || /\.ics$/i.test(el.pathname || '')) return 'calendar';
    if (!/^https?:$/.test(el.protocol) || el.host === win.location.host) return null;
    if (skip.hosts.some(function (h) { return el.hostname === h || el.hostname.slice(-h.length - 1) === '.' + h; })) return null;
    if (/(^|\.)google\.com$/.test(el.hostname) && el.pathname.indexOf('/maps') === 0) return 'directions';
    if (el.closest('.meta')) return null; // the source line under a card: checking us, not acting
    return 'website';
  };
  var send = function (kind) {
    var gc = win.goatcounter;
    if (!gc || !gc.url || !gc.filter || gc.filter()) return;
    var url = new URL(gc.url({ path: kind + '-' + area, title: kind + ', ' + area, referrer: '', event: true }));
    url.searchParams.delete('q'); // the counter adds the page's ?picks: not ours to send
    if (win.navigator.sendBeacon) win.navigator.sendBeacon(url.href);
  };
  var main = doc.getElementById('main');
  var onTap = function (e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var el = e.target.closest && e.target.closest('a[href], button');
    if (!el) return;
    // Counting must never get in the way of the tap itself.
    try { var kind = kindOf(el); if (kind) send(kind); } catch (err) {}
  };
  if (main) { main.addEventListener('click', onTap); main.addEventListener('auxclick', onTap); }
  return kindOf;
}

// What `skip` holds, from the records: listings marked private_trace (#555)
// and the groups that run a domestic or sexual violence service.
export function tapSkips(resources, orgs) {
  const priv = resources.filter((r) => r.private_trace === true);
  const safety = new Set(['rdvic']);
  const hosts = new Set(['rdvic.org', 'fris.org', 'thehotline.org', 'rainn.org']);
  const numbers = new Set([...CRISIS_NUMBERS, '8007997233', '8006564673']);
  const add = (n) => { const d = String(n ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, ''); if (d) numbers.add(d); };
  for (const r of priv) if (safety.has(r.org)) { add(r.contact?.phone); add(r.contact?.text); }
  for (const o of orgs) if (safety.has(o.slug)) add(o.phone);
  return { ids: priv.map((r) => r.slug), hosts: [...hosts], numbers: [...numbers] };
}

export const tapScript = (area, skip) => `(${countTaps.toString().replace(/^\s*\/\/.*$/gm, '').replace(/; \/\/ .*$/gm, ';')})(window,${JSON.stringify(area)},${JSON.stringify(skip)})`;
