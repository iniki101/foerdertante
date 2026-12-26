/* Fördertante tracking.
   GTM is active (consent-gated). Fill ga4Id / googleAdsId / adsBookingLabel
   when direct GA4 or Google Ads tags go live alongside the container.
   While every ID is empty: no third-party scripts, no cookie banner, no tracking cookies. */
window.FOERDERTANTE_TRACKING = {
  gtmId: "GTM-MZH93Q3L",
  ga4Id: "",           // e.g. "G-XXXXXXXXXX"
  googleAdsId: "",     // e.g. "AW-XXXXXXXXXX"
  adsBookingLabel: ""  // e.g. "AbCdEfGhIjKlMnOpQrS"
};

(function () {
  var cfg = window.FOERDERTANTE_TRACKING || {};
  var gtmId = String(cfg.gtmId || "").trim();
  var ga4Id = String(cfg.ga4Id || "").trim();
  var googleAdsId = String(cfg.googleAdsId || "").trim();
  var adsBookingLabel = String(cfg.adsBookingLabel || "").trim();
  var CONSENT_KEY = "foerdertante_consent";
  var isEn = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  var tagsReady = false;
  var bannerEl = null;

  function trackingConfigured() {
    return !!(gtmId || ga4Id || googleAdsId);
  }

  function readConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  function writeConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {}
  }

  function copy() {
    if (isEn) {
      return {
        title: "Cookies for statistics",
        body: "We only load Google Tag Manager, Google Analytics and Google Ads after you agree. Necessary cookies keep the site working.",
        necessary: "Necessary only",
        accept: "Accept statistics",
        settings: "Cookie settings",
        privacy: "Privacy",
        privacyHref: "/en/privacy"
      };
    }
    return {
      title: "Cookies für Statistik",
      body: "Google Tag Manager, Google Analytics und Google Ads laden wir nur nach Ihrer Zustimmung. Notwendige Speicherung hält die Website funktionsfähig.",
      necessary: "Nur notwendige",
      accept: "Statistik akzeptieren",
      settings: "Cookie-Einstellungen",
      privacy: "Datenschutz",
      privacyHref: "/datenschutz"
    };
  }

  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
  }

  function loadScript(src) {
    var s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function loadTracking() {
    if (tagsReady || !trackingConfigured()) return;
    if (readConsent() !== "statistics") return;
    ensureGtag();
    window.gtag("consent", "default", {
      ad_storage: "denied",
      analytics_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500
    });
    window.gtag("consent", "update", {
      ad_storage: "granted",
      analytics_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted"
    });
    window.gtag("js", new Date());
    if (gtmId) {
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      loadScript("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtmId));
    }
    if (ga4Id || googleAdsId) {
      if (ga4Id) window.gtag("config", ga4Id, { anonymize_ip: true });
      if (googleAdsId) window.gtag("config", googleAdsId);
      loadScript(
        "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4Id || googleAdsId)
      );
    }
    tagsReady = true;
  }

  function canSend() {
    return trackingConfigured() && readConsent() === "statistics";
  }

  window.foerdertanteTrack = function (name, params) {
    params = params || {};
    try {
      if (!canSend()) return;
      ensureGtag();
      window.dataLayer.push(Object.assign({ event: name }, params));
      if (typeof window.gtag === "function") {
        window.gtag("event", name, params);
      }
      if (name === "booking_cta_click" && googleAdsId && adsBookingLabel) {
        window.gtag("event", "conversion", {
          send_to: googleAdsId + "/" + adsBookingLabel,
          cta_location: params.cta_location || ""
        });
      }
    } catch (e) {}
  };

  function inferLocation(el) {
    var explicit = el.getAttribute("data-cta-location");
    if (explicit) return explicit;
    if (el.classList.contains("hbtn") || el.closest("header")) return "header";
    if (el.closest(".hero")) return "hero";
    if (el.closest("#offers") || el.closest(".card")) return "pricing";
    if (el.closest("#result")) return "foerder_check_result";
    if (el.closest("section")) return "section";
    return "page";
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest('[data-track="booking-cta"]');
    if (!a) return;
    window.foerdertanteTrack("booking_cta_click", {
      cta_location: inferLocation(a),
      link_url: a.href || ""
    });
  });

  function injectStyles() {
    if (document.getElementById("ft-consent-style")) return;
    var css = document.createElement("style");
    css.id = "ft-consent-style";
    css.textContent =
      ".ft-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:90;max-width:560px;margin:0 auto;background:var(--surface,#fff);color:var(--ink,#17181C);border:1px solid var(--border,#DFE1E6);border-radius:14px;padding:18px 18px 16px;box-shadow:0 12px 40px rgba(23,24,28,.16);box-sizing:border-box}" +
      ".ft-consent h2{font:600 16px/1.3 Inter,sans-serif;margin:0 0 8px;color:var(--ink,#17181C)}" +
      ".ft-consent p{margin:0 0 14px;font:400 14px/1.55 Inter,sans-serif;color:var(--text,#44464E)}" +
      ".ft-consent-actions{display:flex;flex-wrap:wrap;gap:8px}" +
      ".ft-consent button{min-height:44px;padding:0 16px;border-radius:10px;font:600 14px Inter,sans-serif;cursor:pointer}" +
      ".ft-consent .ft-nec{border:1.5px solid var(--ink,#17181C);background:var(--surface,#fff);color:var(--ink,#17181C)}" +
      ".ft-consent .ft-acc{border:0;background:var(--btn,#1F45B5);color:var(--on-accent,#fff)}" +
      ".ft-consent a{color:var(--accent,#1F45B5)}" +
      ".ft-cookie-settings{background:none;border:0;padding:0;margin:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}" +
      "@media (max-width:720px){.ft-consent{left:12px;right:12px;bottom:12px}.ft-consent-actions button{flex:1 1 140px}}";
    document.head.appendChild(css);
  }

  function hideBanner() {
    if (bannerEl) bannerEl.hidden = true;
  }

  function showBanner() {
    injectStyles();
    var t = copy();
    if (!bannerEl) {
      bannerEl = document.createElement("div");
      bannerEl.className = "ft-consent";
      bannerEl.setAttribute("role", "dialog");
      bannerEl.setAttribute("aria-labelledby", "ft-consent-title");
      bannerEl.innerHTML =
        '<h2 id="ft-consent-title"></h2><p></p><p class="ft-consent-privacy" style="margin:-6px 0 14px;font-size:13px"></p><div class="ft-consent-actions"><button type="button" class="ft-nec"></button><button type="button" class="ft-acc"></button></div>';
      document.body.appendChild(bannerEl);
      bannerEl.querySelector(".ft-nec").addEventListener("click", function () {
        writeConsent("necessary");
        hideBanner();
      });
      bannerEl.querySelector(".ft-acc").addEventListener("click", function () {
        writeConsent("statistics");
        hideBanner();
        loadTracking();
      });
    }
    bannerEl.querySelector("h2").textContent = t.title;
    bannerEl.querySelector("p").textContent = t.body;
    bannerEl.querySelector(".ft-consent-privacy").innerHTML =
      '<a href="' + t.privacyHref + '">' + t.privacy + "</a>";
    bannerEl.querySelector(".ft-nec").textContent = t.necessary;
    bannerEl.querySelector(".ft-acc").textContent = t.accept;
    bannerEl.hidden = false;
  }

  function addFooterLink() {
    if (!trackingConfigured()) return;
    if (document.querySelector("[data-cookie-settings]")) return;
    injectStyles();
    var t = copy();
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ft-cookie-settings";
    btn.setAttribute("data-cookie-settings", "true");
    btn.textContent = t.settings;
    btn.addEventListener("click", function () {
      showBanner();
    });
    var host = document.querySelector(".foot-copy") || document.querySelector("footer .wrap") || document.querySelector("footer");
    if (!host) return;
    if (host.classList.contains("foot-copy")) {
      host.appendChild(document.createTextNode(" · "));
      host.appendChild(btn);
    } else {
      var wrap = document.createElement("p");
      wrap.style.cssText = "margin:12px 0 0;font:400 14px/1.5 Inter,sans-serif;color:var(--muted,#535864)";
      wrap.appendChild(btn);
      host.appendChild(wrap);
    }
  }

  function boot() {
    if (!trackingConfigured()) return;
    addFooterLink();
    var consent = readConsent();
    if (consent === "statistics") loadTracking();
    else if (consent !== "necessary") showBanner();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
