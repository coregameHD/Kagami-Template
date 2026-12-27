'use strict';

const $id = (id) => document.getElementById(id);

function insertAtCursor(el, text) {
  el.focus();
  el.setSelectionRange(el.selectionStart ?? el.value.length, el.selectionEnd ?? el.value.length);
  // execCommand keeps the native undo stack intact; direct .value writes wipe it.
  if (document.execCommand('insertText', false, text)) return;
  const start = el.selectionStart ?? el.value.length;
  const end = el.selectionEnd ?? el.value.length;
  el.value = el.value.slice(0, start) + text + el.value.slice(end);
  el.selectionStart = el.selectionEnd = start + text.length;
}

function flash(btn, msg) {
  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = msg;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 1500);
}

async function copyText(btn, text) {
  if (!text) {
    flash(btn, 'ยังไม่มีข้อความ');
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    flash(btn, 'คัดลอกแล้ว');
  } catch {
    flash(btn, 'คัดลอกไม่สำเร็จ');
  }
}

// Shared side nav: every page carries an empty <aside class="side-nav"></aside>,
// filled here so the nav lives in one place. Brand follows data-accent,
// active link follows the URL. Below 1280px the menu is a popover opened from
// the top bar (the browser handles Escape and outside clicks); on desktop the
// stylesheet lays the same panel out as part of the rail.
{
  const nav = document.querySelector('.side-nav');
  if (nav) {
    const brands = { vn: 'Visual Novel', nihongo: 'Nihongo', blog: 'Blog' };
    const brand = brands[document.documentElement.dataset.accent] || 'Template';
    const path = location.pathname.replace(/\/$/, '') || '/';
    // Two levels: three sections, all open on every load. Each can still be
    // folded by hand for the visit; nothing is remembered.
    const sections = [
      { name: 'Visual Novel', tools: [
        ['/visualnovel/japanese', 'Japanese', 'en'],
        ['/visualnovel/english', 'English', 'en'],
        ['/visualnovel/media', 'Media', 'en'],
      ] },
      { name: 'Nihongo', tools: [
        ['/nihongo', 'คำศัพท์'],
        ['/nihongo/katakana', 'คาตาคานะ'],
        ['/nihongo/yojijukugo', 'โยจิจุคุโกะ'],
        ['/nihongo/idioms', 'สุภาษิต-สำนวน'],
      ] },
      { name: 'Blog', tools: [
        ['/blog', 'Post Generator', 'en'],
        ['/blog/publish', 'Publish Guide', 'en'],
      ] },
    ];
    const section = (s) => {
      const links = s.tools.map(([href, label, lang = 'th']) => href === path
        ? `<a href="${href}" lang="${lang}" class="active" aria-current="page">${label}</a>`
        : `<a href="${href}" lang="${lang}">${label}</a>`).join('');
      return `
            <details class="nav-sec" open>
                <summary lang="en">${s.name}</summary>
                <div class="nav-tools">${links}</div>
            </details>`;
    };
    nav.innerHTML = `
        <a class="brand" href="/" lang="en"${path === '/' ? ' aria-current="page"' : ''}>Kagami <span>${brand}</span></a>
        <button class="nav-toggle" type="button" popovertarget="navPanel" lang="en" aria-label="Menu"><span class="ico ico-menu" aria-hidden="true"></span></button>
        <div class="nav-panel" id="navPanel" popover>
            <nav lang="en" aria-label="Tools">${sections.map(section).join('')}</nav>
            <div class="nav-foot">
                <div class="theme-switch" role="group" lang="en" aria-label="Theme">
                    <button type="button" data-theme-set="light">Light</button>
                    <button type="button" data-theme-set="dark">Dark</button>
                    <button type="button" data-theme-set="auto">Auto</button>
                </div>
            </div>
        </div>`;
    // Widening the window with the menu open would leave it floating over the rail.
    window.matchMedia('(min-width: 1280px)').addEventListener('change', () => {
      const panel = $id('navPanel');
      if (panel.matches(':popover-open')) panel.hidePopover();
    });
  }
}

// Theme switch: Light / Dark pin an override; Auto clears it and follows the system.
{
  const buttons = document.querySelectorAll('[data-theme-set]');
  if (buttons.length) {
    const root = document.documentElement;
    const sync = () => {
      const current = root.dataset.theme || 'auto';
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeSet === current)));
    };
    buttons.forEach((b) => b.addEventListener('click', () => {
      const next = b.dataset.themeSet;
      if (next === 'auto') {
        delete root.dataset.theme;
        localStorage.removeItem('theme');
      } else {
        root.dataset.theme = next;
        localStorage.theme = next;
      }
      sync();
    }));
    sync();
  }
}

// How long an autosaved draft is kept. Shared by the home directory and autosave.
const AUTOSAVE_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;

