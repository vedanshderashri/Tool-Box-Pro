/* ==========================================================================
   I love tools - Google AdSense Integration Point
   ==========================================================================
   IMPORTANT:
   1. Keep advertisement placeholders empty until your Google AdSense account
      is approved and you have received your official Publisher ID.
   2. Replace 'ca-pub-XXXXXXXXXXXXXXXX' below with your real Publisher ID,
      and set ENABLE_ADSENSE = true when ready.
   3. Do not encourage clicks, disguise ads as buttons, or place ads in
      misleading positions.
   ========================================================================== */
(function () {
  'use strict';

  const ENABLE_ADSENSE = false;
  const ADSENSE_CLIENT_ID = 'ca-pub-XXXXXXXXXXXXXXXX';

  if (ENABLE_ADSENSE && ADSENSE_CLIENT_ID !== 'ca-pub-XXXXXXXXXXXXXXXX') {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADSENSE_CLIENT_ID);
    script.crossOrigin = 'anonymous';
    document.head.appendChild(script);
  }
})();
