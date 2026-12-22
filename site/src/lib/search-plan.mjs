// How the site search turns what someone typed into Pagefind searches (#529).
// The search page (src/pages/search.astro) and the search test
// (scripts/search-test.mjs) both run this same code (#1286), so the test
// scores what residents really get, and a change here moves both.
//
// Pagefind only returns pages that have every word, and it has no spell
// check. So a full question ("how do I apply for food stamps") or one typo
// ("medicade") used to find nothing. The plan:
//   1. Fix common misspellings from SPELLING, and say so on the page.
//   2. Drop filler words ("how", "do", "I", "near", "Morgantown"...).
//   3. Swap words our pages say another way, from SAME ("rehab" -> "treatment").
//   4. Search what was typed, the plain words, and each word on its own.
//      Pages with more of the reader's words come first.
//   5. Helper and printout pages, and group pages whose name does not match,
//      go after the guides.
//   5b. A page whose "Also called" line has exactly what was typed (in our
//      pages' words or the reader's) goes first (#1676). In a question, place
//      words like "county" count when matching an entry.
//   6. For a few crisis words (CRISIS, PIN), put Mental health first, and
//      tell the page to show the 988 box (#1647).
//
// Everything here runs on the phone. Nothing is sent anywhere or saved.
//
// makeSearch must stay self-contained (no imports, no outside names except
// its arguments): the search page copies its source into an inline script
// with inlineSource().

// Misspellings and run-together words people type, and the word the pages use.
// Only add a fix when the right word is clear and the wrong one is not a word
// with its own meaning here. Sorted by the misspelling.
export const SPELLING = {
  attorny: 'attorney',
  ceritficate: 'certificate',
  certifcate: 'certificate',
  councel: 'council',
  counceling: 'counseling',
  dentsit: 'dentist',
  dentis: 'dentist',
  evicition: 'eviction',
  evition: 'eviction',
  foodstamps: 'food stamps',
  goverment: 'government',
  homless: 'homeless',
  lawer: 'lawyer',
  leap: 'lieap',
  liceap: 'lieap',
  liheap: 'lieap',
  liscense: 'license',
  lisence: 'license',
  licence: 'license',
  medicade: 'medicaid',
  medicaide: 'medicaid',
  medicair: 'medicare',
  medicar: 'medicare',
  narcain: 'narcan',
  narcon: 'narcan',
  pantrys: 'pantries',
  perscription: 'prescription',
  perscriptions: 'prescriptions',
  recyling: 'recycling',
  recylcing: 'recycling',
  registation: 'registration',
  sheltor: 'shelter',
  shleter: 'shelter',
  sucide: 'suicide',
  suicde: 'suicide',
  suiside: 'suicide',
  utlity: 'utility',
  utilty: 'utility',
  volenteer: 'volunteer',
  volunter: 'volunteer',
  wick: 'wic',
};

// Words people type that our pages say another way. Found in simulated
// walkthroughs (docs/reviews/2026-10-31-simulated-walkthroughs.md):
// "detox near me" found nothing, because no page has the word "detox".
export const SAME = {
  garbage: 'trash', rubbish: 'trash', daycare: 'child care', childcare: 'child care', babysitter: 'child care', babysitting: 'child care',
  rehab: 'treatment', detox: 'treatment', senior: 'older', seniors: 'older', elderly: 'older', toothache: 'dentist', tooth: 'dentist', teeth: 'dentist', dental: 'dentist',
  suicidal: 'suicide', vaccine: 'shot', vaccines: 'shots', vaccination: 'shots', ebt: 'snap', lawyer: 'legal', attorney: 'legal',
  obamacare: 'marketplace', groceries: 'food', grocery: 'food', homeless: 'shelter', evicted: 'eviction', evict: 'eviction',
};

// Words that only get in the way: every page is about Mon County, and
// Pagefind would demand that a page have "how" or "near" too.
export const FILLER = ('a an the and or of to for in on at by from with about my me i im we our you your it its this that is are was be ' +
  'can cant do does dont how what where when who why get got need want please help near find someone some any just really ' +
  'but have has had there should would could if so am been being go going their them they ' +
  'morgantown wv west virginia mon monongalia county').split(' ');