// Home directory: read each tool's autosave record (written by setupAutosave
// below) and show its age and first meaningful line on that tool's row.
// Fields listed in order of preference; the first non-empty one headlines.
// A record with none of them filled (only selects/checkboxes touched) is not a draft.
{
  const rows = document.querySelectorAll('.dir-row[data-draft]');
  if (rows.length) {
    const vocab = [['japanese-text', 'ja'], ['thai-text', 'th'], ['gametitle'], ['description', 'th']];
    const headlines = {
      '/visualnovel/japanese': [['editor', 'th']],
      '/visualnovel/english': [['editor', 'th']],
      '/visualnovel/media': [['editor', 'th']],
      '/nihongo': vocab,
      '/nihongo/katakana': vocab,
      '/nihongo/yojijukugo': [['japanese-text', 'ja'], ['meaning', 'th'], ['gametitle'], ['description', 'th']],
      '/nihongo/idioms': vocab,
      '/blog': [['title'], ['body']],
    };
    // VN drafts open on a 【NEWS】-style header line; the next line says more.
    const firstLine = (text) => {
      const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
      return lines.find((l) => !l.startsWith('【')) || lines[0] || '';
    };
    const ago = (ms) => {
      const min = Math.floor(ms / 60000);
      if (min < 1) return 'เมื่อสักครู่';
      if (min < 60) return `${min} นาทีที่แล้ว`;
      const hours = Math.floor(min / 60);
      if (hours < 24) return `${hours} ชม. ที่แล้ว`;
      const days = Math.floor(hours / 24);
      return `${days} วันที่แล้ว`;
    };
    const readRecord = (path) => {
      for (const key of [`draft:${path}`, `draft:${path}/`, `draft:${path}.html`]) {
        try {
          const record = JSON.parse(localStorage.getItem(key) || 'null');
          if (record && record.data && Date.now() - record.savedAt < AUTOSAVE_MAX_AGE_MS) return record;
        } catch { /* unreadable record: treat as no draft */ }
      }
      return null;
    };

    let open = 0;
    rows.forEach((row) => {
      const path = row.dataset.draft;
      const record = readRecord(path);
      if (!record) return;
      const filled = (headlines[path] || []).filter(([id]) => String(record.data[id] || '').trim());
      if (!filled.length) return;
      open += 1;
      row.classList.add('has-draft');
      const state = row.querySelector('.dir-state');
      const age = document.createElement('span');
      age.className = 'dir-age';
      age.textContent = ago(Date.now() - record.savedAt);
      // In its last day, say how long until the autosave expiry drops it.
      const leftMin = Math.ceil((AUTOSAVE_MAX_AGE_MS - (Date.now() - record.savedAt)) / 60000);
      if (leftMin <= 24 * 60) {
        const left = document.createElement('span');
        left.className = 'dir-left';
        left.textContent = leftMin < 60 ? `เหลือ ${leftMin} นาที` : `เหลือ ${Math.floor(leftMin / 60)} ชม.`;
        age.append(left);
      }
      // Headline from the first filled field; the next one (e.g. the Thai
      // meaning after the Japanese word) follows in muted text.
      const line = document.createElement('span');
      line.className = 'dir-line';
      filled.slice(0, 2).forEach(([id, lang], i) => {
        const part = document.createElement('span');
        if (i) part.className = 'dir-sub';
        part.textContent = firstLine(String(record.data[id]));
        if (lang) part.lang = lang;
        line.append(part);
      });
      line.title = [...line.children].map((el) => el.textContent).join(' · ');
      state.replaceChildren(age, line);
      row.querySelector('.dir-act').textContent = 'เขียนต่อ';
    });

    const status = $id('draftStatus');
    if (status) {
      status.textContent = open
        ? `มีร่างค้างอยู่ ${open} รายการ แต่ละร่างเก็บไว้ 3 วันหลังแก้ไขล่าสุด`
        : 'ไม่มีร่างค้างอยู่ ร่างใหม่จะเก็บไว้ 3 วันหลังแก้ไขล่าสุด';
    }
  }
}

// Copy draft on Ctrl/Cmd+Enter from anywhere on the page.
document.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
  const btn = $id('copyBtn');
  if (!btn) return;
  e.preventDefault();
  btn.click();
});

// Autosave: persist form field values per page so drafts survive reloads/tab closes.
// Fields without an id (e.g. checkboxes in a fieldset) key off their closest ancestor
// id plus their value, so unlabeled checkbox groups still round-trip.
const AUTOSAVE_KEY = `draft:${location.pathname}`;

function autosaveKeyFor(el) {
  if (el.id) return el.id;
  const parent = el.closest('[id]');
  return parent ? `${parent.id}:${el.value}` : null;
}

function autosaveFields() {
  return [...document.querySelectorAll('input, select, textarea')]
    .filter((el) => autosaveKeyFor(el));
}

function saveAutosave() {
  const data = {};
  autosaveFields().forEach((el) => {
    data[autosaveKeyFor(el)] = el.type === 'checkbox' || el.type === 'radio' ? el.checked : el.value;
  });
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
}

function clearAutosave() {
  localStorage.removeItem(AUTOSAVE_KEY);
}

function setupAutosave() {
  let saved = {};
  try {
    const record = JSON.parse(localStorage.getItem(AUTOSAVE_KEY) || 'null');
    if (record && Date.now() - record.savedAt < AUTOSAVE_MAX_AGE_MS) saved = record.data;
    else if (record) clearAutosave();
  } catch {
    saved = {};
  }
  const fields = autosaveFields().filter((el) => autosaveKeyFor(el) in saved);
  // Set every value first, then dispatch — so handlers that read a sibling
  // field (e.g. "if exam checked, copy the level select") see restored data.
  fields.forEach((el) => {
    const value = saved[autosaveKeyFor(el)];
    if (el.type === 'checkbox' || el.type === 'radio') el.checked = value;
    else el.value = value;
  });
  fields.forEach((el) => el.dispatchEvent(new Event('change')));

  autosaveFields().forEach((el) => {
    el.addEventListener('input', saveAutosave);
    el.addEventListener('change', saveAutosave);
  });
}

