# Fortiora – web

Landing page pre Fortioru: silovo-kondičný tréning (Dominik) + fyzioterapia (Matej), Just Gym Prešov.
Prenesené z návrhu v Claude Design („Fortiora – návrh webu“) do čistého HTML/CSS/JS, bez build kroku.

## Štruktúra
- `index.html` – celá stránka (sekcie: nav, hero, Prečo Fortiora, diagnostika, služby, 3 kroky, o nás, certifikáty, príbehy klientov, recenzie, booking, FAQ, CTA, pätička)
- `css/styles.css` – premenné (`--gold`, `--disp` …), animácie, stavy tlačidiel
- `js/main.js` – prepínač SK/EN, masáž 30/60 min, ukážkový booking kalendár, FAQ, recenzie
- `assets/` – logo K4 „Erb so založením“ (štít + F + MMXXIII) ako SVG

## Pravidlá
- Texty na webe po slovensky, tykanie, bez zdrobnenín.
- Zlatá: `#C9A46A`, tmavá zlatá na svetlom pozadí: `#7A5A2E`, čierna `#0B0B0B`, krémová `#F5F1EA`.
- Písma: Cinzel (nadpisy/logo), Cormorant Garamond italic (akcenty), Inter (text). Alternatíva nadpisov: Barlow Condensed (`--disp`).
- Nevymýšľať fakty (ceny, certifikáty, recenzie, kontakty) – ponechať `[placeholder]`, kým ich nedodá majiteľ.
- Zachovať prístupnosť: aria atribúty, min. 44 px ciele dotyku, `prefers-reduced-motion`.

## Otvorené úlohy (z návrhu)
- Nahradiť `.placeholder` bloky skutočnými fotkami (hero, Dominik, Matej, konzultácia, silový test, klienti, logá certifikátov).
- Doplniť všetko v `[hranatých zátvorkách]`: ceny, dĺžky terapií, priezviská, história, certifikáty, príbehy klientov, Google hodnotenie, kontakt, IČO, sociálne siete, adresu Just Gymu.
- Booking je len ukážka – napojiť na Google Kalendár (napr. Cal.com embed).
- EN preklad pokrýva zatiaľ len navigáciu a hero.
- Responzivita: absolútne umiestnené karty v sekcii diagnostiky a v hero treba skontrolovať na mobile.