// Crisis words (#1647). When a search has one of these, the search page shows
// the same 911 and 988 box as the crisis line (CrisisLine.astro) above the
// results, and PIN below puts a named page first. Keep this list short: only
// words that clearly mean someone may be in danger now. Each is matched as
// whole words in what was typed, before misspellings are fixed, so a few
// common misspellings are listed too. Sorted, one place, nowhere else.
// SUICIDE is the part about suicide and self harm; CRISIS adds overdose.
const SUICIDE = [
  'end my life', 'ending my life', 'harm myself', 'hurt myself', 'kill myself', 'killing myself',
  'self harm', 'selfharm', 'sucide', 'suicde', 'suicidal', 'suicide', 'suiside', 'take my life',
  'wanna die', 'want to die',
];
// How people say it in a sentence, which a list of words misses ("i cant take
// it anymore" used to find the high school page). Each is a pattern matched on
// the typed words: lower case, no apostrophes, "can not" read as "cant".
// Lean toward showing help: a wrong match costs one extra box and one extra
// link, and a miss can cost far more. Look-alikes that must not match are in
// test/search-danger.test.mjs. Add a phrase there first, then here.
const SUICIDE_SAID = [
  '(cant|dont want to) (take|do|keep doing|deal with) (it|this|life|living) (anymore|any more|any longer|no more)',
  'cant (go on|keep going|keep living|do life)( anymore| like this| any longer|$)',
  '(dont|do not) (want|wanna)( to)? (live|be alive|exist|wake up|be here)( anymore| any more|$)',
  '(no|any) (reason|point) (to live|to go on|to keep going|in living|in going on|living|going on)',
  '(better off|be better) (dead|without me|if i was gone|if i were gone|if i wasnt here)',
  'wish i (was|were) (dead|gone|never born)', 'wish i wasnt (here|alive|born)', 'wish i (could )?(just )?(not wake up|never wake up|disappear)',
  '(tired of|sick of|done with) (living|being alive|life)( anymore|$)', '(give|giving|gave) up on life',
  '(thinking|thoughts|think) (about|of) (ending it|dying|death|hurting myself|killing myself)', 'end it all', '(going to|gonna|want to|wanna|ready to|about to) end it( tonight| today| now|$)',
  '(hes|shes|theyre|son|daughter|friend|husband|wife|brother|sister|mom|dad|kid) (is |keeps |was )?(talking|talks|talked|saying|says|said|threatening|threatened) (about |hes |shes |to |he |she |wants |want )*(dying|die|end it|ending it|(kill|killing|hurt|hurting|cutting) (him|her|them)sel(f|ves))',
  '(jump|jumping) off (the |a |that )?bridge', '(dont|cant) see (the |a |any )?point (in|of) (anything|it|life|living|going on|any of this)( anymore|$)', '(killed|shot|hung|hanged) (himself|herself|themselves|themself)',
  '(he|she|they|son|daughter|friend|husband|wife|boyfriend|girlfriend|ex|brother|sister|mom|dad) (said|says|told me|threatens|threatened) (that )?(he |she |they |hed |shed |theyd |hell |shell )?(would |will |is going to |gonna |to )?(kill|hurt) (himself|herself|themselves|themself)( |$)',
  '(cutting|cuts) (myself|himself|herself|themselves)', '(daughter|son|friend|sister|brother|kid|teenager|child) (is |has been |keeps |started )+(cutting|self harming)( again|$)',
];
const WHO = '(he|she|they|(my |the )?(ex|husband|wife|boyfriend|girlfriend|bf|gf|partner|spouse|fiance|stepdad|stepmom|dad|father|mom|mother|son|daughter|brother|sister|uncle|roommate|baby daddy|kids dad|man|old man)( husband| wife| boyfriend| girlfriend)?)';
const VIOLENCE_SAID = [
  WHO + ' (is |has |just |keeps |kept |always |was |been |started )*(hit|hits|hitting|beat|beats|beating|choked|chokes|choking|strangled|strangles|strangling|slapped|slaps|slapping|punched|punches|punching|shoved|shoves|pushes|pushed|grabbed|grabs|attacked|abuses|abused|abusing) (on )?(me|us|my kids|the kids|my son|my daughter|my mom|her|him)',
  // "kicked me off medicaid" and "my mom kicked me out" are not this.
  WHO + ' (is |has |just |keeps |kept |always |was |been |started )*(kicked|kicks|kicking) (me|us|my kids|the kids|my son|my daughter|my mom|her|him)(?! (out|off)( |$))',
  // "she hurt her back" is not this.
  WHO + ' (is |has |just |keeps |kept |always |was |been |started )*(hurt|hurts|hurting) (me|us|my kids|the kids|my son|my daughter|my mom|(her|him)(?! (back|knee|arm|leg|foot|ankle|hand|head|shoulder|hip|neck|wrist|finger|toe)( |$)))',
  // "threatened me with eviction" is not this.
  WHO + ' (is |has |just |keeps |kept |always |was |been |started )*(threatens|threatened|threatening) (me|us|my kids|the kids|my son|my daughter|my mom|her|him)(?! with (an |a |the )?(eviction|evicting|court|lawsuit|suing|shutoff|shutting|jail|fine|fines|collections|late|disconnect|cutting (off )?(my|our|the) (power|water|gas|lights|electric|service))( |$))',
  WHO + ' (is |keeps |keep |says |said |threatened |threatens )+(hell |shell |hes gonna |shes gonna |going to |gonna |to )*(kill|hurt) (me|us|the kids|my kids)',
  WHO + ' (wont|doesnt|never) let me (leave|go|out|see anyone|see my family|have my phone|have money|have any money)',
  '(afraid|scared|terrified) (of|for) (my |the |what )?(ex|husband|wife|boyfriend|girlfriend|bf|gf|partner|spouse|fiance|stepdad|stepmom|dad|father|mom|mother|him|her|he|she|my life|our lives)( |$)',
  '(afraid|scared|terrified) (to|of) (go|going|be|being) (back )?(home|at home)', '(not|dont feel|didnt feel|never feel) safe (at home|in my (own )?(home|house)|with (him|her|my))', 'unsafe at home',
  '(get|getting|got|run|running) away from (him|her|my (ex|husband|wife|boyfriend|girlfriend|partner|stepdad|dad|mom))',
  '(leave|leaving|left) (my )?(an )?(abusive|violent|abuser)( |$)', '(abusive|violent) (ex|husband|wife|boyfriend|girlfriend|partner|relationship|marriage|home|dad|mom|parent)',
  'being abused', 'is (it|this|that) (abuse|abusive)', '(he|she|they|someone|somebody|guy|man|boy|coworker|boss|friend|ex|husband|boyfriend) (just )?raped (me|her|him|my \\w+)', '(was|been|got|i was|she was|he was) (raped|molested|sexually assaulted|sexually abused)',
  '(forced|forces|forcing|made|makes|making) me (to )?(have sex|do things)( |$)', '(touched|touches|touching) me (and|when|without|at night|down)',
  '(is |keeps |kept )?(stalking|stalks) me', '(ex|husband|wife|boyfriend|girlfriend|bf|gf|partner|spouse|fiance) (just |has )*(bit|bites) (me|my \\w+)( |$)', WHO + ' (said|says|told me|tells me|swore) (that )?(he|she|they|hed|shed|theyd|hell|shell) (would |will |was going to |is going to |gonna )?(kill|hurt|shoot) (me|us|my kids|the kids|our kids|my son|my daughter)(?! an? )( |$)', '(landlord|neighbor|neighbour|boss|coworker|roommate|someone|somebody|guy|man) (said|says|told me|threatened to|swore) (that )?(he |she |they |hed |shed |theyd |hell |shell )?(would |will |is going to |gonna |to )?(kill|shoot|stab) (me|us)(?! an? )( |$)', '(ex|husband|wife|boyfriend|girlfriend|bf|gf|partner|spouse|fiance) (keeps |is )+(biting|hitting|hurting) (me|us)( |$)',
  WHO + ' (just |has )*(stabbed|stabs|shot|shot at|burned) (me|us|my kids|the kids|my son|my daughter|my mom)(?! (an? |the |over )?(\\w+ )?(email|text|message|look|note|link|dm))( |$)',
  WHO + ' (just |has )*(broke|fractured|busted) my (arm|leg|nose|jaw|rib|ribs|wrist|hand|finger|tooth|teeth|face|eye|collarbone)( |$)',
  '(pulled|pointed|pointing|held|holding|put) (a |the |his |her |their )?(gun|knife) (on|at|to) (me|us|my|her|him)( |$)', 'my pimp', 'rape',
];
const OVERDOSE_SAID = [
  '(took|taken|take|swallowed|ate|drank) (a )?(too many|too much|whole bottle|all|bunch of|lot of) ?(of )?(his |her |my |their |the )?(pills|meds|medicine|medication|tylenol|bleach|cleaner)',
  '(he|she|they|him|her|son|daughter|friend|husband|wife|boyfriend|girlfriend|mom|dad|brother|sister|baby|kid|roommate) (is |just |still )*(wont wake up|wont wake|isnt breathing|not breathing|stopped breathing|barely breathing|turning blue|passed out and wont wake up)',
  '(kid|son|daughter|baby|toddler|child|grandson|granddaughter|grandbaby|niece|nephew|boy|girl) (just |has |mightve |may have |might have )*(swallowed|ate|drank|got into) (\\w+ ){0,3}(pill|pills|medicine|meds|bleach|cleaner|battery|batteries|detergent|antifreeze|poison|gummies|edibles)',
  '(drank|swallowed) (some |a |the |a bottle of )?(antifreeze|bleach|poison|cleaner|detergent)( |$)',
  'cant (wake|get) (him|her|them|my (son|daughter|friend|husband|wife|boyfriend|girlfriend|mom|dad|brother|sister)) (up|to wake up)',
];
const OVERDOSE = ['overdose', 'overdosed', 'overdosing', 'od on', 'oded', 'oding'];
export const CRISIS = SUICIDE.concat(OVERDOSE);
export const CRISIS_SAID = SUICIDE_SAID.concat(VIOLENCE_SAID, OVERDOSE_SAID);