// Wire snippet buttons: data-snippet inserts its value into the target textarea.
// Full templates (.tpl) go through the VNDB lookup first, when the page has one,
// so they arrive filled with the fetched game; small snippets insert as they are.
function setupSnippets(editor, lookup) {
  document.querySelectorAll('[data-snippet]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      let text = btn.dataset.snippet;
      if (lookup && btn.matches('.tpl')) {
        btn.disabled = true;
        text = await lookup.fillTemplate(text);
        btn.disabled = false;
      }
      insertAtCursor(editor, text);
    });
  });
}

// VN editor pages share this Snippets card verbatim; each page carries an empty
// <div class="card snippets-card"></div> filled here, next to its own template card.
// data-snippet values are byte-exact template text (trailing spaces significant).
const SNIPPETS_CARD = `
                <div class="card-head"><h2>ข้อความสำเร็จรูป</h2></div>
                <div class="card-body">
                    <div class="pick-group" data-kind="NEWS">
                        <h3>หัวข้อ 【NEWS】</h3>
                        <div class="pick-grid">
                            <button class="pick" data-snippet="【NEWS】 ⇒ Announcements" title="【NEWS】 ⇒ Announcements"><span class="pick-name">ประกาศ</span><span class="pick-sub" lang="en">Announcements</span></button>
                            <button class="pick" data-snippet="【NEWS】 ⇒ Updates" title="【NEWS】 ⇒ Updates"><span class="pick-name">อัปเดต</span><span class="pick-sub" lang="en">Updates</span></button>
                        </div>
                    </div>
                    <div class="pick-group" data-kind="MEDIA">
                        <h3>หัวข้อ 【MEDIA】</h3>
                        <div class="pick-grid">
                            <button class="pick" data-snippet="【MEDIA】 ⇒ Illustration" title="【MEDIA】 ⇒ Illustration"><span class="pick-name">รูปวาด</span><span class="pick-sub" lang="en">Illustration</span></button>
                            <button class="pick" data-snippet="【MEDIA】 ⇒ Merchandise" title="【MEDIA】 ⇒ Merchandise"><span class="pick-name">สินค้า</span><span class="pick-sub" lang="en">Merchandise</span></button>
                            <button class="pick" data-snippet="【MEDIA】 ⇒ Music" title="【MEDIA】 ⇒ Music"><span class="pick-name">เพลง</span><span class="pick-sub" lang="en">Music</span></button>
                            <button class="pick" data-snippet="【MEDIA】 ⇒ Screenshots" title="【MEDIA】 ⇒ Screenshots"><span class="pick-name">ภาพประกอบ</span><span class="pick-sub" lang="en">Screenshots</span></button>
                        </div>
                    </div>
                    <h3>ลิงก์</h3>
                    <div class="pick-grid">
                            <button class="pick" data-snippet="🔗 Website ⋮ "><span class="pick-name">เว็บไซต์</span><span class="pick-sub" lang="en">Website</span></button>
                            <button class="pick" data-snippet="🔗 X (Twitter) ⋮ "><span class="pick-name">X (Twitter)</span></button>
                            <button class="pick" data-snippet="🔗 Youtube ⋮ "><span class="pick-name">Youtube</span></button>
                            <button class="pick" data-snippet="🔗 Steam ⋮ "><span class="pick-name">Steam</span></button>
                            <button class="pick" data-snippet="🔗 Source ⋮ "><span class="pick-name">แหล่งที่มา</span><span class="pick-sub" lang="en">Source</span></button>
                    </div>
                    <h3>อื่นๆ</h3>
                    <div class="pick-grid">
                        <button class="pick" data-snippet="📅 Release Date ⋮ {date}
"><span class="pick-name">วันที่จัดจำหน่าย</span><span class="pick-sub" lang="en">Release Date</span></button>
                        <button class="pick" data-snippet="————————————
* หมายเหตุ ⋮ "><span class="pick-name">หมายเหตุ</span><span class="pick-sub" lang="en">Note</span></button>
                    </div>
                </div>`;

// VNDB lookup card: paste a vndb.org link or a title, preview what VNDB has,
// then click a template to insert it already filled in. เติมข้อมูลลงร่าง does the
// same for placeholder words already sitting in the editor. Games fetched
// before are listed under เกมล่าสุด, one click to load again.
// `lang` ('ja' on the Japanese page, 'en' on the English one) picks which
// localized release — Steam link, publisher, exact release date — to pull.
const VNDB_CARD = `
                <div class="card-head"><h2><label for="vndbQuery">ค้นหาเกมจาก VNDB</label></h2></div>
                <div class="card-body">
                    <div class="lookup">
                        <input type="text" id="vndbQuery" placeholder="ลิงก์ VNDB หรือชื่อเกม">
                        <button class="btn-outline" id="vndbFetchBtn">ค้นหา</button>
                    </div>
                    <p class="vndb-status" id="vndbStatus" role="status">ค้นหาเกมก่อนเลือกเทมเพลต ข้อมูลเกมจะเติมให้ทันที</p>
                    <div class="rows" id="vndbCandidates" hidden></div>
                    <div id="vndbResult" hidden>
                        <button class="btn" id="vndbFillBtn">เติมข้อมูลลงร่าง</button>
                        <dl class="vndb-meta" id="vndbMeta"></dl>
                    </div>
                    <div id="vndbRecent" hidden>
                        <h3 id="vndbRecentHead">เกมล่าสุด</h3>
                        <div class="rows recent-list" id="vndbRecentList" role="group" aria-labelledby="vndbRecentHead"></div>
                    </div>
                </div>`;

