# Frameworks website

Statische website gebouwd met [Astro](https://astro.build) en gewone CSS.

## Lokaal starten

Je hebt [Node.js](https://nodejs.org) 22 of nieuwer nodig.

```bash
npm install
```

```bash
npm run dev
```

Open daarna http://localhost:4321.

Een productiebuild maak je met `npm run build` (de site komt in de map `dist/`). Met `npm run preview` bekijk je die build lokaal.

## Teksten en gegevens aanpassen

Alle teksten, pakketten, prijzen en contactgegevens staan in **`src/data/site.json`**. Daar pas je ze aan zonder code aan te raken.

- **WhatsApp-nummer:** `config.whatsapp`, in internationaal formaat zonder `+` of spaties (bijvoorbeeld `31612345678`). De knoppen maken er zelf `https://wa.me/...` van.
- **Telefoon, e-mail, KvK, adres en socials:** ook onder `config`.
- **Domein:** `config.siteUrl` (wordt gebruikt voor canonical-links, Open Graph en structured data).
- **Video in de hero:** zet een bestand in `public/video/` en vul `hero.video.src` in, bijvoorbeeld `/video/reel.mp4`. Vul `poster` in met een stilstaand beeld.
- **Ons werk:** per kaart `image` of `video` invullen, plus een `alt`-tekst die beschrijft wat je ziet.
- **Klantlogo's:** zet de bestanden in `public/klanten/` en vul `image` in.

Zoek in je editor op `[` om alle placeholders te vinden die nog ingevuld moeten worden.

## Logo en favicons

De logobestanden staan in `public/logo/` (bijgesneden uit het aangeleverde ontwerp). De favicons (`favicon.ico`, `favicon-32.png`, `favicon-192.png`) en `apple-touch-icon.png` staan in `public/` en zijn gemaakt van het oranje beeldmerk. `public/og-image.png` is de afbeelding die verschijnt als iemand een link deelt.

## Online zetten op Vercel

De code staat op GitHub: `collinholleman/frameworks`.

1. Log in op [Vercel](https://vercel.com) met je GitHub-account.
2. Kies **Add New → Project** en importeer de repository `frameworks`.
3. Vercel herkent Astro vanzelf (build command `npm run build`, output `dist`). Klik op **Deploy**.
4. Koppel je eigen domein onder **Settings → Domains** en zet dat domein ook in `config.siteUrl`.

Elke push naar `main` zet Vercel automatisch online. Andere branches krijgen een eigen preview-link.

## Contactformulier (Web3Forms)

Het formulier op `/contact` verstuurt berichten via [Web3Forms](https://web3forms.com) naar je mailbox. Dat werkt op elke host.

1. Vul op web3forms.com het e-mailadres in waar berichten naartoe moeten. Je krijgt een sleutel (access key) per mail.
2. Zet die sleutel in `src/data/site.json` bij `config.form.accessKey`. De sleutel mag openbaar in de site staan.

Na het versturen komt de bezoeker op `/bedankt`. Gaat er iets mis, dan verschijnt er een foutmelding met de vraag om te appen of te bellen.

`netlify.toml` staat er nog voor het geval je ooit naar Netlify wilt. Op Vercel doet dat bestand niets.
