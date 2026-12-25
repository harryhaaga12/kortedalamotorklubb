# PLAN.md – Kortedala Motorklubb (huvudsajt)

## 1. Syfte
- Ge Kortedala Motorklubb en modern, mobilvänlig huvudsajt på `https://kortedalamotorklubb.com`.
- Behålla den viktiga informationen från den tidigare sajten, men med tydligare struktur och nyare presentation.
- Ersätta den gamla PHP-lösningen med en statisk sajt (HTML, CSS, JavaScript) utan byggsteg.

## 2. Omfattning
Detta repo gäller **klubbens huvudsajt** (`kortedalamotorklubb`).

- Ingår: startsida med klubbinfo, sektioner, medlemskap, kontakt och länkar.
- Ingår inte: endurosektionens egen tränings-/kalendersida. Den finns i separat repo (`kmkenduro`) och publiceras på `https://harryhaaga12.github.io/kmkenduro/`.
- Ingår inte: tävlingssajten för Annandagsenduron (`kmk_annandagsenduron_2026`-repo/projekt).

## 3. Nuläge (2026)
- Sajt: statisk en-sidesstruktur i `index.html` med ankare (`#om-klubben`, `#sektioner`, `#medlemskap`, `#kontakt`).
- Teknik: ren HTML/CSS/JS, ingen PHP, ingen databas, ingen build.
- Stil: samma visuella grund som KMK Enduro-sidan (färger, typografi, kort/hero), för igenkänning mellan klubbsajt och endurosajt.
- Publicering: förberedd för statisk hosting/GitHub Pages (`.nojekyll` finns).

## 4. Innehåll som ska finnas kvar
- Klubbens intro: “KMK – Mycket kul på två hjul” / klubbens bredd och historia (sedan 1958, tävlingar sedan mitten av 1970-talet).
- Aktuellt: årsmöte (datum/tid/plats) när det är relevant.
- Sektioner: Enduro & motocross, Roadracing, Touring, Supermoto/minimoto.
  - **Enduro & motocross** ska tydligt länka till `https://harryhaaga12.github.io/kmkenduro/`.
- Medlemskap: avgifter (enskild/ungdom/familj), Cardskipper/IdrottOnline-flöde, betalning (Plusgiro/Swish), träningsavgift enduro.
- Kontakt: styrelse (namn/roll/telefon/e-post), besöksadress, öppettider för klubbstugan, e-post.
- Länkar: SVEMO, SMC, Sponsorhuset, Facebook-gruppen för KMK Enduro, stadgar (PDF).

## 5. Struktur i repot
- `index.html` – huvudsidan.
- `assets/css/styles.css` – styling.
- `assets/js/main.js` – liten interaktivitet (mobilmeny, årtal i sidfot).
- `assets/images/` – logotyp och bilder.
- `assets/docs/` – dokument (t.ex. stadgar).
- `README.md` – kort projektinfo och lokal förhandsvisning.
- `PLAN.md` – denna plan.

## 6. Underhåll
- Uppdatera årsmöte/aktuellt i hero-kortet när nytt datum finns.
- Håll kontaktuppgifter, avgifter och betalningsuppgifter aktuella.
- Håll enduro-länken pekande till aktuell endurosajt (`kmkenduro`).
- Om nya dokument/bilder läggs till: placera dem under `assets/docs/` respektive `assets/images/` och använd relativa länkar.
- Vid innehållsändringar: testa lokalt (`python3 -m http.server 8000`) och kontrollera att länkar/bilder fungerar.