const VNDB_LINK_WANTED = [
  ['Steam', 'steamUrl', (l) => l.name === 'steam'],
  ['Website', 'websiteUrl', (l) => l.name === 'website' || /official/i.test(l.label)],
  ['X (Twitter)', 'twitterUrl', (l) => l.name === 'twitter'],
  ['Youtube', 'youtubeUrl', (l) => l.name === 'youtube'],
];

// VNDB descriptions carry BBCode-ish markup ([url=...]text[/url], [spoiler],
// [b]/[i]) — drop the tags, keep the text.
function stripVndbMarkup(text) {
  if (!text) return '';
  return text
    .replace(/\[url=[^\]]*\]/gi, '')
    .replace(/\[\/?(url|b|i|u|spoiler|code|raw)\]/gi, '')
    .replace(/\r\n/g, '\n')
    .trim();
}

function vndbTitle(vn, lang) {
  const byLang = vn.titles.filter((t) => t.lang === lang);
  return byLang.find((t) => t.main) || byLang.find((t) => t.official) || byLang[0] || null;
}

// VNDB dates are ISO (YYYY-MM-DD); house format is DD/MM/YYYY. Leave
// anything else (a bare year, "TBA", null) alone rather than mangle it.
function formatVndbDate(date) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  return m ? `${m[3]}/${m[2]}/${m[1]}` : (date || '');
}

function vndbData(vn, release) {
  const jaTitle = vndbTitle(vn, 'ja');
  const enTitle = vndbTitle(vn, 'en');
  const links = {};
  VNDB_LINK_WANTED.forEach(([, key, match]) => {
    const hit = (release?.extlinks || []).find(match) || (vn.extlinks || []).find(match);
    if (hit) links[key] = hit.url;
  });
  const developer = (vn.developers || []).map((d) => d.name).join(', ');
  const publisher = release?.producers?.find((p) => p.publisher && !p.developer)
    || release?.producers?.find((p) => p.publisher);
  return {
    japanese: jaTitle ? jaTitle.title : '',
    romaji: jaTitle ? (jaTitle.latin || kanaToRomaji(jaTitle.title)) : '',
    englishtitle: enTitle ? enTitle.title : '',
    developer,
    publisher: publisher ? publisher.name : developer,
    date: formatVndbDate((release && release.released) || vn.released || ''),
    description: stripVndbMarkup(vn.description),
    links,
  };
}

// Steam price (THB) from /api/price — Steam's Thai store. Amounts get
// thousands separators and keep satang only when there are any (529, 1,299.50).
const formatBaht = (n) => n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

// Sale end as house-format DD/MM/YYYY: the last full day of the sale in Thai
// time. Steam sales end at 10:00 Pacific — about 01:00 the next morning in
// Thailand — so shift back 12h first, or "จนถึงวันที่" would name a day the
// sale is already over on.
function formatExpiry(iso) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() - 12 * 3600 * 1000);
  if (Number.isNaN(d.getTime())) return '';
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Bangkok', day: '2-digit', month: '2-digit', year: 'numeric',
  }).formatToParts(d).map((p) => [p.type, p.value]));
  return `${parts.day}/${parts.month}/${parts.year}`;
}

function describePrice(p) {
  if (!p) return '';
  const now = `฿${formatBaht(p.price)}`;
  if (!p.cut) return now;
  const until = p.expiry ? ` ถึง ${formatExpiry(p.expiry)}` : '';
  return `${now} (ลด ${p.cut}% จาก ฿${formatBaht(p.regular)}${until})`;
}

function steamAppId(url) {
  const m = /store\.steampowered\.com\/app\/(\d+)/i.exec(url || '');
  return m ? m[1] : null;
}

function textEl(tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  return el;
}

