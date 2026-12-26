# Tracking aktivieren (GA4 / Google Ads)

Solange alle IDs leer sind, lädt die Website **keine** Tracking-Skripte und zeigt **keinen** Cookie-Banner.

Wenn Ineke im Januar GA4 und/oder Google Ads einschaltet, in [`assets/js/tracking.js`](assets/js/tracking.js) genau diese drei Zeilen füllen:

```js
ga4Id: "G-XXXXXXXXXX",
googleAdsId: "AW-XXXXXXXXXX",
adsBookingLabel: "AbCdEfGhIjKlMnOpQrS"
```

Danach erscheint der DSGVO-Banner (`Nur notwendige` / `Statistik akzeptieren`). `gtag.js` lädt erst nach Zustimmung. Die Wahl liegt in `localStorage` und lässt sich über den Footer-Link **Cookie-Einstellungen** ändern.

## Events nach Opt-in

- `foerder_check_start`
- `foerder_check_step` (`step_number`, `question_id`)
- `foerder_check_complete` (`recommended_track`)
- `foerder_check_email_lead`
- `booking_cta_click` (`cta_location`) plus Google-Ads-Conversion, wenn `adsBookingLabel` gesetzt ist

`foerder_check_copy_summary` ist vorbereitet, falls der Kopier-Button später ergänzt wird.
