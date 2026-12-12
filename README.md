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

## Online zetten op Netlify

1. Zet het project in een Git-repository (GitHub, GitLab of Bitbucket).
2. Log in op [Netlify](https://app.netlify.com) en kies **Add new site → Import an existing project**.
3. Kies de repository. Netlify leest de instellingen uit `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Klik op **Deploy**. Bij elke push naar de hoofdbranch wordt de site opnieuw gebouwd.
5. Koppel je eigen domein onder **Domain management** en zet dat domein ook in `config.siteUrl`.

Het contactformulier op `/contact` werkt via Netlify Forms. Netlify herkent het formulier vanzelf tijdens de build. Inzendingen zie je in Netlify onder **Forms**. Daar stel je ook e-mailmeldingen in. Na het versturen komt de bezoeker op `/bedankt`.

**Let op bij Vercel:** Netlify Forms werkt alleen op Netlify. Zet je de site op Vercel, dan moet het formulier naar een andere dienst (bijvoorbeeld Formspree of Web3Forms).