function renderVndbMeta(el, data) {
  const rows = [
    ['ชื่อญี่ปุ่น', data.japanese, 'ja'], ['โรมาจิ', data.romaji], ['ชื่ออังกฤษ', data.englishtitle],
    ['ผู้พัฒนา', data.developer], ['ผู้จัดจำหน่าย', data.publisher], ['วันวางจำหน่าย', data.date],
    ['ราคา Steam', data.priceNote || describePrice(data.price)],
  ].filter(([, v]) => v);
  el.replaceChildren(...rows.map(([k, v, lang]) => {
    const row = document.createElement('div');
    const value = textEl('dd', v);
    if (lang) value.lang = lang;
    row.append(textEl('dt', k), value);
    return row;
  }));
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Word-boundary replace of a bare placeholder (case-sensitive, so the
// capitalized "Date" in "Release Date" is left alone). A plain word and a
// braced {word} are treated as the same slot.
function fillPlaceholder(text, token, value) {
  if (!value) return text;
  const re = new RegExp(`\\{?\\b${escapeRe(token)}\\b\\}?`, 'g');
  return text.replace(re, value);
}

function fillVndbText(text, data) {
  // description goes last: it's free-form fetched prose and could otherwise
  // contain a stray word (e.g. "date") that the later replacements would
  // mistake for a placeholder.
  [['romaji', data.romaji], ['japanese', data.japanese], ['englishtitle', data.englishtitle],
    ['developer', data.developer], ['publisher', data.publisher], ['date', data.date],
    ['description', data.description]].forEach(([token, value]) => {
    text = fillPlaceholder(text, token, value);
  });

  // Empty "🔗 Label ⋮ " / "📅 Release Date ⋮ " slots (nothing typed after
  // them yet) get the matching value appended.
  VNDB_LINK_WANTED.forEach(([label, key]) => {
    const url = data.links[key];
    if (!url) return;
    text = text.replace(new RegExp(`(🔗 ${escapeRe(label)} ⋮ )(?=\\n|$)`, 'g'), `$1${url}`);
  });
  if (data.date) text = text.replace(/(📅 Release Date ⋮ )(?=\n|$)/g, `$1${data.date}`);

  // "💰 ราคา ⋮ price บาท (ลด  % จนถึงวันที่ discountdate)": full price drops
  // the sale clause; a sale with no known end drops just the date part.
  if (data.price) {
    const p = data.price;
    text = text.replace(/(💰 ราคา ⋮ )price บาท \(ลด {2}% จนถึงวันที่ discountdate\)/g, (_, head) => {
      if (!p.cut) return `${head}${formatBaht(p.price)} บาท`;
      const until = p.expiry ? ` จนถึงวันที่ ${formatExpiry(p.expiry)}` : '';
      return `${head}${formatBaht(p.price)} บาท (ลด ${p.cut} %${until})`;
    });
  }

  return text;
}

// Games fetched on either VN news page, newest first: [{ id, japanese, romaji, english }].
// Only names are kept; loading one fetches its details (and price) again.
const RECENT_GAMES_KEY = 'recentGames';
const RECENT_GAMES_MAX = 20;

function readRecentGames() {
  try {
    const games = JSON.parse(localStorage.getItem(RECENT_GAMES_KEY) || '[]');
    return Array.isArray(games) ? games : [];
  } catch {
    return [];
  }
}

function rememberGame(game) {
  const games = [game, ...readRecentGames().filter((g) => g.id !== game.id)].slice(0, RECENT_GAMES_MAX);
  localStorage.setItem(RECENT_GAMES_KEY, JSON.stringify(games));
}

// Fetch JSON from our own API. The message thrown is shown to the user as is:
// the API's own (Thai) error, or the fallback when there's no answer to read.
async function getJson(url, fallback) {
  let res;
  let body;
  try {
    res = await fetch(url);
    body = await res.json();
  } catch {
    throw new Error(fallback);
  }
  if (!res.ok) throw new Error(body.error || fallback);
  return body;
}

// Returns what the rest of the editor page needs: fillTemplate() and reset().
function setupVndbLookup(editor, lang) {
  const input = $id('vndbQuery');
  const fetchBtn = $id('vndbFetchBtn');
  const fillBtn = $id('vndbFillBtn');
  const candidatesEl = $id('vndbCandidates');
  const resultEl = $id('vndbResult');
  const metaEl = $id('vndbMeta');
  const statusEl = $id('vndbStatus');
  const recentEl = $id('vndbRecent');
  const recentListEl = $id('vndbRecentList');
  const idleStatus = statusEl.textContent;
  let current = null;
  let pricePending = null;
  let request = 0;

  // Drop the loaded game before anything new loads, so a template can never be
  // filled from a game that's no longer on screen. The number returned lets a
  // slow answer notice that a newer request has replaced it.
  function startRequest() {
    current = null;
    pricePending = null;
    candidatesEl.hidden = true;
    resultEl.hidden = true;
    request += 1;
    return request;
  }

  const setStatus = (msg) => { statusEl.textContent = msg; };

  async function loadDetail(id) {
    const mine = startRequest();
    setStatus('กำลังโหลด…');
    try {
      const body = await getJson(`/api/vndb?id=${id}&lang=${lang}`, 'ค้นหาไม่สำเร็จ');
      if (mine !== request) return;
      current = vndbData(body.vn, body.release);
      renderVndbMeta(metaEl, current);
      resultEl.hidden = false;
      setStatus('เทมเพลตที่เลือกจากนี้จะเติมข้อมูลเกมนี้ให้');
      rememberGame({
        id, japanese: current.japanese || body.vn.title, romaji: current.romaji, english: current.englishtitle,
      });
      renderRecent();
      if (lang === 'en') pricePending = loadPrice(current);
    } catch (err) {
      if (mine !== request) return;
      setStatus(err.message);
    }
  }

  // Today's Steam price in THB, fetched after the VNDB result is showing so
  // a slow or failing price lookup never holds up the rest of the draft.
  async function loadPrice(data) {
    const appid = steamAppId(data.links.steamUrl);
    if (!appid) return;
    data.priceNote = 'กำลังโหลดราคา…';
    renderVndbMeta(metaEl, data);
    try {
      data.price = await getJson(`/api/price?appid=${appid}`, 'ค้นหาราคาไม่สำเร็จ');
      data.priceNote = '';
    } catch (err) {
      data.priceNote = err.message;
    }
    if (current === data) renderVndbMeta(metaEl, data);
  }

  // The page's own language leads; romaji (or the original) sits under it.
  function renderRecent() {
    const games = readRecentGames();
    recentEl.hidden = !games.length;
    recentListEl.replaceChildren(...games.map((g) => {
      const english = lang === 'en' && g.english;
      const btn = textEl('button', '', 'pick');
      btn.type = 'button';
      btn.dataset.vndbId = g.id;
      const name = textEl('span', english || g.japanese, 'pick-name');
      if (!english) name.lang = 'ja';
      btn.append(name);
      if (g.romaji && g.romaji !== name.textContent) btn.append(textEl('span', g.romaji, 'pick-sub'));
      return btn;
    }));
  }

  function renderCandidates(results) {
    if (!results.length) {
      setStatus('ไม่พบเกมที่ตรงกัน');
      return;
    }
    candidatesEl.replaceChildren(...results.map((vn) => {
      const title = vndbTitle(vn, lang) || vndbTitle(vn, 'ja') || { title: vn.title };
      const btn = textEl('button', '', 'pick');
      btn.dataset.vndbId = vn.id;
      btn.append(textEl('span', title.title, 'pick-name'), textEl('span', vn.id, 'pick-sub'));
      return btn;
    }));
    candidatesEl.hidden = false;
    setStatus('');
  }

  candidatesEl.addEventListener('click', (e) => {
    const id = e.target.closest('[data-vndb-id]')?.dataset.vndbId;
    if (id) loadDetail(id);
  });

  recentListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-vndb-id]');
    if (!btn) return;
    input.value = btn.querySelector('.pick-name').textContent;
    input.dispatchEvent(new Event('input'));
    loadDetail(btn.dataset.vndbId);
  });

  fetchBtn.addEventListener('click', async () => {
    const query = input.value.trim();
    if (!query) { setStatus('วางลิงก์หรือพิมพ์ชื่อเกมก่อน'); return; }
    const idMatch = query.match(/vndb\.org\/v(\d+)/i) || query.match(/^v?(\d+)$/i);
    if (idMatch) { loadDetail(`v${idMatch[1]}`); return; }
    const mine = startRequest();
    setStatus('กำลังค้นหา…');
    try {
      const body = await getJson(`/api/vndb?search=${encodeURIComponent(query)}`, 'ค้นหาไม่สำเร็จ');
      if (mine !== request) return;
      if (body.results.length === 1) { loadDetail(body.results[0].id); return; }
      renderCandidates(body.results);
    } catch (err) {
      if (mine !== request) return;
      setStatus(err.message);
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.isComposing) fetchBtn.click();
  });

  fillBtn.addEventListener('click', () => {
    if (!current) return;
    editor.value = fillVndbText(editor.value, current);
    editor.dispatchEvent(new Event('input'));
  });

  renderRecent();

  return {
    // Template text with the loaded game's details in it, or untouched when no
    // game is loaded. A template with a price line gives a price that's still
    // loading a few seconds to arrive.
    async fillTemplate(text) {
      const data = current;
      if (!data) return text;
      if (pricePending && text.includes('💰')) {
        await Promise.race([pricePending, new Promise((done) => { setTimeout(done, 5000); })]);
      }
      return fillVndbText(text, data);
    },
    // ล้างร่าง starts a new post, so the next template comes in blank again.
    reset() {
      startRequest();
      input.value = '';
      setStatus(idleStatus);
    },
  };
}

