// Fortiora – interaktivita: jazyk SK/EN, menu, odhaľovanie sekcií, masáž 30/60 min,
// ukážkový booking, FAQ, recenzie a náhľad farebných tém (?nahlad=1).
(function () {
  'use strict';

  const state = { lang: 'sk', massage: 60, mode: 'osobne', day: 12, slot: 1, open: 0 };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Preklady (navigácia, hero, nadpisy sekcií a záverečná výzva) ----------
  const T = {
    sk: {
      n1: 'Ako pomáhame', n2: 'Diagnostika', n3: 'Služby', n4: 'Tím', n5: 'Otázky',
      navCta: 'Konzultácia zdarma',
      t1: 'Silový tréning', t2: 'Fyzioterapia', t3: 'Diagnostika',
      h1: 'Silnejší každým dňom',
      h1b: 'Tréner a fyzioterapeut. Jeden plán.',
      lead: 'Dominik ťa naučí trénovať silu, Matej sa postará, aby to telo vydržalo. Začíname meraním, nie odhadom, a na tvojom pláne pracujeme spolu od prvého dňa.',
      cta: 'Rezervovať konzultáciu zdarma',
      cta2: 'Ako to funguje',
      note: 'Prvá konzultácia je zadarmo a nezáväzná. Cca 60 minút, v Just Gyme v Prešove alebo online.',
      e1: 'S čím prichádzaš',
      s1: 'Ako ti pomôžeme', s2: 'Vyber si, ako chceš trénovať', s3: 'Tri kroky, žiadne zbytočné kolá',
      s4: 'S kým sa budeš stretávať', s5: 'Rezervuj si konzultáciu', s6: 'Časté otázky',
      ctaH: 'Bodka za odkladaním.', ctaP: 'Prvý krok je rozhovor. Hodina, ktorá ťa nič nestojí.', ctaB: 'Vybrať termín'
    },
    en: {
      n1: 'How we help', n2: 'Assessment', n3: 'Services', n4: 'Team', n5: 'FAQ',
      navCta: 'Free consultation',
      t1: 'Strength training', t2: 'Physiotherapy', t3: 'Assessment',
      h1: 'Stronger every day',
      h1b: 'A coach and a physio. One plan.',
      lead: 'Dominik teaches you to train for strength, Matej makes sure your body can take it. We start by measuring, not guessing, and work on your plan together from day one.',
      cta: 'Book a free consultation',
      cta2: 'How it works',
      note: 'The first consultation is free and non-binding. About 60 minutes, at Just Gym in Prešov or online.',
      e1: 'What brings you here',
      s1: 'How we help', s2: 'Choose how you want to train', s3: 'Three steps, no wasted laps',
      s4: 'Who you will work with', s5: 'Book a consultation', s6: 'FAQ',
      ctaH: 'No more putting it off.', ctaP: 'The first step is a conversation. An hour that costs you nothing.', ctaB: 'Pick a time'
    }
  };

  function renderLang() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const text = T[state.lang][el.dataset.i18n];
      if (text !== undefined) el.textContent = text;
    });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang));
    });
  }
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => { state.lang = b.dataset.lang; renderLang(); });
  });

  // ---------- Navigácia: okraj až po odskrolovaní, mobilné menu ----------
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = nav.querySelector('.menu-btn');
  const menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    if (open) menu.querySelector('a').focus({ preventScroll: true });
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // ---------- Odhaľovanie sekcií: raz, pri vstupe do obrazovky ----------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  // Vysvetľujúca animácia diagnostiky beží len vtedy, keď je vidieť
  if ('IntersectionObserver' in window) {
    const loop = new IntersectionObserver((entries) => {
      entries.forEach((en) => en.target.classList.toggle('paused', !en.isIntersecting));
    });
    document.querySelectorAll('.anim').forEach((el) => { el.classList.add('paused'); loop.observe(el); });
  }


  // ---------- Hero video: bez zvuku, len ak používateľ nechce obmedziť pohyb; dá sa pozastaviť ----------
  const video = document.querySelector('.hero-video');
  const vBtn = document.querySelector('.video-toggle');
  if (video && vBtn) {
    let userPaused = false;
    const sync = () => {
      const paused = video.paused;
      vBtn.setAttribute('aria-pressed', String(paused));
      vBtn.querySelector('.sr-only').textContent = paused ? 'Prehrať video' : 'Pozastaviť video';
    };
    const tryPlay = () => { const p = video.play(); if (p) p.catch(() => {}); };
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    vBtn.addEventListener('click', () => {
      if (video.paused) { userPaused = false; tryPlay(); } else { userPaused = true; video.pause(); }
    });
    if (!reduceMotion.matches) {
      vBtn.hidden = false;
      tryPlay();
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([en]) => {
          if (!en.isIntersecting) video.pause(); else if (!userPaused) tryPlay();
        }).observe(video);
      }
    }
    sync();
  }


  // ---------- Report diagnostiky: posuvník = týždne spolupráce (ukážkové čísla) ----------
  const rep = document.getElementById('report');
  if (rep) {
    const ASYM = [14, 13, 11.5, 10, 9, 8, 7, 6.5, 6];
    const wkIn = document.getElementById('wk');
    const $ = (id) => document.getElementById(id);
    const lerp = (a, b, t) => a + (b - a) * t;
    const at = (arr, w) => { const i = Math.min(7, Math.floor(w)); return lerp(arr[i], arr[i + 1], w - i); };
    const yOf = (a) => 100 - (a / 16) * 100 + 4;
    const xOf = (w) => (w / 8) * 320;
    const grid = rep.querySelector('.c-grid');
    grid.setAttribute('d', 'M0 ' + yOf(10).toFixed(1) + 'h320');
    function draw(w) {
      const t = w / 8;
      const l = lerp(356, 398, t), r = lerp(412, 424, t), rom = lerp(118, 135, t), asym = at(ASYM, w);
      $('wk-num').textContent = String(Math.round(w));
      $('val-l').textContent = Math.round(l) + ' N';
      $('val-r').textContent = Math.round(r) + ' N';
      $('val-asym').textContent = asym.toFixed(asym % 1 ? 1 : 0).replace('.', ',') + ' %';
      $('val-rom').textContent = Math.round(rom) + '°';
      $('bar-l').style.setProperty('--v', (l / 450).toFixed(3));
      $('bar-r').style.setProperty('--v', (r / 450).toFixed(3));
      $('g-arc').style.setProperty('--off', (180 - (rom / 135) * 180).toFixed(1));
      const pts = [];
      for (let i = 0; i <= Math.floor(w); i++) pts.push(xOf(i).toFixed(1) + ',' + yOf(ASYM[i]).toFixed(1));
      pts.push(xOf(w).toFixed(1) + ',' + yOf(asym).toFixed(1));
      $('c-line').setAttribute('points', pts.join(' '));
      $('c-dot').setAttribute('cx', xOf(w).toFixed(1));
      $('c-dot').setAttribute('cy', yOf(asym).toFixed(1));
      wkIn.style.setProperty('--p', (t * 100).toFixed(1) + '%');
      wkIn.setAttribute('aria-valuetext', Math.round(w) + '. týždeň, rozdiel strán ' + Math.round(asym) + ' percent');
    }
    let raf = 0;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    wkIn.addEventListener('input', () => { stop(); draw(Number(wkIn.value)); });
    wkIn.addEventListener('pointerdown', stop);
    wkIn.addEventListener('keydown', stop);
    wkIn.addEventListener('change', () => { wkIn.value = String(Math.round(Number(wkIn.value))); draw(Number(wkIn.value)); });
    draw(0);
    // Prvé zobrazenie: report sa „nameria“ od 0. po 8. týždeň (raz, dá sa chytiť a prerušiť)
    const play = () => {
      if (reduceMotion.matches) { wkIn.value = '8'; draw(8); return; }
      const t0 = performance.now(), dur = 1800;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        wkIn.value = String(e * 8); draw(e * 8);
        if (k < 1 && raf) raf = requestAnimationFrame(step); else raf = 0;
      };
      raf = requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const once = new IntersectionObserver(([en]) => { if (en.isIntersecting) { once.disconnect(); setTimeout(play, 250); } }, { threshold: 0.45 });
      once.observe(rep);
    } else { play(); }
  }

  // ---------- Plánovač týždňa (ukážka rozdelenia 1 až 4 tréningov) ----------
  const weekEl = document.getElementById('week-days');
  if (weekEl) {
    const DAYS = ['Po', 'Ut', 'St', 'Št', 'Pi', 'So', 'Ne'];
    const PLAN = {
      1: ['Celé telo'],
      2: ['Sila', 'Sila + kondícia'],
      3: ['Sila', 'Mobilita', 'Sila + kondícia'],
      4: ['Sila nohy', 'Sila trup', 'Mobilita', 'Kondícia']
    };
    const sel = new Set([0, 2, 4]);
    const prev = {};
    const btns = DAYS.map((d, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wd';
      b.innerHTML = '<span class="d"></span><span class="t"></span><span class="pm" aria-hidden="true"></span>';
      b.querySelector('.d').textContent = d;
      b.addEventListener('click', () => {
        if (sel.has(i)) { if (sel.size > 1) sel.delete(i); }
        else if (sel.size < 4) sel.add(i);
        else { const first = [...sel].sort((a, c) => a - c)[0]; sel.delete(first); sel.add(i); }
        render();
      });
      weekEl.appendChild(b);
      return b;
    });
    function render() {
      const days = [...sel].sort((a, c) => a - c);
      const plan = PLAN[days.length];
      document.getElementById('week-n').textContent = String(days.length);
      btns.forEach((b, i) => {
        const k = days.indexOf(i);
        const label = k >= 0 ? plan[k] : 'Voľno';
        const t = b.querySelector('.t');
        if (prev[i] !== undefined && prev[i] !== label) { b.classList.remove('changed'); void b.offsetWidth; b.classList.add('changed'); }
        prev[i] = label;
        t.textContent = label;
        b.querySelector('.pm').textContent = k >= 0 ? '−' : '+';
        b.setAttribute('aria-pressed', String(k >= 0));
        b.setAttribute('aria-label', DAYS[i] + ': ' + label);
      });
      const n = days.length;
      document.getElementById('week-n').nextSibling.textContent = n === 1 ? ' tréning týždenne ' : (n < 5 ? ' tréningy týždenne ' : ' tréningov týždenne ');
    }
    render();
  }

  // ---------- Žiara pod kurzorom na kartách (len myš) ----------
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.spot').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  // ---------- Masáž 30 / 60 min ----------
  function renderMassage() {
    document.querySelectorAll('[data-massage]').forEach((b) => {
      b.setAttribute('aria-pressed', String(Number(b.dataset.massage) === state.massage));
    });
    document.getElementById('massage-label').textContent = state.massage + ' minút';
  }
  document.querySelectorAll('[data-massage]').forEach((b) => {
    b.addEventListener('click', () => { state.massage = Number(b.dataset.massage); renderMassage(); });
  });

  // ---------- Booking (ukážka – neskôr nahradiť napr. Cal.com) ----------
  const TIMES = ['08:00', '10:00', '12:00', '15:00', '17:00', '19:00'];
  const daysEl = document.getElementById('days');
  const slotsEl = document.getElementById('slots');

  // Tlačidlá sa vytvoria raz; pri výbere sa mení len stav, takže prechody farieb môžu dobehnúť
  const dayBtns = {};
  for (let i = 0; i < 4; i++) { // Január 2027 začína v piatok → 4 prázdne bunky (Po–Št)
    const b = document.createElement('span');
    b.className = 'day empty';
    daysEl.appendChild(b);
  }
  for (let d = 1; d <= 31; d++) {
    const wd = (d + 3) % 7; // 0 = pondelok
    const free = wd < 5 && d >= 4; // ukážkové voľné dni: pracovné dni od 4. 1.
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = String(d);
    b.className = 'day' + (free ? ' free' : '');
    b.disabled = !free;
    b.setAttribute('aria-label', d + '. január' + (free ? ', voľné' : ', obsadené'));
    if (free) b.addEventListener('click', () => { state.day = d; renderBooking(); });
    dayBtns[d] = b;
    daysEl.appendChild(b);
  }
  const slotBtns = TIMES.map((t, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = t;
    b.className = 'slot';
    b.addEventListener('click', () => { state.slot = i; renderBooking(); });
    slotsEl.appendChild(b);
    return b;
  });

  function renderBooking() {
    document.querySelectorAll('[data-mode]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    });
    Object.entries(dayBtns).forEach(([d, b]) => {
      const sel = Number(d) === state.day;
      b.classList.toggle('sel', sel);
      if (!b.disabled) b.setAttribute('aria-pressed', String(sel));
    });
    slotBtns.forEach((b, i) => {
      b.classList.toggle('sel', i === state.slot);
      b.setAttribute('aria-pressed', String(i === state.slot));
    });
    const dayLabel = state.day + '. január';
    document.getElementById('day-label').textContent = dayLabel;
    document.getElementById('book-cta').textContent =
      'Rezervovať ' + dayLabel + ' o ' + TIMES[state.slot] + (state.mode === 'online' ? ' · online' : ' · osobne');
  }
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => { state.mode = b.dataset.mode; renderBooking(); });
  });

  // ---------- FAQ: položky sa vytvoria raz, otváranie animuje výšku (CSS grid 0fr → 1fr) ----------
  const QA = [
    ['Je prvá konzultácia naozaj zadarmo?', 'Áno. Zistíme, čo chceš dosiahnuť, a navrhneme ďalší postup. Nič nekupuješ a nič nepodpisuješ.'],
    ['Potrebujem diagnostiku, aj keď nemám zranenie?', 'Odporúčame ju. Ukáže slabé miesta a rozdiely medzi stranami skôr, než z nich vznikne zranenie.'],
    ['Aký je rozdiel medzi online a hybridným coachingom?', 'Online prebieha celý na diaľku cez plán a videá. Hybrid spája online plán s osobnými tréningami v Just Gyme.'],
    ['Pre koho je Fortiora?', 'Pre športovcov, ktorí chcú byť lepší, pre ľudí po zranení, pre rekreačných bežcov, triatlonistov či cyklistov aj pre každého, kto chce byť silnejší a hýbať sa bez bolesti.'],
    ['Ako dlho trvá konzultácia a diagnostika?', 'Konzultácia trvá približne hodinu, diagnostika približne 90 minút.'],
    ['Kde sa stretneme?', 'V Just Gyme na Záhradnej 35 v Prešove. Ak si z diaľky, konzultáciu aj coaching vieme robiť online.'],
    ['Koľko stojí spolupráca?', 'Cenu nastavujeme podľa formy a rozsahu spolupráce. Povieme ti ju na konzultácii, skôr než sa rozhodneš.']
  ];
  const faqEl = document.getElementById('faq-list');
  const faqItems = QA.map(([q, a], i) => {
    const item = document.createElement('div');
    item.className = 'faq-item';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-q';
    btn.id = 'faq-q-' + i;
    btn.setAttribute('aria-controls', 'faq-a-' + i);
    btn.append(document.createTextNode(q));
    const pm = document.createElement('span');
    pm.className = 'pm';
    pm.setAttribute('aria-hidden', 'true');
    btn.appendChild(pm);
    const panel = document.createElement('div');
    panel.className = 'faq-a';
    panel.id = 'faq-a-' + i;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', btn.id);
    const inner = document.createElement('div');
    const p = document.createElement('p');
    p.textContent = a;
    inner.appendChild(p);
    panel.appendChild(inner);
    btn.addEventListener('click', () => { state.open = state.open === i ? -1 : i; renderFaq(); });
    item.append(btn, panel);
    faqEl.appendChild(item);
    return { item, btn, panel };
  });
  function renderFaq() {
    faqItems.forEach(({ item, btn, panel }, i) => {
      const open = state.open === i;
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      panel.inert = !open;
    });
  }

  // ---------- Recenzie (doplniť skutočné recenzie z Google) ----------
  const REVIEWS = [
    { text: '[Krátka recenzia klienta – 2 až 3 vety o skúsenosti.]', name: '[Meno P.]', service: 'Online coaching' },
    { text: '[Krátka recenzia klienta – 2 až 3 vety o skúsenosti.]', name: '[Meno P.]', service: 'Diagnostika' },
    { text: '[Krátka recenzia klienta – 2 až 3 vety o skúsenosti.]', name: '[Meno P.]', service: 'Hybridný coaching' }
  ];
  function renderReviews() {
    const el = document.getElementById('reviews');
    REVIEWS.forEach((r) => {
      const fig = document.createElement('figure');
      fig.className = 'review';
      const stars = document.createElement('p');
      stars.className = 'stars';
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', '5 z 5 hviezdičiek');
      stars.textContent = '★★★★★';
      const quote = document.createElement('blockquote');
      quote.textContent = r.text;
      const cap = document.createElement('figcaption');
      const name = document.createElement('strong');
      name.textContent = r.name;
      const svc = document.createElement('span');
      svc.textContent = ' · ' + r.service;
      cap.append(name, svc);
      fig.append(stars, quote, cap);
      el.appendChild(fig);
    });
  }

  // ---------- Náhľad farebných tém: index.html?nahlad=1 (klienti ho nevidia) ----------
  const params = new URLSearchParams(location.search);
  const THEMES = { fialova: '#9B5CFF', ultra: '#7C3AED', lila: '#C29BFF' };
  const hash = location.hash.slice(1);
  const wanted = params.get('farba') || (THEMES[hash] ? hash : null);
  if (wanted && THEMES[wanted]) document.documentElement.dataset.farba = wanted;
  if (params.has('nahlad') || hash === 'nahlad' || THEMES[hash]) {
    const box = document.createElement('div');
    box.className = 'swatches';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Farebná téma (náhľad)');
    Object.entries(THEMES).forEach(([name, color]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.style.background = color;
      b.title = name;
      b.setAttribute('aria-label', 'Téma ' + name);
      const sync = () => b.setAttribute('aria-pressed', String(document.documentElement.dataset.farba === name));
      b.addEventListener('click', () => {
        document.documentElement.dataset.farba = name;
        box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      });
      sync();
      box.appendChild(b);
    });
    const doc = document.createElement('a');
    doc.href = 'navrh-loga.html';
    doc.textContent = 'Logo a farby →';
    doc.className = 'swatch-link';
    box.appendChild(doc);
    document.body.appendChild(box);
  }

  renderLang();
  renderMassage();
  renderBooking();
  renderFaq();
  renderReviews();
})();
