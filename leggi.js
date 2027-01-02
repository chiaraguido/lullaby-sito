/* Quanto si legge ogni articolo: somme anonime, senza cookie e senza salvare niente sul dispositivo (acceso il 02/01/2027) */
(function () {
  var W = window, D = document, m = /\/money-tips\/(?:([a-z0-9-]+)\/)?$/.exec(location.pathname); if (!m || location.hostname !== 'lullaby.100tak.com' && !W.__prova || !navigator.sendBeacon || navigator.webdriver) return;
  try { if (localStorage.getItem('lullaby_me')) return; } catch (e) {}
  var q = new URLSearchParams(W.__lq || location.search), h = '', da = (q.get('da') || q.get('utm_source') || '').toLowerCase(); try { h = new URL(D.referrer).hostname.replace(/^(www|m|l|lm|out)\./, ''); } catch (e) {}
  var M = [[/instagram\.com$/, 'instagram'], [/facebook\.com$|^fb\./, 'facebook'], [/bsky\.app$/, 'bluesky'], [/tiktok\.com$/, 'tiktok'], [/pinterest/, 'pinterest'], [/youtube\.com$|^youtu\.be$/, 'youtube'], [/chatgpt\.com$|openai\.com$/, 'chatgpt'], [/whatsapp\.com$|^wa\.me$/, 'whatsapp'], [/(^|\.)google\.[a-z.]+$/, 'google'], [/bing\.com$/, 'bing'], [/^lullaby\.(100tak\.com|money)$/, 'nostro sito']];
  if (!da && h) { da = h; M.some(function (x) { if (x[0].test(h)) { da = x[1]; return true; } }); } da = (da || 'diretto').replace(/[^a-z0-9 ._-]/g, '').slice(0, 40) || 'diretto';
  var U = W.__prova || 'https://app.lullaby.money/conta-blog', a = m[1] || 'elenco', l = D.documentElement.lang, sec = 0, t0 = 0, fondo = 0, clic = 0, visto = 0, finito = 0;
  function manda(o) { o.a = a; o.l = l; o.d = da; navigator.sendBeacon(U, JSON.stringify(o)); }
  function guarda() { var z = D.querySelector('main') || D.body, r = z.getBoundingClientRect(); fondo = Math.max(fondo, Math.min(100, Math.round((innerHeight - r.top) / Math.max(1, r.height) * 100))); }
  function parte() { if (!D.hidden && !t0) t0 = Date.now(); } function ferma() { if (t0) { sec += (Date.now() - t0) / 1000; t0 = 0; } }
  function chiudi() { ferma(); if (visto && !finito) { finito = 1; manda({ t: 'f', s: Math.round(sec), p: fondo, c: clic }); } }
  addEventListener('scroll', guarda, { passive: true }); D.addEventListener('visibilitychange', function () { D.hidden ? chiudi() : parte(); }); addEventListener('pagehide', chiudi);
  addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('a[href*="lullaby.money/"]'); if (x) clic = 1; }, true);
  parte(); setTimeout(function () { if (!D.hidden) { visto = 1; guarda(); manda({ t: 'v' }); } }, 1500);
})();