// Template rows: the Thai name over the English one (data-en), full text on
// hover. Only the button's visible content changes; data-snippet stays byte-exact.
function labelTemplateRows() {
  document.querySelectorAll('.pane-templates .tpl[data-snippet]').forEach((btn) => {
    const span = (className, text, lang) => {
      const el = document.createElement('span');
      el.className = className;
      el.textContent = text;
      if (lang) el.lang = lang;
      return el;
    };
    const th = btn.textContent.trim();
    const { en } = btn.dataset;
    btn.replaceChildren(span('tpl-name', th), span('tpl-en', en, 'en'));
    btn.title = btn.dataset.snippet;
    btn.setAttribute('aria-label', `${th} (${en})`);
  });
}

// VN editor pages: templates | draft | tools columns, shared wiring.
// The editor pane is identical on every page, so it's injected here too;
// pages carry an empty <section class="pane pane-editor"></section>.
// `lang` ('ja'/'en') wires up the VNDB Lookup card for pages that carry one
// (an empty <div class="card vndb-card"></div>); omit it elsewhere.
function setupEditorPage(lang) {
  labelTemplateRows();
  document.querySelector('.snippets-card').innerHTML = SNIPPETS_CARD;
  const vndbCard = document.querySelector('.vndb-card');
  if (vndbCard) vndbCard.innerHTML = VNDB_CARD;
  // The Media page (no lookup) leads with its own headlines.
  else document.querySelector('[data-kind="NEWS"]').before(document.querySelector('[data-kind="MEDIA"]'));
  document.querySelector('.pane-editor').innerHTML = `
            <div class="pane-head">
                <h2><label for="editor">ร่างโพสต์</label></h2>
                <span class="char-count" id="charCount"></span>
            </div>
            <textarea id="editor" class="bare" spellcheck="false"></textarea>
            <div class="pane-foot">
                <button class="btn-quiet" id="clearBtn">ล้างร่าง</button>
                <button class="btn" id="copyBtn">คัดลอก</button>
            </div>`;
  const editor = $id('editor');
  const charCount = $id('charCount');
  const updateCount = () => { charCount.textContent = `${editor.value.length} ตัวอักษร`; };
  const lookup = vndbCard ? setupVndbLookup(editor, lang) : null;
  setupSnippets(editor, lookup);
  editor.addEventListener('input', updateCount);
  $id('copyBtn').addEventListener('click', () => copyText($id('copyBtn'), editor.value));
  $id('clearBtn').addEventListener('click', () => {
    if (confirm('ล้างร่างทั้งหมดหรือไม่')) {
      editor.value = '';
      editor.focus();
      lookup?.reset();
      clearAutosave();
      updateCount();
    }
  });
  setupAutosave();
  updateCount();
}

