/* Lullaby — cookie notice + Pinterest tag (loads only after "Accept") */
/* Contatore visite Cloudflare: senza cookie. Le visite di Guido non contano: aprire una volta ?me=1 su ogni suo dispositivo (?me=0 per tornare a contare). */
(function () {
  var W = window, me = /[?&]me=([01])/.exec(location.search);
  try { if (me) { if (me[1] === '1') localStorage.setItem('lullaby_me', '1'); else localStorage.removeItem('lullaby_me'); } if (localStorage.getItem('lullaby_me')) return; } catch (e) {}
  if (location.hostname !== 'lullaby.100tak.com' || W.__lbcf) return;
  W.__lbcf = 1;
  var s = document.createElement('script');
  s.type = 'module'; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "d4ed9062fbe64706a89704c7bbe4abb9"}');
  document.head.appendChild(s);
  /* clic su Compra: nel contatore compaiono come pagina /click/compra-19/... o /click/compra-29/... */
  var qui = location.href;
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href*="buy.stripe.com/"]');
    if (!l || !W.__cfBeacon || e.defaultPrevented) return;
    try { qui = location.href; history.pushState(null, '', '/click/compra-' + (/4gMaEW|14AeVc/.test(l.href) ? '29' : '19') + location.pathname); } catch (x) { return; }
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || l.target === '_blank') { setTimeout(function () { history.replaceState(null, '', qui); }, 400); return; }
    e.preventDefault();
    setTimeout(function () { history.replaceState(null, '', qui); location.href = l.href; }, 350);
  });
})();
(function () {
  var TAG_ID = '2613520689856';
  var PH = /^\/ph\//.test(location.pathname); // Filippine: anche il tag Google (campagna Google Ads), quindi consenso a parte
  var EN = /^\/((index|pro|free)\.html|kakeibo-spreadsheet\/.*|money-tips\/.*)?$/.test(location.pathname); // pagine inglesi: anche il tag Google (campagna Sudafrica)
  try { if (/^\/thanks(\.html)?$/.test(location.pathname) && localStorage.getItem('lullaby_consent_en')) EN = true; } catch (e) {} // grazie: solo per chi ha gia' scelto nelle pagine inglesi
  var KEY = PH ? 'lullaby_consent_ph' : EN ? 'lullaby_consent_en' : 'lullaby_consent'; // 'yes' | 'no'
  var me = document.currentScript;
  var event = me && me.getAttribute('data-event'); // e.g. "checkout" on thanks.html

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGoogle() {
    if (!(PH || EN) || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); }; // arguments, mai un array
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', analytics_storage: 'granted', ad_personalization: 'denied' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WH75SV6Q';
    document.head.appendChild(s);
  }

  function loadPinterest() {
    loadGoogle();
    if (window.pintrk) return;
    !function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
    pintrk('load', TAG_ID);
    pintrk('page');
    pintrk('track', 'pagevisit');
    if (event === 'checkout') {
      pintrk('track', 'checkout', { value: /^\/ph\//.test(location.pathname) ? (/[?&]p=pro/.test(location.search) ? 299 : 199) : /[?&]p=pro/.test(location.search) ? 29 : 19, currency: /^\/ph\//.test(location.pathname) ? 'PHP' : 'EUR', order_quantity: 1 });
    }
  }

  var IT = /^it/i.test(document.documentElement.lang || '');
  var T = window.LULLABY_COOKIE || (IT ? ['Usiamo un solo cookie, di Pinterest, per vedere quali Pin portano qui i visitatori. Nient’altro, e solo se vuoi.', 'No, grazie', 'Va bene'] : ['We use one cookie from Pinterest to see which Pins bring visitors here. Nothing else, and only if you agree.', 'No thanks', 'Accept']);
  if (EN) T = ['We use cookies from Pinterest and Google to see which Pins or ads bring visitors here. Nothing else, and only if you agree.', 'No thanks', 'Accept'];
  function banner() {
    if (document.getElementById('lb-cookie')) return;
    var css = document.createElement('style');
    css.textContent =
      '#lb-cookie{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:50;' +
      'background:#FFFDFA;border:1px solid #E6D6CC;border-radius:12px;box-shadow:0 6px 24px rgba(27,42,74,.12);' +
      'padding:14px 16px;font:14px/1.45 "Quattrocento Sans",system-ui,sans-serif;color:#2B2B2B;' +
      'display:flex;gap:12px;align-items:center;flex-wrap:wrap}' +
      '#lb-cookie p{margin:0;flex:1 1 260px}' +
      '#lb-cookie button{font:700 14px "Quattrocento Sans",system-ui,sans-serif;border-radius:8px;padding:8px 14px;cursor:pointer}' +
      '#lb-yes{background:#1B2A4A;color:#FBF6F1;border:1px solid #1B2A4A}' +
      '#lb-no{background:transparent;color:#1B2A4A;border:1px solid #E6D6CC}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'lb-cookie';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies');
    d.innerHTML =
      '<p>' + T[0] + '</p>' +
      '<button id="lb-no" type="button">' + T[1] + '</button>' +
      '<button id="lb-yes" type="button">' + T[2] + '</button>';
    document.body.appendChild(d);
    document.getElementById('lb-yes').onclick = function () { set('yes'); d.remove(); loadPinterest(); };
    document.getElementById('lb-no').onclick = function () { set('no'); d.remove(); };
  }

  // Footer link "Cookies" (any element with data-cookie-settings) reopens the choice
  window.lullabyCookies = function () { try { localStorage.removeItem(KEY); } catch (e) {} banner(); };

  function start() {
    var c = get();
    if (c === 'yes') loadPinterest();
    else if (c !== 'no') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
/* Avviso sulle mail: solo dove c'è un pulsante d'acquisto */
(function () {
  function vai() { if (!document.querySelector('a[href*="buy.stripe.com/"]')) return; var s = document.createElement('script'); s.src = '/mail.js'; document.body.appendChild(s); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vai); else vai();
})();
