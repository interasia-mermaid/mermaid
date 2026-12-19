/* 做人魚的人 · site script
   No cookies, no analytics. Language and reading direction are remembered on this device only. */
(() => {
  'use strict';

  /* ── Fill these in ─────────────────────────────────────────── */
  const SITE = {
    author: '',                                   // as it should appear in the footer
    book: { publisher: '', year: '', isbn: '', url: '' },
    shePublicSections: 10,                        // sections of 她 shown online (1–10), as agreed with the publisher
  };
  /* ──────────────────────────────────────────────────────────── */

  const LANGS = ['zh-HK', 'en', 'ja', 'th', 'id'];
  const NAMES = { 'zh-HK': '中文', en: 'English', ja: '日本語', th: 'ไทย', id: 'Indonesia' };
  const CJK = new Set(['zh-HK', 'ja']);
  const FONTS = {
    'zh-HK': 'Noto+Serif+HK:wght@400;600',
    ja: 'Noto+Serif+JP:wght@400;600',
    th: 'Noto+Serif+Thai:wght@400;600',
  };

  const UI = {
    'zh-HK': {
      skip: '跳到內文', nav_she: '她', nav_across: '過海', nav_notes: '筆記', nav_credits: '名字',
      avail: '這裏有：〈她〉、〈過海〉、研究筆記，還有書的介紹和第一頁。小說全文在書裏。',
      ep_label: '屈大均《廣東新語．鱗語》，約一七〇〇年。書中「她」的故事，由此而來。',
      about: '關於這本書', first_page: '第一頁', read_she: '讀〈她〉', read_across: '讀〈過海〉',
      forthcoming: '即將出版', buy: '購買', notrack: '本網站沒有 cookies，也不做統計。',
      she_title: '她',
      she_intro: '這是在小說各部之間穿插的一則故事，改寫自屈大均《廣東新語》。這裏有它的五種文字。',
      she_hint: '每段後面的 ⇄，可以看同一段的另外四種文字。',
      cross: '對照其他語言', vertical_on: '直排', vertical_off: '橫排', rest_in_book: '其餘的，在書裏。',
      notes_title: '研究筆記', notes_only_zh: '', credits_title: '名字', load_error: '文字未能載入。',
    },
    en: {
      skip: 'Skip to text', nav_she: 'She', nav_across: 'Across the Water', nav_notes: 'Notes', nav_credits: 'Names',
      avail: 'In English: the story “She”, the afterword “Across the Water”, and an introduction to the book. The novel itself is in Chinese, in print.',
      ep_label: 'Qu Dajun, New Words on Guangdong, c. 1700. Left untranslated here; the story “She” retells it.',
      about: 'About the book', first_page: 'The first page, in Chinese', read_she: 'Read “She”', read_across: 'Read “Across the Water”',
      forthcoming: 'Forthcoming', buy: 'Buy the book', notrack: 'No cookies, no analytics.',
      she_title: 'She',
      she_intro: 'This story runs between the parts of the novel, retold from Qu Dajun’s New Words on Guangdong. Here it is in five languages.',
      she_hint: 'Tap ⇄ after a paragraph to read it in the other four.',
      cross: 'Read this paragraph in the other languages', vertical_on: '', vertical_off: '', rest_in_book: 'The rest is in the book.',
      notes_title: 'Field notes', notes_only_zh: 'These notes are in Chinese. The photographs and films have captions in every language.',
      credits_title: 'Names', load_error: 'The text could not be loaded.',
    },
    ja: {
      skip: '本文へ', nav_she: '彼女', nav_across: '海を渡る', nav_notes: 'ノート', nav_credits: '名前',
      avail: '日本語で読めるもの：物語「彼女」、あとがき「海を渡る」、本の紹介。小説そのものは中国語で、紙の本になります。',
      ep_label: '屈大均『広東新語』鱗語より、一七〇〇年ごろ。ここでは訳さずに置く。「彼女」はこれを語り直した物語。',
      about: 'この本について', first_page: '最初のページ（中国語）', read_she: '「彼女」を読む', read_across: '「海を渡る」を読む',
      forthcoming: '近刊', buy: '本を買う', notrack: 'Cookieも、アクセス解析もありません。',
      she_title: '彼女',
      she_intro: '小説の各部のあいだに挟まれた物語で、屈大均『広東新語』をもとに語り直したもの。ここでは五つの言語で読めます。',
      she_hint: '段落のあとの ⇄ を押すと、同じ段落をほかの四つの言語で読めます。',
      cross: 'この段落をほかの言語で読む', vertical_on: '縦書き', vertical_off: '横書き', rest_in_book: '続きは本の中に。',
      notes_title: 'フィールドノート', notes_only_zh: 'このノートは中国語のみです。写真と映像には、各言語の説明がついています。',
      credits_title: '名前', load_error: '文章を読み込めませんでした。',
    },
    th: {
      skip: 'ข้ามไปยังเนื้อหา', nav_she: 'นาง', nav_across: 'ข้ามทะเล', nav_notes: 'บันทึก', nav_credits: 'รายชื่อ',
      avail: 'อ่านเป็นภาษาไทยได้: เรื่อง "นาง" บทส่งท้าย "ข้ามทะเล" และคำแนะนำหนังสือ ตัวนวนิยายเป็นภาษาจีน ตีพิมพ์เป็นเล่ม',
      ep_label: 'จาก "กว่างตงซินอวี่" ของชวีต้าจวิน ราว ค.ศ. 1700 ที่นี่ปล่อยไว้โดยไม่แปล เรื่อง "นาง" คือการเล่าข้อความนี้ใหม่',
      about: 'เกี่ยวกับหนังสือ', first_page: 'หน้าแรก (ภาษาจีน)', read_she: 'อ่าน "นาง"', read_across: 'อ่าน "ข้ามทะเล"',
      forthcoming: 'เร็ว ๆ นี้', buy: 'ซื้อหนังสือ', notrack: 'ไม่มีคุกกี้ ไม่มีการเก็บสถิติ',
      she_title: 'นาง',
      she_intro: 'เรื่องนี้แทรกอยู่ระหว่างภาคต่าง ๆ ของนวนิยาย เล่าใหม่จาก "กว่างตงซินอวี่" ของชวีต้าจวิน ที่นี่มีให้อ่านห้าภาษา',
      she_hint: 'แตะ ⇄ ท้ายย่อหน้า เพื่ออ่านย่อหน้าเดียวกันในอีกสี่ภาษา',
      cross: 'อ่านย่อหน้านี้ในภาษาอื่น', vertical_on: '', vertical_off: '', rest_in_book: 'ที่เหลืออยู่ในหนังสือ',
      notes_title: 'บันทึกภาคสนาม', notes_only_zh: 'บันทึกนี้มีเฉพาะภาษาจีน ภาพถ่ายและวิดีโอมีคำบรรยายทุกภาษา',
      credits_title: 'รายชื่อ', load_error: 'โหลดข้อความไม่สำเร็จ',
    },
    id: {
      skip: 'Langsung ke teks', nav_she: 'Dia', nav_across: 'Menyeberangi Air', nav_notes: 'Catatan', nav_credits: 'Nama',
      avail: 'Dalam bahasa Indonesia: cerita “Dia”, catatan penutup “Menyeberangi Air”, dan pengantar buku. Novelnya sendiri berbahasa Tionghoa, dalam bentuk cetak.',
      ep_label: 'Dari Guangdong Xinyu karya Qu Dajun, sekitar tahun 1700. Di sini dibiarkan tanpa terjemahan; cerita “Dia” menceritakannya kembali.',
      about: 'Tentang buku ini', first_page: 'Halaman pertama (bahasa Tionghoa)', read_she: 'Baca “Dia”', read_across: 'Baca “Menyeberangi Air”',
      forthcoming: 'Segera terbit', buy: 'Beli bukunya', notrack: 'Tanpa cookie, tanpa analitik.',
      she_title: 'Dia',
      she_intro: 'Cerita ini terselip di antara bagian-bagian novel, diceritakan ulang dari Guangdong Xinyu karya Qu Dajun. Di sini tersedia dalam lima bahasa.',
      she_hint: 'Ketuk ⇄ setelah paragraf untuk membacanya dalam empat bahasa lainnya.',
      cross: 'Baca paragraf ini dalam bahasa lain', vertical_on: '', vertical_off: '', rest_in_book: 'Selebihnya ada di dalam buku.',
      notes_title: 'Catatan lapangan', notes_only_zh: 'Catatan ini hanya dalam bahasa Tionghoa. Foto dan video diberi keterangan dalam setiap bahasa.',
      credits_title: 'Nama', load_error: 'Teks tidak dapat dimuat.',
    },
  };

  const ROOT = document.body.dataset.root || './';
  const PAGE = document.body.dataset.page || 'home';
  const params = new URLSearchParams(location.search);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  };

  let lang = detectLang();
  let token = 0;

  function detectLang() {
    const q = params.get('lang');
    if (LANGS.includes(q)) return q;
    const s = store.get('lang');
    if (LANGS.includes(s)) return s;
    for (const n of navigator.languages || [navigator.language || '']) {
      const l = String(n).toLowerCase();
      if (l.startsWith('zh')) return 'zh-HK';
      if (l.startsWith('ja')) return 'ja';
      if (l.startsWith('th')) return 'th';
      if (l.startsWith('id') || l.startsWith('ms')) return 'id';
      if (l.startsWith('en')) return 'en';
    }
    return 'en';
  }

  const t = k => (UI[lang] && k in UI[lang]) ? UI[lang][k] : (UI.en[k] || '');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const link = p => `${ROOT}${p}?lang=${lang}`;

  const fontsDone = new Set();
  function loadFont(l) {
    if (!FONTS[l] || fontsDone.has(l)) return;
    fontsDone.add(l);
    const el = document.createElement('link');
    el.rel = 'stylesheet';
    el.href = `https://fonts.googleapis.com/css2?family=${FONTS[l]}&display=swap`;
    document.head.append(el);
  }

  const cache = new Map();
  function getText(path) {
    if (!cache.has(path)) {
      cache.set(path, fetch(ROOT + path).then(r => {
        if (!r.ok) throw new Error(`${path}: ${r.status}`);
        return r.text();
      }));
    }
    return cache.get(path);
  }
  const loadError = () => t('load_error') + (location.protocol === 'file:' ? ' (python3 -m http.server)' : '');

  // One paragraph per non-empty line. "# Title" or a bare roman numeral (I–X) starts a section.
  function parse(txt) {
    const sections = [{ title: '', paras: [] }];
    for (const raw of txt.replace(/^\uFEFF/, '').split(/\r?\n/)) {
      const line = raw.replace(/\*\*/g, '').trim();
      if (!line) continue;
      const m = line.match(/^#+\s*(.*)$/) || line.match(/^([IVX]{1,4})$/);
      if (m) sections.push({ title: m[1].trim(), paras: [] });
      else sections[sections.length - 1].paras.push(line);
    }
    return sections.filter((s, i) => i > 0 || s.paras.length);
  }

  // 口 is the one mark that stays put. In Chinese and Japanese the character is everywhere
  // (村口, 口に入れ), so there only the bracketed 「口」, her name in the register, is marked.
  const KOU = '<span class="kou">口</span>';
  const kou = (s, l) => CJK.has(l) ? esc(s).replaceAll('「口」', `「${KOU}」`) : esc(s).replaceAll('口', KOU);
  const hasKou = (s, l) => CJK.has(l) ? s.includes('「口」') : s.includes('口');

  function pick(obj) {
    if (!obj) return [lang, ''];
    for (const l of [lang, 'en', 'zh-HK', ...LANGS]) if (obj[l]) return [l, obj[l]];
    return [lang, ''];
  }

  function proseHTML(sections, l, firstAsTitle) {
    return sections.map((s, i) => {
      const head = !s.title ? '' : (firstAsTitle && i === 0)
        ? `<h1 class="page-title">${esc(s.title)}</h1>` : `<h2>${esc(s.title)}</h2>`;
      return head + s.paras.map(p => `<p>${kou(p, l)}</p>`).join('');
    }).join('');
  }

  /* ── 她 ── */
  let SHE = null, shownLang = 'zh-HK';
  const sheWarnings = [];
  async function loadShe() {
    if (SHE) return SHE;
    const texts = await Promise.all(LANGS.map(l => getText(`she/${l}.txt`)
      .then(parse).then(s => (s[0] && !s[0].title ? s.slice(1) : s)).catch(() => null)));
    SHE = Object.fromEntries(LANGS.map((l, i) => [l, texts[i]]));
    const base = SHE['zh-HK'];
    for (const l of LANGS) {
      const s = SHE[l];
      if (!s) { sheWarnings.push(`she/${l}.txt: missing`); continue; }
      if (!base || l === 'zh-HK') continue;
      if (s.length !== base.length) sheWarnings.push(`${l}: ${s.length} sections (zh-HK: ${base.length})`);
      s.forEach((sec, i) => {
        const b = base[i];
        if (b && sec.paras.length !== b.paras.length)
          sheWarnings.push(`${l} ${sec.title || i + 1}: ${sec.paras.length} paragraphs (zh-HK: ${b.paras.length})`);
      });
    }
    if (!sheWarnings.length) sheWarnings.push('All five texts line up.');
    sheWarnings.forEach(w => console.info('[她]', w));
    if (!Object.values(SHE).some(Boolean)) throw new Error('no texts');
    return SHE;
  }

  function initShe() {
    const v = document.getElementById('vertical');
    v.addEventListener('click', () => {
      const on = document.body.classList.toggle('vertical');
      store.set('vertical', on ? '1' : '0');
      v.textContent = t(on ? 'vertical_off' : 'vertical_on');
    });
    document.getElementById('reader').addEventListener('click', e => {
      const btn = e.target.closest('.cross');
      if (!btn) return;
      const para = btn.closest('.para');
      const others = para.querySelector('.others');
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (!open && !others.dataset.filled) {
        const i = +para.dataset.s, j = +para.dataset.p;
        others.innerHTML = LANGS.filter(l => l !== shownLang).map(l => {
          const p = SHE?.[l]?.[i]?.paras[j];
          if (!p) return '';
          loadFont(l);
          return `<div class="alt" lang="${l}"><span class="tag">${NAMES[l]}</span>${kou(p, l)}</div>`;
        }).join('');
        others.dataset.filled = '1';
      }
      others.hidden = open;
      btn.setAttribute('aria-expanded', String(!open));
    });
  }

  /* ── Notes media: shown only with recorded consent ── */
  function renderMedia() {
    const box = document.getElementById('media');
    if (!box) return;
    const items = (window.MEDIA || []).filter(m =>
      m.consent?.given === true && (!m.minors || m.consent.guardians === true));
    const src = p => `${ROOT}notes/${p}`;
    box.innerHTML = items.map(m => {
      const [cl, cap] = pick(m.caption);
      const credit = (m.credit || []).map(c => `<span lang="${c.lang || 'en'}">${esc(c.text)}</span>`).join(' · ');
      let body = '';
      if (m.type === 'video') {
        body = `<button class="play" type="button" data-embed="${esc(m.embed)}" aria-label="▶ ${esc(cap)}">`
          + (m.poster ? `<img src="${esc(src(m.poster))}" alt="" loading="lazy">` : '')
          + '<span class="play-icon" aria-hidden="true">▶</span></button>';
      } else if (m.type === 'image') {
        body = `<img src="${esc(src(m.src))}" alt="${esc(cap)}" lang="${cl}" loading="lazy">`;
      } else if (m.type === 'audio') {
        body = `<audio controls preload="none" src="${esc(src(m.src))}"></audio>`;
      }
      return `<figure class="media">${body}<figcaption><span lang="${cl}">${esc(cap)}</span>`
        + (credit ? `<span class="credit">${credit}</span>` : '') + '</figcaption></figure>';
    }).join('');
  }

  /* ── Pages ── */
  const PAGES = {
    home() {
      document.title = '做人魚的人';
      LANGS.forEach(l => loadFont(l));
      document.getElementById('chooser').innerHTML = LANGS.map(l => `
        <button type="button" lang="${l}" data-set="${l}" aria-pressed="${l === lang}">
          <span class="name">${NAMES[l]}</span><span class="avail">${esc(UI[l].avail)}</span>
        </button>`).join('');
      const b = SITE.book;
      document.getElementById('book').innerHTML = b.publisher
        ? [`<span lang="zh-HK">${esc(b.publisher)}</span>`, b.year && esc(b.year), b.isbn && `ISBN ${esc(b.isbn)}`,
           b.url && `<a href="${esc(b.url)}" lang="${lang}">${esc(t('buy'))}</a>`].filter(Boolean).join(' · ')
        : `<span lang="${lang}">${esc(t('forthcoming'))}</span>`;
      const ex = document.getElementById('excerpt-text');
      if (!ex.dataset.done) {
        ex.dataset.done = '1';
        getText('excerpt/zh-HK.txt')
          .then(txt => { ex.innerHTML = proseHTML(parse(txt), 'zh-HK', false); })
          .catch(() => { document.getElementById('excerpt').hidden = true; });
      }
    },

    async she(my) {
      document.title = `${t('she_title')} · 做人魚的人`;
      const box = document.getElementById('reader');
      const v = document.getElementById('vertical');
      const cjk = CJK.has(lang);
      v.hidden = !cjk;
      document.body.classList.toggle('vertical', cjk && store.get('vertical') === '1');
      v.textContent = t(document.body.classList.contains('vertical') ? 'vertical_off' : 'vertical_on');
      let data;
      try { data = await loadShe(); } catch { box.textContent = loadError(); return; }
      if (my !== token) return;
      const textLang = data[lang] ? lang : 'zh-HK';
      const mine = data[textLang], base = data['zh-HK'] || mine;
      if (!mine) { box.textContent = loadError(); return; }
      shownLang = textLang;
      const n = Math.min(mine.length, SITE.shePublicSections);
      let html = params.has('check') ? `<pre class="check">${esc(sheWarnings.join('\n'))}</pre>` : '';
      html += `<div class="text" lang="${textLang}">`;
      for (let i = 0; i < n; i++) {
        const sec = mine[i];
        html += `<section>${sec.title ? `<h2 lang="en">${esc(sec.title)}</h2>` : ''}`;
        sec.paras.forEach((p, j) => {
          const marked = hasKou(base[i]?.paras[j] || '', 'zh-HK');
          html += `<div class="para" data-s="${i}" data-p="${j}">`
            + (marked ? '<span class="kou-mark" lang="zh-HK" aria-hidden="true">口</span>' : '')
            + `<p>${kou(p, textLang)} <button class="cross" type="button" aria-expanded="false"`
            + ` aria-label="${esc(t('cross'))}" title="${esc(t('cross'))}">⇄</button></p>`
            + '<div class="others" hidden></div></div>';
        });
        html += '</section>';
      }
      if (n < mine.length) html += `<p class="rest" lang="${lang}">${esc(t('rest_in_book'))}</p>`;
      box.innerHTML = html + '</div>';
    },

    async across(my) {
      const box = document.getElementById('prose');
      for (const l of [lang, 'en', 'zh-HK']) {
        try {
          const sections = parse(await getText(`across/${l}.txt`));
          if (my !== token) return;
          box.lang = l;
          box.innerHTML = proseHTML(sections, l, true);
          document.title = `${sections[0]?.title || t('nav_across')} · 做人魚的人`;
          return;
        } catch { /* try the next language */ }
      }
      box.textContent = loadError();
    },

    async notes(my) {
      document.title = `${t('notes_title')} · 做人魚的人`;
      const box = document.getElementById('prose');
      const notice = document.getElementById('notice');
      let l = lang, txt = null;
      try { txt = await getText(`notes/${lang}.txt`); } catch {
        l = 'zh-HK';
        try { txt = await getText('notes/zh-HK.txt'); } catch { /* none yet */ }
      }
      if (my !== token) return;
      notice.hidden = l === lang || !t('notes_only_zh');
      notice.lang = lang;
      notice.textContent = t('notes_only_zh');
      box.lang = l;
      box.innerHTML = txt ? proseHTML(parse(txt), l, false) : '';
      renderMedia();
    },

    credits() {
      document.title = `${t('credits_title')} · 做人魚的人`;
      let data = [];
      try { data = JSON.parse(document.getElementById('credits-data').textContent); } catch { /* malformed JSON */ }
      document.getElementById('credits').innerHTML = data
        .filter(r => r.names?.length)
        .map(r => {
          const [rl, role] = pick(r.role);
          return `<dt lang="${rl}">${esc(role)}</dt>`
            + r.names.map(n => `<dd lang="${n.lang || 'en'}">${esc(n.text)}</dd>`).join('');
        }).join('');
    },
  };

  /* ── Chrome ── */
  function buildChrome() {
    const skip = document.createElement('a');
    skip.className = 'skip'; skip.href = '#main'; skip.dataset.ui = 'skip';
    document.body.prepend(skip);
    const header = document.querySelector('header.site');
    if (header) header.innerHTML = `
      <a class="home" lang="zh-HK">做人魚的人</a>
      <nav class="pages" aria-label="Pages">
        <a data-p="she" data-ui="nav_she"></a>
        <a data-p="across" data-ui="nav_across"></a>
        <a data-p="notes" data-ui="nav_notes"></a>
        <a data-p="credits" data-ui="nav_credits"></a>
      </nav>
      <div class="langs" role="group" aria-label="Language · 語言 · 言語 · ภาษา · Bahasa"></div>`;
    const footer = document.createElement('footer');
    footer.className = 'site';
    document.body.append(footer);
  }

  function render() {
    const my = ++token;
    document.documentElement.lang = lang;
    loadFont('zh-HK');
    loadFont(lang);
    document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = t(el.dataset.ui); el.lang = lang; });
    document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== lang; });
    document.querySelectorAll('[data-href]').forEach(a => { a.href = link(a.dataset.href); });
    const home = document.querySelector('header.site .home');
    if (home) home.href = link('');
    document.querySelectorAll('header.site [data-p]').forEach(a => {
      a.href = link(a.dataset.p + '/');
      if (a.dataset.p === PAGE) a.setAttribute('aria-current', 'page');
    });
    const langs = document.querySelector('header.site .langs');
    if (langs) langs.innerHTML = LANGS.map(l =>
      `<button type="button" lang="${l}" data-set="${l}" aria-pressed="${l === lang}">${NAMES[l]}</button>`).join('');
    const footer = document.querySelector('footer.site');
    if (footer) footer.innerHTML = `<p lang="${lang}">${esc(t('notrack'))}</p>`
      + (SITE.author ? `<p>© ${esc(SITE.author)}</p>` : '');
    PAGES[PAGE]?.(my);
  }

  function setLang(l) {
    if (!LANGS.includes(l) || l === lang) return;
    lang = l;
    store.set('lang', l);
    const u = new URL(location.href);
    u.searchParams.set('lang', l);
    history.replaceState(null, '', u);
    render();
  }

  document.addEventListener('click', e => {
    const set = e.target.closest('[data-set]');
    if (set) { setLang(set.dataset.set); return; }
    const play = e.target.closest('.play');
    if (play) {
      const f = document.createElement('iframe');
      const url = play.dataset.embed;
      f.src = url + (url.includes('?') ? '&' : '?') + 'autoplay=1';
      f.title = play.getAttribute('aria-label').replace(/^▶ /, '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      play.replaceWith(f);
    }
  });

  buildChrome();
  if (PAGE === 'she') initShe();
  render();
})();
