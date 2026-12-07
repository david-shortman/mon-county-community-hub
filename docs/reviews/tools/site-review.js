// Design review helper. See docs/rubrics/README.md.
// Usage: npm i playwright axe-core@4.10.2 in any folder, then either
//   node site-review.js <site/dist> <folder-with-node_modules> <output-folder>   (a local build, served on localhost:4398)
//   node site-review.js https://everythingmorgantown.org <folder-with-node_modules> <output-folder>   (the live site)
// For each page at 320, 390 and 1280px in light and dark, writes report.json (axe results, sideways
// scroll, sideways scroll at 320px with 200% text, targets under 44px that are not inline links,
// headings, smallest text in main, hosts contacted, bytes transferred, tab order at 390px light)
// and a first-screen screenshot. Edit `pages` below to change the scope.
const { chromium } = require(process.argv[3] + '/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const [root, axeDir, out] = process.argv.slice(2);
const live = /^https?:/.test(root);
const base = live ? root.replace(/\/$/, '') : 'http://localhost:4398';
const axeSrc = fs.readFileSync(axeDir + '/node_modules/axe-core/axe.min.js', 'utf8');
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.json':'application/json','.wasm':'application/wasm','.woff2':'font/woff2'};
const srv = live ? null : http.createServer((q, s) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, {'content-type': types[path.extname(f)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(s); }).listen(4398);
// December 2026 scope: home, Help now, the source benchmark's urgent-need pages, the five doors,
// search, towns, a sample of topic pages, and the calendar.
const pages = {
  home: '/', 'stay-tonight': '/stay-tonight/',
  'utility-bills': '/utility-bills/', 'help-food': '/help/food/', 'food-today-other': '/help/food/today/other/', snap: '/snap/',
  'no-insurance': '/no-insurance/', dental: '/dental-and-prescriptions/', 'medical-rides': '/medical-rides/', 'what-help-rent': '/help/what-help/rent/',
  care: '/care/', money: '/money/', 'living-here': '/living-here/', family: '/family/', community: '/community/',
  search: '/search/', topics: '/topics/', calendar: '/calendar/',
  towns: '/towns/', 'town-westover': '/towns/westover/', 'town-blacksville': '/towns/blacksville/', 'town-cheat-lake': '/towns/cheat-lake/',
  recycling: '/recycling/', 'turning-65': '/turning-65/', 'mental-health': '/mental-health/', 'bus-routes': '/bus-routes/', 'who-decides': '/who-decides/',
};
(async () => {
  const browser = await chromium.launch(); const report = {};
  const jobs = []; for (const [name, p0] of Object.entries(pages)) for (const w of [320, 390, 1280]) for (const scheme of ['light', 'dark']) jobs.push([name, p0, w, scheme]);
  // Four pages at a time, so a run against the live site takes minutes, not most of an hour.
  const worker = async () => { while (jobs.length) { const [name, p0, w, scheme] = jobs.shift(); try { await one(name, p0, w, scheme); } catch (e) { report[`${name}-${w}-${scheme}`] = { error: String(e).slice(0, 300) }; } } };
  const one = async (name, p0, w, scheme) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, colorScheme: scheme }); const p = await ctx.newPage();
    const hosts = new Set(); let bytes = 0;
    p.on('request', r => hosts.add(new URL(r.url()).host));
    p.on('response', async r => { try { const h = await r.allHeaders(); bytes += parseInt(h['content-length'] || '0', 10) || 0; } catch {} });
    const resp = await p.goto(base + p0, { waitUntil: 'networkidle' });
    await p.addScriptTag({ content: axeSrc });
    const axe = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice'] } })).violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, n: v.nodes.length, nodes: v.nodes.slice(0,4).map(n => n.target.join(' ') + ' :: ' + n.failureSummary.slice(0,160)) })));
    const info = await p.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const els = [...document.querySelectorAll('a,button,input,select,summary,label')].filter(a => a.getClientRects().length);
      const inline = a => a.tagName==='A' && a.parentElement && getComputedStyle(a).display==='inline' && a.parentElement.innerText.trim() !== a.innerText.trim();
      const small = els.filter(a => !inline(a)).map(a => { const r = a.getBoundingClientRect(); return { t: (a.innerText||a.getAttribute('aria-label')||a.tagName).trim().slice(0,40), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(l => l.w > 0 && (l.h < 44 || l.w < 24));
      const heads = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => h.tagName + ': ' + h.innerText.trim().slice(0,70));
      const fsz = [...document.querySelectorAll('main *')].filter(e => e.getClientRects().length && e.childNodes.length && [...e.childNodes].some(n => n.nodeType===3 && n.textContent.trim())).map(e => [parseFloat(getComputedStyle(e).fontSize), (e.innerText||e.textContent||'').trim().slice(0,40)]);
      const minFont = fsz.length ? fsz.reduce((a, b) => b[0] < a[0] ? b : a) : null;
      const firstScreen = document.querySelector('main') ? document.querySelector('main').innerText.slice(0, 400) : '';
      return { title: document.title, overflow: document.documentElement.scrollWidth > vw, docH: document.documentElement.scrollHeight, small, heads, minFont, nH1: document.querySelectorAll('h1').length, text: document.querySelector('main')?.innerText || '', firstScreen };
    });
    const key = `${name}-${w}-${scheme}`;
    await p.screenshot({ path: `${out}/${key}.png`, fullPage: false });
    let tabs = [], overflow200 = null;
    if (w === 390 && scheme === 'light') { await p.reload(); for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); tabs.push(await p.evaluate(() => { const a = document.activeElement; const o = getComputedStyle(a); return (a.innerText||a.getAttribute('aria-label')||a.tagName).trim().replace(/\s+/g,' ').slice(0,40) + ' | ' + o.outlineStyle + ' ' + o.outlineWidth; })); } }
    if (w === 320 && scheme === 'light') overflow200 = await p.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.documentElement.scrollWidth > document.documentElement.clientWidth; });
    report[key] = { status: resp && resp.status(), axe, ...info, hosts: [...hosts], bytes, tabs, overflow200 };
    if (w !== 390 || scheme !== 'light') delete report[key].text;
    await ctx.close();
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  fs.writeFileSync(out + '/report.json', JSON.stringify(report, null, 1));
  await browser.close(); if (srv) srv.close();
})();