// Doc pages: button with data-copy-target="<pre id>" copies that block's text.
function setupCopyBlocks() {
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn, $id(btn.dataset.copyTarget).textContent));
  });
}

// Kana → Hepburn romaji. Katakana is folded to hiragana first, so one map
// covers both. Handles digraphs (きゃ), sokuon (っ, incl. っち → tchi) and
// the katakana long-vowel mark (ー repeats the previous vowel).
const KANA_ROMAJI = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo', しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo', みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo', ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  しぇ: 'she', ちぇ: 'che', じぇ: 'je', ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', とぅ: 'tu', どぅ: 'du', うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo', つぁ: 'tsa', つぇ: 'tse', つぉ: 'tso',
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゔ: 'vu',
};

function kanaToRomaji(kana) {
  // Fold katakana (30A1–30F6) onto hiragana; ー has no hiragana twin, keep it.
  const hira = kana.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  for (let i = 0; i < hira.length; i += 1) {
    if (hira[i] === 'っ') {
      const next = KANA_ROMAJI[hira.slice(i + 1, i + 3)] || KANA_ROMAJI[hira[i + 1]];
      if (next) out += next.startsWith('ch') ? 't' : next[0];
      continue;
    }
    if (hira[i] === 'ー') {
      out += out.slice(-1);
      continue;
    }
    const two = KANA_ROMAJI[hira.slice(i, i + 2)];
    if (two) {
      out += two;
      i += 1;
    } else {
      out += KANA_ROMAJI[hira[i]] || hira[i];
    }
  }
  return out;
}

// Jisho parts_of_speech → the Thai word-type checkbox values on vocab pages.
const POS_TO_WORD_TYPE = [
  [/^Noun/, 'คำนาม'],
  [/^Na-adjective/, 'คำคุณศัพท์ な'],
  [/^I-adjective/, 'คำคุณศัพท์ い'],
  [/^Godan verb/, 'คำกริยากลุ่ม 1'],
  [/^Ichidan verb/, 'คำกริยากลุ่ม 2'],
  [/^(Suru verb|Kuru verb)/, 'คำกริยากลุ่ม 3 (する)'],
  [/^Transitive verb/, 'สกรรมกริยา (他動詞)'],
  [/^Intransitive verb/, 'อกรรมกริยา (自動詞)'],
  [/^Adverb/, 'คำวิเศษณ์'],
  [/^Pre-noun adjectival/, 'คำขยายคำหลัก (連体詞)'],
];

