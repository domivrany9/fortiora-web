// Fortiora – interaktivita: jazyk SK/EN, dĺžka masáže, booking (ukážka), FAQ, recenzie.
(function () {
  'use strict';

  const state = { lang: 'sk', massage: 60, mode: 'osobne', day: 12, slot: 1, open: 0 };

  // ---------- Preklady (zatiaľ len hero a navigácia, ako v návrhu) ----------
  const T = {
    sk: {
      navCta: 'Nezáväzná konzultácia',
      eyebrow: 'Silový tréning · Fyzioterapia · Diagnostika',
      h1: 'Silnejší\nkaždým dňom.',
      h1b: 'tréning postavený na dátach, nie na odhadoch.',
      lead: 'Spájame silový a kondičný tréning s fyzioterapiou. Najprv zistíme, kde si, potom postavíme plán, ktorý ťa dostane ďalej – bez zranení a bez zbytočných kôl.',
      cta: 'Rezervovať konzultáciu zdarma',
      cta2: 'Pozrieť služby',
      note: 'Úvodná konzultácia je nezáväzná, trvá cca 60 minút, osobne alebo online.'
    },
    en: {
      navCta: 'Free consultation',
      eyebrow: 'Strength training · Physiotherapy · Diagnostics',
      h1: 'Stronger\nevery day.',
      h1b: 'training built on data, not guesswork.',
      lead: 'We combine strength and conditioning with physiotherapy. First we find out where you are, then we build a plan that moves you forward, without injuries or wasted time.',
      cta: 'Book a free consultation',
      cta2: 'See services',
      note: 'The first consultation is free and non-binding, about 60 minutes, in person or online.'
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

  function renderBooking() {
    document.querySelectorAll('[data-mode]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode));
    });

    // Január 2027 začína v piatok → 4 prázdne bunky (Po–Št)
    daysEl.innerHTML = '';
    for (let i = 0; i < 4; i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'day empty'; b.disabled = true; b.setAttribute('aria-hidden', 'true');
      daysEl.appendChild(b);
    }
    for (let d = 1; d <= 31; d++) {
      const wd = (d + 3) % 7; // 0 = pondelok
      const free = wd < 5 && d >= 4; // ukážkové voľné dni: pracovné dni od 4. 1.
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = String(d);
      b.className = 'day' + (free ? ' free' : '') + (d === state.day ? ' sel' : '');
      b.disabled = !free;
      b.setAttribute('aria-label', d + '. január' + (free ? ', voľné' : ', obsadené'));
      if (d === state.day) b.setAttribute('aria-pressed', 'true');
      b.addEventListener('click', () => { state.day = d; renderBooking(); });
      daysEl.appendChild(b);
    }

    slotsEl.innerHTML = '';
    TIMES.forEach((t, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = t;
      b.className = 'slot' + (i === state.slot ? ' sel' : '');
      b.setAttribute('aria-pressed', String(i === state.slot));
      b.addEventListener('click', () => { state.slot = i; renderBooking(); });
      slotsEl.appendChild(b);
    });

    const dayLabel = state.day + '. január';
    document.getElementById('day-label').textContent = dayLabel;
    document.getElementById('book-cta').textContent =
      'Rezervovať ' + dayLabel + ' o ' + TIMES[state.slot] + (state.mode === 'online' ? ' · online' : ' · osobne');
  }
  document.querySelectorAll('[data-mode]').forEach((b) => {
    b.addEventListener('click', () => { state.mode = b.dataset.mode; renderBooking(); });
  });

  // ---------- FAQ ----------
  const QA = [
    ['Je úvodná konzultácia naozaj zadarmo?', 'Áno. Je nezáväzná, zistíme tvoje ciele a navrhneme ďalší postup. Nič nekupuješ.'],
    ['Aký je rozdiel medzi online a hybridným coachingom?', 'Online prebieha celý na diaľku cez plán a videá. Hybrid kombinuje online plán s osobnými tréningami.'],
    ['Potrebujem diagnostiku, ak nemám žiadne zranenie?', 'Odporúčame ju. Ukáže slabé miesta a obmedzenia skôr, než z nich vznikne zranenie.'],
    ['Pre koho sú vaše služby?', 'Pre ľudí a športovcov po zraneniach, pre športovcov, ktorí chcú zlepšiť výkon, pre rekreačných športovcov, napríklad triatlonistov a maratóncov, aj pre bežných ľudí, ktorí chcú byť silnejší a zdravší.'],
    ['Ako dlho trvá konzultácia a diagnostika?', 'Úvodná konzultácia trvá približne hodinu, diagnostika približne 1,5 hodiny.'],
    ['Dá sa spolupracovať aj na diaľku?', 'Áno. Väčšinou sa stretávame osobne, ale ak si z diaľky, konzultáciu aj coaching vieme robiť online.'],
    ['Kde prebiehajú osobné tréningy a terapie?', 'V Just Gyme v Prešove, kde aj sami trénujeme. [Doplniť adresu.]'],
    ['Koľko stojí spolupráca?', 'Cenu nastavujeme individuálne podľa formy a rozsahu. Dozvieš sa ju na konzultácii.']
  ];
  const faqEl = document.getElementById('faq-list');

  function renderFaq() {
    faqEl.innerHTML = '';
    QA.forEach(([q, a], i) => {
      const open = state.open === i;
      const item = document.createElement('div');
      item.className = 'faq-item';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-q';
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = q;
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = open ? '−' : '+';
      btn.appendChild(icon);
      btn.addEventListener('click', () => { state.open = open ? -1 : i; renderFaq(); });
      item.appendChild(btn);
      if (open) {
        const p = document.createElement('p');
        p.className = 'faq-a';
        p.textContent = a;
        item.appendChild(p);
      }
      faqEl.appendChild(item);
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
    el.innerHTML = '';
    REVIEWS.forEach((r) => {
      const fig = document.createElement('figure');
      fig.style.cssText = 'margin: 0; background: #FFFFFF; border-radius: 18px; padding: 28px; display: flex; flex-direction: column; gap: 18px';
      const stars = document.createElement('p');
      stars.setAttribute('role', 'img');
      stars.setAttribute('aria-label', '5 z 5 hviezdičiek');
      stars.style.cssText = 'margin: 0; color: #9A7438; letter-spacing: 4px; font-size: 16px';
      stars.textContent = '★★★★★';
      const quote = document.createElement('blockquote');
      quote.style.cssText = 'margin: 0; font-size: 16px; line-height: 1.6; color: #2A2620';
      quote.textContent = r.text;
      const cap = document.createElement('figcaption');
      cap.style.cssText = 'margin-top: auto; font-size: 14px';
      const name = document.createElement('strong');
      name.textContent = r.name;
      const svc = document.createElement('span');
      svc.style.color = '#6B645A';
      svc.textContent = ' · ' + r.service;
      cap.append(name, svc);
      fig.append(stars, quote, cap);
      el.appendChild(fig);
    });
  }

  renderLang();
  renderMassage();
  renderBooking();
  renderFaq();
  renderReviews();
})();
