# Tracking (GTM / GA4 / Google Ads)

Google Tag Manager **`GTM-MZH93Q3L`** und Google Analytics 4 **`G-3NQW62RP01`** sind aktiv und bleiben **consent-gated**. `gtm.js` und `gtag.js` laden erst nach ausdrücklicher Zustimmung (`Statistik akzeptieren`). Vorher gibt es keine Anfrage an `googletagmanager.com`.

Die IDs stehen in [`assets/js/tracking.js`](assets/js/tracking.js):

```js
gtmId: "GTM-MZH93Q3L",
ga4Id: "G-3NQW62RP01",
googleAdsId: "",      // optional, z. B. "AW-XXXXXXXXXX"
adsBookingLabel: ""   // optional, z. B. "AbCdEfGhIjKlMnOpQrS"
```

`googleAdsId` und `adsBookingLabel` können später ergänzt werden. Dann lädt zusätzlich die Ads-Konfiguration, ohne den GTM-Container oder GA4 zu ersetzen.

Der DSGVO-Banner (`Nur notwendige` / `Statistik akzeptieren`) erscheint, solange mindestens eine ID gesetzt ist. Die Wahl liegt in `localStorage` (`foerdertante_consent`) und lässt sich über den Footer-Link **Cookie-Einstellungen** ändern.

## Custom Events in GTM

Nach Opt-in schreibt `window.foerdertanteTrack(name, params)` ein GTM-Event auf `window.dataLayer` (`{ event: name, ...params }`) und sendet zusätzlich `gtag("event", name, params)`. In GTM reichen **Custom Event**-Trigger mit genau diesen Namen:

- `booking_cta_click` (`cta_location`) plus Google-Ads-Conversion, wenn `adsBookingLabel` gesetzt ist
- `foerder_check_start`
- `foerder_check_step` (`step_number`, `question_id`)
- `foerder_check_complete` (`recommended_track`)
- `foerder_check_copy_summary` (`recommended_track`)
- `foerder_check_email_lead`