// Lookup button: query Jisho (via /api/jisho proxy — jisho.org blocks browser
// CORS) and fill whichever of reading, romaji, origin, word types and JLPT level
// the page has.
function setupLookup() {
  const btn = $id('lookupBtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const query = $id('japanese-text').value.trim();
    if (!query) {
      flash(btn, 'พิมพ์คำก่อน');
      return;
    }
    btn.disabled = true;
    try {
      const res = await fetch(`/api/jisho?keyword=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error(res.status);
      const { data } = await res.json();
      // Prefer the entry that exactly matches what was typed over Jisho's
      // fuzzy first hit.
      const entry = data.find((d) => d.japanese.some((j) => j.word === query || j.reading === query)) || data[0];
      btn.disabled = false;
      if (!entry) {
        flash(btn, 'ไม่พบคำนี้');
        return;
      }

      const { word, reading } = entry.japanese[0];
      const romaji = $id('romaji-text');
      if (romaji && reading) romaji.value = kanaToRomaji(reading);
      const hiragana = $id('hiragana-text');
      if (hiragana && reading) hiragana.value = reading;
      // Jisho names a source word mostly for non-English loans; for English
      // ones the first definition is the source word.
      const origin = $id('origin-text');
      const sense = entry.senses[0];
      if (origin) origin.value = sense.source?.[0]?.word || sense.english_definitions[0];

      const pos = entry.senses.flatMap((s) => s.parts_of_speech);
      document.querySelectorAll('#word-types input').forEach((cb) => {
        const [re] = POS_TO_WORD_TYPE.find(([, value]) => value === cb.value) || [];
        cb.checked = !!re && pos.some((p) => re.test(p));
      });

      // Jisho tags a word with every JLPT list it appears in; the word's own
      // level is the easiest one (highest N).
      const n = Math.max(0, ...entry.jlpt.map((t) => +t.match(/\d+/)[0]));
      const nLevel = $id('n-level');
      if (nLevel) nLevel.value = n >= 1 && n <= 5 ? `N${n}` : 'None';

      // Kana-only entries can list several spellings; keep the one that was typed.
      const kana = entry.japanese.some((j) => j.reading === query) ? query : reading;
      $id('description').value = `${word ? `${word} (${reading})` : kana} หมายถึง `;

      nLevel?.dispatchEvent(new Event('change'));
      $id('japanese-text').dispatchEvent(new Event('input'));
    } catch {
      btn.disabled = false;
      flash(btn, 'ค้นหาไม่สำเร็จ');
    }
  });
}

// Nihongo vocab pages (คำศัพท์ / คาตาคานะ): identical Word Properties card,
// JLPT wiring, and post format — only the post title and the middle input differ.
// Page carries <div class="card" id="word-props"></div>; template text is
// byte-exact per PRODUCT.md, do not reword.
function setupVocabPage(title, midFieldId) {
  $id('word-props').innerHTML = `
                <div class="card-head"><h2>คุณสมบัติของคำ</h2></div>
                <div class="card-body stack">
                    <div class="field">
                        <span class="label" id="word-types-label">ประเภทของคำศัพท์</span>
                        <fieldset class="checks" id="word-types" aria-labelledby="word-types-label">
                            <label><input type="checkbox" value="คำนาม"> <span>คำนาม</span></label>
                            <label><input type="checkbox" value="คำคุณศัพท์ な"> <span>คำคุณศัพท์ <span lang="ja">な</span></span></label>
                            <label><input type="checkbox" value="คำคุณศัพท์ い"> <span>คำคุณศัพท์ <span lang="ja">い</span></span></label>
                            <label><input type="checkbox" value="คำกริยากลุ่ม 1"> <span>คำกริยากลุ่ม 1</span></label>
                            <label><input type="checkbox" value="คำกริยากลุ่ม 2"> <span>คำกริยากลุ่ม 2</span></label>
                            <label><input type="checkbox" value="คำกริยากลุ่ม 3 (する)"> <span>คำกริยากลุ่ม 3 <span lang="ja">(する)</span></span></label>
                            <label><input type="checkbox" value="สกรรมกริยา (他動詞)"> <span>สกรรมกริยา <span lang="ja">(他動詞)</span></span></label>
                            <label><input type="checkbox" value="อกรรมกริยา (自動詞)"> <span>อกรรมกริยา <span lang="ja">(自動詞)</span></span></label>
                            <label><input type="checkbox" value="คำวิเศษณ์"> <span>คำวิเศษณ์</span></label>
                            <label><input type="checkbox" value="คำขยายคำหลัก (連体詞)"> <span>คำขยายคำหลัก <span lang="ja">(連体詞)</span></span></label>
                        </fieldset>
                    </div>
                    <div class="props-row">
                        <div class="field">
                            <label for="n-level">ระดับ JLPT</label>
                            <select id="n-level">
                                <option value="None">ไม่ระบุ</option>
                                <option value="N1">N1</option>
                                <option value="N2">N2</option>
                                <option value="N3">N3</option>
                                <option value="N4">N4</option>
                                <option value="N5">N5</option>
                            </select>
                        </div>
                        <label class="check"><input type="checkbox" id="jlpt-exam"> <span>ออกสอบ JLPT</span></label>
                        <div class="field">
                            <label for="jlpt-level">ระดับที่ออกสอบ</label>
                            <select id="jlpt-level" disabled>
                                <option value="N1">N1</option>
                                <option value="N2">N2</option>
                                <option value="N3">N3</option>
                            </select>
                        </div>
                        <div class="field">
                            <label for="year">ปี</label>
                            <input type="text" id="year" disabled>
                        </div>
                        <div class="field">
                            <label for="month">เดือน</label>
                            <select id="month" disabled>
                                <option value="07">07</option>
                                <option value="12">12</option>
                            </select>
                        </div>
                    </div>
                </div>`;

  const jlptExam = $id('jlpt-exam');
  const nLevel = $id('n-level');
  const jlptLevel = $id('jlpt-level');
  const year = $id('year');
  const month = $id('month');

  jlptExam.addEventListener('change', () => {
    jlptLevel.disabled = year.disabled = month.disabled = !jlptExam.checked;
    if (jlptExam.checked) {
      if (nLevel.value !== 'None') jlptLevel.value = nLevel.value;
      year.value = new Date().getFullYear();
    }
  });
  nLevel.addEventListener('change', () => {
    if (jlptExam.checked && nLevel.value !== 'None') {
      jlptLevel.value = nLevel.value;
      year.value = new Date().getFullYear();
    }
  });

  setupGenerator(() => {
    const wordTypes = [...document.querySelectorAll('#word-types input:checked')]
      .map((el) => el.value).join(' / ');

    let output = `【VOCABULARY】 ⇒ ${title}\n\n${$id('japanese-text').value}\n${$id(midFieldId).value}\n${$id('thai-text').value}\n\n※ ${wordTypes}`;

    if (nLevel.value !== 'None') {
      output += `\n※ คำศัพท์ JLPT ${nLevel.value}`;
    }
    if (jlptExam.checked) {
      output += `\n⭐️ ออกสอบ JLPT ${jlptLevel.value} (รอบ ${year.value}年${month.value}月)`;
    }

    output += `\n\n————————————\n${$id('description').value}\n\n————————————\n▍ภาพจากเกม ${$id('gametitle').value}`;
    return output;
  });

  setupLookup();
}

// Generator pages: build() returns the post text, rendered live into #preview.
function setupGenerator(build) {
  const preview = $id('preview');
  const charCount = $id('charCount');
  const update = () => {
    preview.textContent = build();
    if (charCount) charCount.textContent = `${preview.textContent.trim().length} ตัวอักษร`;
  };

  document.querySelectorAll('input, select, textarea').forEach((el) => {
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });

  $id('copyBtn')?.addEventListener('click', () => copyText($id('copyBtn'), preview.textContent.trim()));

  $id('clearBtn').addEventListener('click', () => {
    if (!confirm('ล้างร่างทั้งหมดหรือไม่')) return;
    document.querySelectorAll('input[type="text"], textarea').forEach((el) => { el.value = el.dataset.default || ''; });
    document.querySelectorAll('select').forEach((el) => { el.selectedIndex = 0; });
    document.querySelectorAll('input[type="checkbox"]').forEach((el) => {
      el.checked = false;
      el.dispatchEvent(new Event('change'));
    });
    clearAutosave();
    update();
  });

  update();
  setupAutosave();
}
