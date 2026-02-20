import { createContext, useState, useContext, useEffect } from "react";

// Create Context
const ConsentContext = createContext();

// Replace the useState with a constant
const isDevelopment = true; 

export const ConsentProvider = ({ children }) => {
  const [consent, setConsent] = useState({
    accepted: null,
    analytics: false,
    marketing: false
  });

  useEffect(() => {
    // Retrieve consent status from local storage
    const savedConsent = localStorage.getItem("userConsent");
    if (savedConsent !== null) {
      const parsedConsent = JSON.parse(savedConsent);
      setConsent(parsedConsent);

      
      // Only load scripts if NOT in development mode
      if (!isDevelopment) {
        if (parsedConsent.analytics) loadAnalyticsScripts();
        if (parsedConsent.marketing) loadMarketingScripts();
      } else {
  
      }
    }
  }, []);

  const handleConsent = (userConsent) => {

    setConsent(userConsent);
    localStorage.setItem("userConsent", JSON.stringify(userConsent));
    
    if (!isDevelopment) {
      if (userConsent.analytics) loadAnalyticsScripts();
      if (userConsent.marketing) loadMarketingScripts();
    } else {
    
    }
  };

  const loadAnalyticsScripts = () => {
    if (isDevelopment) {
     
      return;
    }
    
    // Load Google Analytics
    const gaScript = document.createElement("script");
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`;
    gaScript.async = true;
    document.head.appendChild(gaScript);

    gaScript.onload = () => {
      window.dataLayer = window.dataLayer || [];
      function gtag() {
        window.dataLayer.push(arguments);
      }
      gtag("js", new Date());
      gtag("config", "G-XXXXXXXXXX");
    };

    // Load Google Tag Manager
    (function (w, d, s, l, i) {
      w[l] = w[l] || [];
      w[l].push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s),
        dl = l != "dataLayer" ? "&l=" + l : "";
      j.async = true;
      j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
      f.parentNode.insertBefore(j, f);
    })(window, document, "script", "dataLayer", "GTM-XXXXXXX");

    // Google Tag Manager noscript
    const gtmNoScript = document.createElement("noscript");
    gtmNoScript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
    document.body.appendChild(gtmNoScript);
  };

  const loadMarketingScripts = () => {
    if (isDevelopment) {
     
      return;
    }
    // Load Meta Pixel
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      "script",
      "https://connect.facebook.net/en_US/fbevents.js"
    );
    fbq("init", "YOUR_PIXEL_ID");
    fbq("track", "PageView");

    // Meta Pixel noscript
    const fbPixelNoScript = document.createElement("noscript");
    fbPixelNoScript.innerHTML = `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1" />`;
    document.body.appendChild(fbPixelNoScript);
  };

  return (
    <ConsentContext.Provider value={{ consent, handleConsent }}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => useContext(ConsentContext);