// Pins (#1647): for these words, this page goes first, ahead of the usual
// order. A new kind of rule, so keep it to crisis words and get David's yes
// before adding one (docs/operations/search-test.md). `search` is a word that
// always finds the page, so it can be pinned even when the typed words miss it.
// Overdose is not pinned: Drugs and alcohol (Narcan, overdose help) already
// comes first for it, and the 988 box still shows.
// `also`: the pages that fit next, shown right under it, ahead of
// chance matches like "Dentist or prescriptions". The other results stay below,
// under their own heading: every list here has false alarms ("i want to die at
// home hospice"), and those people still need their answer.
export const PIN = [
  // Violence first: someone can be both hurt and hopeless, and this page has
  // Quick exit, a hotline and 988.
  { page: '/life-events/leaving-an-unsafe-home/', search: 'unsafe home', words: [], said: VIOLENCE_SAID, hush: true, also: ['/protective-orders/', '/stay-tonight/'] },
  { page: '/drugs-and-alcohol/', search: 'narcan', words: OVERDOSE, said: OVERDOSE_SAID, also: ['/mental-health/'] },
  { page: '/mental-health/', search: 'mental health', words: SUICIDE, said: SUICIDE_SAID, also: ['/grief/', '/life-events/leaving-an-unsafe-home/', '/drugs-and-alcohol/'] },
];

