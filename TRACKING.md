# Tracking (GTM / GA4 / Google Ads)

Google Tag Manager **`GTM-MZH93Q3L`** ist aktiv und bleibt **consent-gated**. `gtm.js` lädt erst nach ausdrücklicher Zustimmung (`Statistik akzeptieren`). Vorher gibt es keine Anfrage an `googletagmanager.com`.

Die IDs stehen in [`assets/js/tracking.js`](assets/js/tracking.js):

```js
gtmId: "GTM-MZH93Q3L",
ga4Id: "",            // optional, z. B. "G-XXXXXXXXXX"
googleAdsId: "",      // optional, z. B. "AW-XXXXXXXXXX"
adsBookingLabel: ""   // optional, z. B. "AbCdEfGhIjKlMnOpQrS"
```

`ga4Id`, `googleAdsId` und `adsBookingLabel` können später ergänzt werden. Dann lädt zusätzlich `gtag.js`, ohne den GTM-Container zu ersetzen.

Der DSGVO-Banner (`Nur notwendige` / `Statistik akzeptieren`) erscheint, solange mindestens eine ID gesetzt ist. Die Wahl liegt in `localStorage` (`foerdertante_consent`) und lässt sich über den Footer-Link **Cookie-Einstellungen** ändern.

## Custom Events in GTM

Nach Opt-in schreibt `window.foerdertanteTrack(name, params)` ein GTM-Event auf `window.dataLayer` (`{ event: name, ...params }`) und sendet zusätzlich `gtag("event", name, params)`. In GTM reichen **Custom Event**-Trigger mit genau diesen Namen:

- `booking_cta_click` (`cta_location`) plus Google-Ads-Conversion, wenn `adsBookingLabel` gesetzt ist
- `foerder_check_start`
- `foerder_check_step` (`step_number`, `question_id`)
- `foerder_check_complete` (`recommended_track`)
- `foerder_check_copy_summary` (`recommended_track`)
- `foerder_check_email_lead`
