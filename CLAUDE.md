# Fortiora – web

Landing page pre Fortioru: silovo-kondičný tréning (Dominik) + fyzioterapia (Matej), Just Gym Prešov.
Prenesené z návrhu v Claude Design („Fortiora – návrh webu“) do čistého HTML/CSS/JS, bez build kroku.

## Štruktúra
- `index.html` – celá stránka (sekcie: nav, hero, Prečo Fortiora, diagnostika, služby, 3 kroky, o nás, certifikáty, príbehy klientov, recenzie, booking, FAQ, CTA, pätička)
- `css/styles.css` – premenné (`--accent`, `--disp`, `--ease-out` …), farebné témy `html[data-farba]`, animácie
- `js/main.js` – SK/EN, mobilné menu, odhaľovanie sekcií, hero video, masáž 30/60 min, ukážkový booking, FAQ, recenzie, náhľad tém (`?nahlad=1`)
- `assets/logo/` – nové logo (znak „Progres“ F. + názov FORTIORA.) a alternatívne znaky (Kotúč, Rozsah, Erb 2.0), všetko krivky
- `assets/archiv/` – pôvodné logo „Erb so založením“ (už sa nepoužíva)
- `assets/img/`, `assets/video/` – fotky (webp) a hero video (mp4, bez zvuku) od Dominika
- `navrh-loga.html` – interný podklad: analýza loga, varianty, rešerš farieb (noindex)

## Pravidlá
- Texty na webe po slovensky, tykanie, bez zdrobnenín.
- Farby (Dominik 17. 12.): lososová, sivá, biela + doplnková petrolejová. Biela `#FFFFFF`, sivá plocha `#F3F3F4`, text grafit `#1D1D21`, akcent `#FA8072` (lososový text `#B8452F`), tmavé pásy `--deep` `#0F3439` (úvod, CTA, pätička). Na porovnanie `#nahlad`: namornicka, grafit.
- Celá stránka je jemne zrnitá (`body::after`), tlačidlá a dni sú šikmé (skewX -14°), pred nadpismi sekcií je `//` ako v Dominikovom návrhu.
- Interaktívne prvky: príklad výsledku diagnostiky (prepínač Na začiatku / Po 8 týždňoch, má byť jednoduchý a zrozumiteľný), plánovač týždňa (lososový pás), bežiaci pás, služby v riadkoch, žiara pod kurzorom.
- Akcent len na dôležité veci (CTA, čísla, bodka za nadpisom). Nadpisy končia akcentovou bodkou (trieda `.dot`).
- Písma: Archivo Expanded Black Italic (nadpisy, `--disp`), Inter (text).
- Fotky čiernobiele cez `--photo-filter`.
- Pohyb podľa Emil Kowalski / Apple: ease-out, UI do 300 ms, `:active` scale(0.97), hover len pre myš, jeden vstup na kontajner, žiadne nekonečné „vlnenie“.
- Nevymýšľať fakty (ceny, certifikáty, recenzie, kontakty) – ponechať `[placeholder]`, kým ich nedodá majiteľ.
- Zachovať prístupnosť: aria atribúty, min. 44 px ciele dotyku, `prefers-reduced-motion`.

## Otvorené úlohy (z návrhu)
- Zostávajúce `.placeholder` bloky: konzultácia (Matej s klientom), fotky klientov, logá certifikátov.
- Overiť, že fotky v tíme sú správne priradené (Dominik / Matej).
- Doplniť všetko v `[hranatých zátvorkách]`: ceny, dĺžky terapií, priezviská, história, certifikáty, príbehy klientov, Google hodnotenie, kontakt, IČO, sociálne siete, adresu Just Gymu.
- Booking je len ukážka – napojiť na Google Kalendár (napr. Cal.com embed).
- EN preklad pokrýva navigáciu, hero, nadpisy sekcií a záverečnú výzvu.
- Vybrať finálny znak loga (odporúčaný A „Progres“) a doplnkovú farbu.
- Otestovať na reálnom telefóne (sticky hover, safe area, video).