// The search code, given the lists. Old-style JavaScript on purpose:
// it runs as is on older phones.
export function makeSearch(SPELLING, SAME, FILLER, CRISIS, PIN, SAID) {
  var WHOLE_WEIGHT = 0.3;
  function own(map, w) { return Object.prototype.hasOwnProperty.call(map, w) ? map[w] : null; }
  // The typed words, lower case, without apostrophes.
  function raw(q) {
    return String(q || '').toLowerCase().replace(/[’']/g, '').replace(/\bday care\b/g, 'daycare').match(/[a-z0-9]+/g) || [];
  }
  // The typed words with misspellings fixed.
  function words(q) {
    var out = [];
    raw(q).forEach(function (w) { (own(SPELLING, w) || w).split(' ').forEach(function (x) { out.push(x); }); });
    return out;
  }
  // The fixed words as one string, or '' when nothing was misspelled.
  function fixedText(q) {
    return raw(q).some(function (w) { return own(SPELLING, w); }) ? words(q).join(' ') : '';
  }
  // The words that carry the topic, in the words our pages use.
  function plain(q) {
    return words(q).filter(function (w) { return FILLER.indexOf(w) < 0; }).map(function (w) { return own(SAME, w) || w; }).join(' ');
  }
  // True when the typed words have one of `list`, or read like one of the
  // `said` patterns (CRISIS and CRISIS_SAID by default).
  function crisis(q, list, said) {
    var typed = ' ' + raw(q).join(' ') + ' ';
    if ((list || CRISIS).some(function (c) { return typed.indexOf(' ' + c + ' ') >= 0; })) return true;
    var line = typed.replace(/ (can not|cannot) /g, ' cant ').replace(/ do not /g, ' dont ').replace(/ will not /g, ' wont ').replace(/ is not /g, ' isnt ').replace(/ (cnt|cudnt|couldnt) /g, ' cant ').trim();
    return (list ? said || [] : SAID || []).some(function (p) { // A pattern may end in its own "( |$)". Looking ahead instead of taking the
      // space lets it match in the middle of a sentence, not only at the end.
      return new RegExp('(^| )(' + p.split('( |$)').join('(?= |$)') + ')( |$)').test(line); });
  }
  // The pin for these words, or null.
  function pinFor(q) {
    for (var i = 0; i < PIN.length; i++) if (crisis(q, PIN[i].words, PIN[i].said)) return PIN[i];
    return null;
  }
  // True when the words could put someone at risk if another person saw them in
  // the address bar or history. The search page then takes them out of both.
  function hush(q) { var p = pinFor(q); return !!(p && p.hush); }
  // The page a crisis search puts first, or null.
  function pinned(q) { var p = pinFor(q); return p ? p.page : null; }
  // The pages that fit right under it.
  function beside(q) { var p = pinFor(q); return (p && p.also) || []; }
  // True when a result's address is this page (with or without index.html).
  function isPage(d, page) {
    var u = String(d.url || '').split('#')[0].replace(/index\.html$/, '');
    return u.length >= page.length && u.slice(u.length - page.length) === page;
  }
  // Help-giver and printout pages, and the What help finder's answer pages,
  // repeat what the main pages say, and group profile pages crowd out the
  // guides that answer a question, so they go last.
  // A group page stays in place when its name has every word typed, so
  // searching a group by name still finds it first. `d` is a result's data.
  function later(d, q) {
    if (/\/(print|for\/helpers|help\/what-help\/[^/]+)\//.test(d.url)) return 1;
    if (!/\/groups\//.test(d.url)) return 0;
    var name = ' ' + raw((d.meta && d.meta.title) || '').join(' ') + ' ';
    var typed = words(q).filter(function (w) { return FILLER.indexOf(w) < 0; });
    return typed.length && typed.every(function (w) { return name.indexOf(' ' + w + ' ') >= 0; }) ? 0 : 1;
  }
  // True when the page's "Also called" words (the `also` meta, #1676) have
  // an entry that is exactly the topic words typed, in the reader's words or
  // in our pages' words. "free food" puts /help/food/ first.
  // A longer entry also counts when every one of its topic words was typed,
  // so "is there lead in my old house" matches "lead in an old house".
  // In a question of 4 or more words, an entry also counts when both read the
  // same with only small words dropped, keeping place words like "county":
  // "where do my county taxes go" matches "where county taxes go", while a
  // short "county taxes" keeps its usual order (#529, wave 20).
  // An entry that is word for word what was typed always counts, place words
  // and all, so "county commission" finds /who-decides/ (#1676).
  var PLACE = ['morgantown', 'wv', 'west', 'virginia', 'mon', 'monongalia', 'county'];
  function small(w) { return FILLER.indexOf(w) >= 0 && PLACE.indexOf(w) < 0; }
  function alsoHit(d, q) {
    var also = String((d.meta && d.meta.also) || '').toLowerCase();
    if (!also) return false;
    var mine = words(q).filter(function (w) { return FILLER.indexOf(w) < 0; }).join(' ');
    var ours = plain(q);
    var typed = (mine + ' ' + ours).split(' ');
    var asked = raw(q).length >= 4 ? words(q).filter(function (w) { return !small(w); }).join(' ') : '';
    var exact = raw(q).join(' ');
    return also.split(',').some(function (e) {
      var entry = raw(e).join(' ');
      if (!entry) return false;
      if (entry === mine || entry === ours || entry === exact) return true;
      if (asked) {
        var kept = raw(e).filter(function (w) { return !small(w); }).join(' ');
        if (kept.indexOf(' ') > 0 && kept === asked) return true;
      }
      var topic = raw(e).filter(function (w) { return FILLER.indexOf(w) < 0; });
      return topic.length >= 3 && topic.every(function (w) { return typed.indexOf(w) >= 0; });
    });
  }
  // The start of a word, long enough to stand for it: Pagefind matches word
  // forms ("taxes" finds "tax"), so a page's text is checked for this start.
  function stem(w) { return w.length <= 3 ? w : w.slice(0, Math.max(3, w.length - 3)); }
  // True when the page's text has the start of one of the reader's words.
  // Pagefind can match a nonsense word on a single letter ("xqzvv" found
  // "{ X .0200 }"); those pages have none of the words, so they drop (#2225).
  function hasWord(d, stems) {
    // No text to check (not loaded): keep the page.
    if (typeof d.content !== 'string') return true;
    var text = String(d.content || '').toLowerCase() + ' ' + String((d.meta && d.meta.title) || '').toLowerCase();
    return stems.some(function (s) { return text.indexOf(s) >= 0; });
  }
  // How many results' data to load and return. The page shows 10 at a time. Each
  // one is a download, so more than 20 would slow the first answer on a weak signal.
  var LOAD = 20;
  // Search with a loaded Pagefind module. Resolves to { items, total, some, fixed, crisis }:
  // up to 20 results' data in order (the page shows 10 at a time), `total`
  // the number of pages that matched, `some` when no page had every word (so
  // pages with some of them are shown), the fixed words if any, and whether
  // the words had a crisis word. A pinned page goes first.
  // Pages with more of the reader's words come first. Pagefind's own order
  // breaks ties, and a word a page has near the top of its results counts a bit more.
  function find(pf, q) {
    // Each word the reader typed, with the word our pages use for it.
    var units = words(q).filter(function (w, i, a) { return FILLER.indexOf(w) < 0 && a.indexOf(w) === i; })
      .map(function (w) { return own(SAME, w) ? [w, own(SAME, w)] : [w]; });
    var p = plain(q);
    var fixed = fixedText(q);
    // In a sentence (4 or more words), the whole thing as typed counts for
    // less than its topic words, so a page full of small words ("where",
    // "do", "I") does not win (#1676). Short searches like "WV WORKS" keep it.
    var whole = fixed || q;
    var sentence = raw(q).length >= 4 && p && p !== String(whole).toLowerCase().trim();
    var jobs = [{ q: whole, weight: sentence ? WHOLE_WEIGHT : 1 }];
    if (p && p !== String(q).toLowerCase().trim()) jobs.push({ q: p });
    if (units.length > 1 || (units[0] && units[0].length > 1)) {
      units.forEach(function (alts, u) { alts.forEach(function (w) { jobs.push({ q: w, unit: u }); }); });
    }
    var pin = pinFor(q);
    // The pinned page's own search finds it; it does not change any score.
    if (pin) jobs.push({ q: pin.search, pin: true });
    return Promise.all(jobs.map(function (j) { return pf.search(j.q); })).then(function (all) {
      var score = {}, has = {}, byId = {}, pinned = [];
      all.forEach(function (res, k) {
        var unit = jobs[k].unit;
        if (jobs[k].pin) { pinned = ((res && res.results) || []).slice(0, 5); return; }
        ((res && res.results) || []).forEach(function (r, i) {
          byId[r.id] = r;
          var near = 1 / (1 + i / 10);
          if (unit === undefined) { score[r.id] = (score[r.id] || 0) + near * (jobs[k].weight || 1); return; }
          has[r.id] = has[r.id] || {};
          var best = has[r.id][unit] || 0;
          if (1 + near / 2 > best) { score[r.id] = (score[r.id] || 0) + 1 + near / 2 - best; has[r.id][unit] = 1 + near / 2; }
        });
      });
      var ids = Object.keys(byId).sort(function (x, y) { return score[y] - score[x]; });
      var some = units.length > 1 && !ids.some(function (id) { return has[id] && Object.keys(has[id]).length === units.length; });
      var stems = [];
      units.forEach(function (alts) { alts.forEach(function (w) { String(w).split(' ').forEach(function (x) { if (x) stems.push(stem(x)); }); }); });
      return Promise.all([
        Promise.all(ids.slice(0, LOAD).map(function (id) { return byId[id].data(); })),
        Promise.all(pinned.map(function (r) { return r.data(); })),
      ]).then(function (got) {
        var loaded = got[0];
        var keep = loaded.map(function (d) { return !stems.length || hasWord(d, stems) || alsoHit(d, q); });
        var kept = loaded.filter(function (d, i) { return keep[i]; });
        // The count says how many pages have every word (all pages when some
        // is set, or when one word was typed). Pages past the ones loaded are
        // counted as Pagefind found them.
        var full = function (id) { return some || units.length <= 1 || (has[id] && Object.keys(has[id]).length === units.length); };
        var total = 0;
        ids.forEach(function (id, i) { if (full(id) && (i >= LOAD || keep[i])) total += 1; });
        var items = kept.map(function (d, i) { return { d: d, i: i }; })
          .sort(function (x, y) { return (alsoHit(y.d, q) - alsoHit(x.d, q)) || later(x.d, q) - later(y.d, q) || x.i - y.i; })
          .map(function (x) { return x.d; });
        if (pin) {
          var top = got[1].filter(function (d) { return isPage(d, pin.page); })[0];
          if (top) items = [top].concat(items.filter(function (d) { return !isPage(d, pin.page); }));
        }
        return { items: items.slice(0, LOAD), total: total, some: some, fixed: fixed, crisis: crisis(q) };
      });
    });
  }
  find.alsoHit = alsoHit;
  return { raw: raw, words: words, fixedText: fixedText, plain: plain, crisis: crisis, hush: hush, pinned: pinned, beside: beside, later: later, find: find };
}

export const { raw, words, fixedText, plain, crisis, hush, pinned, beside, later, find } = makeSearch(SPELLING, SAME, FILLER, CRISIS, PIN, CRISIS_SAID);
// For tests (#1676).
export const alsoHit = find.alsoHit;

// The search code for the search page's inline script: defines one global,
// SearchPlan, with the functions above.
export function inlineSource() {
  return 'var SearchPlan = (' + makeSearch.toString() + ')(' + JSON.stringify(SPELLING) + ', ' + JSON.stringify(SAME) + ', ' + JSON.stringify(FILLER) + ', ' + JSON.stringify(CRISIS) + ', ' + JSON.stringify(PIN) + ', ' + JSON.stringify(CRISIS_SAID) + ');\n';
}
