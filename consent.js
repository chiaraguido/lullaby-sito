/* Lullaby — cookie notice + Pinterest, Google (Analytics, Ads), Microsoft Clarity (all load only after "Accept") */
/* Contatore visite Cloudflare: senza cookie. Le nostre visite non contano: aprire una volta ?me=1 su ogni suo dispositivo (?me=0 per tornare a contare). */
(function () {
  var W = window, me = /[?&]me=([01])/.exec(location.search);
  try { if (me) { if (me[1] === '1') localStorage.setItem('lullaby_me', '1'); else localStorage.removeItem('lullaby_me'); } if (localStorage.getItem('lullaby_me')) return; } catch (e) {}
  if (location.hostname !== 'lullaby.100tak.com' || W.__lbcf) return;
  W.__lbcf = 1;
  var s = document.createElement('script');
  s.type = 'module'; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', '{"token": "d4ed9062fbe64706a89704c7bbe4abb9"}');
  document.head.appendChild(s);
  /* clic su Compra (e sulla striscia dell'app, /click/app/): nel contatore compaiono come pagina /click/compra-base/... o /click/compra-pro/... (fino al 31/12/2026: compra-19 e compra-29) */
  var qui = location.href;
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href*="buy.stripe.com/"],a#app');
    if (!l || !W.__cfBeacon || e.defaultPrevented) return;
    try { qui = location.href; history.pushState(null, '', '/click/' + (l.id === 'app' ? 'app' : 'compra-' + (/28E4gy|4gMaEW|14AeVc|5kQ7sK/.test(l.href) ? 'pro' : 'base')) + location.pathname); } catch (x) { return; }
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || l.target === '_blank') { setTimeout(function () { history.replaceState(null, '', qui); }, 400); return; }
    e.preventDefault();
    setTimeout(function () { history.replaceState(null, '', qui); location.href = l.href; }, 350);
  });
})();
(function () {
  var TAG_ID = '2613520689856';
  var ADS = /^\/(ph|pt-br|ja)\//.test(location.pathname) || /^\/((index|pro|free|thanks)(\.html)?|kakeibo-spreadsheet\/.*|money-tips\/.*)?$/.test(location.pathname); // tag Google Ads: Filippine e pagine inglesi (campagne), come prima
  var KEY = 'lullaby_consent_2'; // 'yes' | 'no'. 26/12/2026: scelta nuova, perche' ora ci sono anche Analytics e Clarity
  var IO = false; try { IO = !!localStorage.getItem('lullaby_me'); } catch (e) {} // dispositivi nostri (?me=1): niente statistiche
  var me = document.currentScript;
  var event = me && me.getAttribute('data-event'); // e.g. "checkout" on thanks.html

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function gtm(id) {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
    document.head.appendChild(s);
  }
  function loadGoogle() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); }; // arguments, mai un array
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', analytics_storage: 'granted', ad_personalization: 'denied' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    gtag('js', new Date());
    if (ADS) gtm('GTM-WH75SV6Q');      // Google Ads AW-18654633991
    if (!IO) gtm('GTM-T7K4HTLP');      // Analytics G-GBN9JJEBV5
  }
  function loadClarity() {
    if (IO || window.clarity) return;
    window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    clarity('set', 'lingua', document.documentElement.lang || 'en');
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.clarity.ms/tag/zz5q2422lq';
    document.head.appendChild(s);
  }
  /* Analytics e Clarity: clic su Compra e acquisto */
  function pro(u) { return /28E4gy|4gMaEW|14AeVc|5kQ7sK/.test(u) || /[?&]p=pro/.test(u); }
  function prezzi() { return /^\/ph\//.test(location.pathname) ? [199, 299, 'PHP'] : /^\/pt-br\//.test(location.pathname) ? [47.9, 69.9, 'BRL'] : /^\/ja\/(index\.html|thanks\.html)?$/.test(location.pathname) ? [500, 500, 'JPY'] : [9, 14, 'EUR']; } // base, Pro, moneta
  function voce(p) { var z = prezzi(); return { currency: z[2], value: p ? z[1] : z[0], items: [{ item_id: p ? 'pro' : 'sheet', item_name: p ? 'Lullaby Pro' : 'Lullaby Sheet', item_variant: document.documentElement.lang || 'en' }] }; }
  function segna(nome, dati) {
    if (IO || get() !== 'yes') return;
    dati.send_to = 'G-GBN9JJEBV5'; // solo Analytics: le conversioni di Google Ads restano com'erano
    if (window.gtag) gtag('event', nome, dati);
    if (window.clarity) clarity('event', nome);
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href*="buy.stripe.com/"]');
    if (l) segna('begin_checkout', voce(pro(l.href)));
  }, true);
  function acquisto() {
    if (event !== 'checkout') return;
    var d = voce(pro(location.search)), m = /cs_[A-Za-z0-9_]+/.exec(location.search), k = 'lullaby_ordine';
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {} // una volta sola, anche se la pagina viene ricaricata
    d.transaction_id = m ? m[0] : 'L' + Date.now();
    segna('purchase', d);
  }

  function loadPinterest() {
    if (IO) return; // 27/12/2026: dispositivi nostri: niente a Pinterest, Google Ads, Analytics, Clarity (le prove d'acquisto non sono clienti)
    loadGoogle();
    loadClarity();
    acquisto();
    if (window.pintrk) return;
    !function(e){if(!window.pintrk){window.pintrk=function(){window.pintrk.queue.push(Array.prototype.slice.call(arguments))};var n=window.pintrk;n.queue=[],n.version="3.0";var t=document.createElement("script");t.async=!0,t.src=e;var r=document.getElementsByTagName("script")[0];r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
    pintrk('load', TAG_ID);
    pintrk('page');
    pintrk('track', 'pagevisit');
    if (event === 'checkout') {
      pintrk('track', 'checkout', { value: prezzi()[/[?&]p=pro/.test(location.search) ? 1 : 0], currency: prezzi()[2], order_quantity: 1 });
    }
  }

  var IT = /^it/i.test(document.documentElement.lang || '');
  var T = window.LULLABY_COOKIE || (IT ? ['Usiamo un solo cookie, di Pinterest, per vedere quali Pin portano qui i visitatori. Nient’altro, e solo se vuoi.', 'No, grazie', 'Va bene'] : ['We use one cookie from Pinterest to see which Pins bring visitors here. Nothing else, and only if you agree.', 'No thanks', 'Accept']);
  var L = {"en":"We use cookies from Pinterest, Google and Microsoft to see where visitors come from and how they use this page: clicks and scrolling are recorded, never what you type. Only if you agree.","it":"Usiamo cookie di Pinterest, Google e Microsoft per vedere da dove arrivano i visitatori e come usano la pagina: registriamo clic e scorrimento, mai quello che scrivi. Solo se vuoi.","fr":"Nous utilisons des cookies de Pinterest, Google et Microsoft pour savoir d’où viennent les visiteurs et comment ils utilisent la page : les clics et le défilement sont enregistrés, jamais ce que tu écris. Seulement si tu es d’accord.","es":"Usamos cookies de Pinterest, Google y Microsoft para saber de dónde vienen las visitas y cómo usan la página: se graban los clics y el desplazamiento, nunca lo que escribes. Solo si aceptas.","de":"Wir verwenden Cookies von Pinterest, Google und Microsoft, um zu sehen, woher Besucher kommen und wie sie die Seite nutzen: Klicks und Scrollen werden aufgezeichnet, nie das, was du eintippst. Nur, wenn du zustimmst.","pt-BR":"Usamos cookies do Pinterest, do Google e da Microsoft para saber de onde vêm os visitantes e como usam a página: cliques e rolagem são gravados, nunca o que você digita. Só se você concordar.","pt":"Usamos cookies do Pinterest, da Google e da Microsoft para saber de onde vêm os visitantes e como usam a página: os cliques e o deslocamento são gravados, nunca o que escreves. Só se aceitares.","nl":"We gebruiken cookies van Pinterest, Google en Microsoft om te zien waar bezoekers vandaan komen en hoe ze de pagina gebruiken: klikken en scrollen worden opgenomen, nooit wat je typt. Alleen als je akkoord gaat.","pl":"Używamy plików cookie od Pinteresta, Google i Microsoftu, żeby widzieć, skąd przychodzą odwiedzający i jak korzystają ze strony: zapisujemy kliknięcia i przewijanie, nigdy to, co wpisujesz. Tylko za twoją zgodą.","id":"Kami memakai cookie dari Pinterest, Google, dan Microsoft untuk melihat dari mana pengunjung datang dan bagaimana mereka memakai halaman ini: klik dan guliran direkam, bukan apa yang kamu ketik. Hanya kalau kamu setuju.","fil":"Gumagamit kami ng cookies mula sa Pinterest, Google at Microsoft para makita kung saan galing ang mga bisita at paano nila ginagamit ang pahina: nire-record ang mga click at pag-scroll, hindi kailanman ang tina-type mo. Kung papayag ka lang.","ja":"訪問元とページの使われ方を知るために、Pinterest、Google、MicrosoftのCookieを使います。クリックとスクロールは記録されますが、入力内容は記録されません。同意した場合のみです。","ko":"방문 경로와 페이지 이용 방식을 알기 위해 Pinterest, Google, Microsoft 쿠키를 사용합니다. 클릭과 스크롤은 기록되지만 입력한 내용은 기록되지 않습니다. 동의하신 경우에만 사용합니다.","hi":"हम Pinterest, Google और Microsoft की कुकी इस्तेमाल करते हैं, यह देखने के लिए कि लोग कहाँ से आते हैं और पेज कैसे इस्तेमाल करते हैं: क्लिक और स्क्रॉल रिकॉर्ड होते हैं, आप जो टाइप करते हैं वह कभी नहीं। सिर्फ़ आपकी सहमति से।","bn":"মানুষ কোথা থেকে আসেন এবং পেজটি কীভাবে ব্যবহার করেন তা দেখতে আমরা Pinterest, Google ও Microsoft-এর কুকি ব্যবহার করি: ক্লিক ও স্ক্রল রেকর্ড হয়, আপনি যা টাইপ করেন তা কখনও নয়। শুধু আপনি রাজি থাকলে।","ur":"ہم Pinterest، Google اور Microsoft کی کوکیز استعمال کرتے ہیں تاکہ معلوم ہو کہ لوگ کہاں سے آتے ہیں اور صفحہ کیسے استعمال کرتے ہیں: کلک اور اسکرول ریکارڈ ہوتے ہیں، جو آپ لکھتے ہیں وہ کبھی نہیں۔ صرف آپ کی رضامندی سے۔","ta":"பார்வையாளர்கள் எங்கிருந்து வருகிறார்கள், பக்கத்தை எப்படிப் பயன்படுத்துகிறார்கள் என்று அறிய Pinterest, Google, Microsoft குக்கீகளைப் பயன்படுத்துகிறோம்: கிளிக்குகளும் ஸ்க்ரோலும் பதிவாகும், நீங்கள் தட்டச்சு செய்வது ஒருபோதும் பதிவாகாது. நீங்கள் ஒப்புக்கொண்டால் மட்டுமே.","ar":"نستخدم ملفات تعريف ارتباط من Pinterest وGoogle وMicrosoft لنعرف من أين يأتي الزوار وكيف يستخدمون الصفحة: تُسجَّل النقرات والتمرير، ولا يُسجَّل أبداً ما تكتبه. فقط إذا وافقت.","fa":"ما از کوکی‌های Pinterest، Google و Microsoft استفاده می‌کنیم تا ببینیم بازدیدکنندگان از کجا می‌آیند و چطور از صفحه استفاده می‌کنند: کلیک‌ها و اسکرول ضبط می‌شوند، اما هرگز آنچه می‌نویسید. فقط اگر موافق باشید.","he":"אנחנו משתמשים בקובצי Cookie של Pinterest, Google ו-Microsoft כדי לראות מאיפה מגיעים המבקרים ואיך הם משתמשים בדף: לחיצות וגלילה מוקלטות, אף פעם לא מה שמקלידים. רק אם תסכימו.","tr":"Ziyaretçilerin nereden geldiğini ve sayfayı nasıl kullandığını görmek için Pinterest, Google ve Microsoft çerezlerini kullanıyoruz: tıklamalar ve kaydırma kaydedilir, yazdıkların asla. Sadece sen onaylarsan.","vi":"Chúng tôi dùng cookie của Pinterest, Google và Microsoft để biết khách đến từ đâu và dùng trang này thế nào: lượt nhấp và cuộn trang được ghi lại, còn những gì bạn gõ thì không bao giờ. Chỉ khi bạn đồng ý.","th":"เราใช้คุกกี้จาก Pinterest, Google และ Microsoft เพื่อดูว่าผู้เข้าชมมาจากไหนและใช้หน้านี้อย่างไร มีการบันทึกการคลิกและการเลื่อนหน้า แต่ไม่บันทึกสิ่งที่คุณพิมพ์ ใช้เฉพาะเมื่อคุณยินยอม","ms":"Kami guna kuki daripada Pinterest, Google dan Microsoft untuk tengok dari mana pengunjung datang dan cara mereka guna halaman ini: klik dan skrol dirakam, bukan apa yang anda taip. Hanya kalau anda setuju.","sw":"Tunatumia kuki za Pinterest, Google na Microsoft kuona wageni wanatoka wapi na wanavyotumia ukurasa huu: mibofyo na kusogeza ukurasa hurekodiwa, kamwe si unachoandika. Ikiwa tu utakubali.","ro":"Folosim cookie-uri de la Pinterest, Google și Microsoft ca să vedem de unde vin vizitatorii și cum folosesc pagina: clicurile și derularea sunt înregistrate, niciodată ce scrii. Doar dacă ești de acord.","hu":"A Pinterest, a Google és a Microsoft sütijeit használjuk, hogy lássuk, honnan jönnek a látogatók, és hogyan használják az oldalt: a kattintásokat és a görgetést rögzítjük, azt soha, amit beírsz. Csak a hozzájárulásoddal.","cs":"Používáme cookies od Pinterestu, Googlu a Microsoftu, abychom viděli, odkud návštěvníci přicházejí a jak stránku používají: zaznamenávají se kliknutí a posouvání, nikdy to, co píšeš. Jen s tvým souhlasem.","sk":"Používame súbory cookie od Pinterestu, Googlu a Microsoftu, aby sme videli, odkiaľ návštevníci prichádzajú a ako stránku používajú: zaznamenávajú sa kliknutia a posúvanie, nikdy to, čo píšeš. Len s tvojím súhlasom.","sv":"Vi använder cookies från Pinterest, Google och Microsoft för att se var besökare kommer ifrån och hur de använder sidan: klick och scrollning spelas in, aldrig det du skriver. Bara om du säger ja.","da":"Vi bruger cookies fra Pinterest, Google og Microsoft til at se, hvor besøgende kommer fra, og hvordan de bruger siden: klik og scroll optages, aldrig det du skriver. Kun hvis du siger ja.","no":"Vi bruker informasjonskapsler fra Pinterest, Google og Microsoft for å se hvor besøkende kommer fra og hvordan de bruker siden: klikk og rulling tas opp, aldri det du skriver. Bare hvis du sier ja.","fi":"Käytämme Pinterestin, Googlen ja Microsoftin evästeitä nähdäksemme, mistä kävijät tulevat ja miten he käyttävät sivua: klikkaukset ja vieritys tallennetaan, ei koskaan sitä, mitä kirjoitat. Vain jos hyväksyt.","el":"Χρησιμοποιούμε cookies από το Pinterest, την Google και τη Microsoft για να δούμε από πού έρχονται οι επισκέπτες και πώς χρησιμοποιούν τη σελίδα: καταγράφονται τα κλικ και η κύλιση, ποτέ αυτά που γράφεις. Μόνο αν συμφωνείς.","uk":"Ми використовуємо файли cookie від Pinterest, Google і Microsoft, щоб бачити, звідки приходять відвідувачі та як вони користуються сторінкою: записуються кліки й прокручування, але ніколи те, що ти вводиш. Тільки за твоєї згоди.","ru":"Мы используем cookie-файлы Pinterest, Google и Microsoft, чтобы видеть, откуда приходят посетители и как они пользуются страницей: записываются клики и прокрутка, но никогда то, что ты вводишь. Только с твоего согласия.","bg":"Използваме бисквитки на Pinterest, Google и Microsoft, за да виждаме откъде идват посетителите и как използват страницата: записват се кликванията и превъртането, никога това, което пишеш. Само с твое съгласие.","sr":"Koristimo kolačiće kompanija Pinterest, Google i Microsoft da bismo videli odakle posetioci dolaze i kako koriste stranicu: beleže se klikovi i skrolovanje, nikada ono što kucaš. Samo ako se složiš.","hr":"Koristimo kolačiće tvrtki Pinterest, Google i Microsoft da vidimo odakle posjetitelji dolaze i kako koriste stranicu: bilježe se klikovi i pomicanje stranice, nikad ono što upisuješ. Samo uz tvoj pristanak.","sl":"Uporabljamo piškotke podjetij Pinterest, Google in Microsoft, da vidimo, od kod prihajajo obiskovalci in kako uporabljajo stran: beležijo se kliki in pomikanje, nikoli to, kar vtipkaš. Samo s tvojim soglasjem.","sq":"Përdorim cookie nga Pinterest, Google dhe Microsoft për të parë nga vijnë vizitorët dhe si e përdorin faqen: regjistrohen klikimet dhe lëvizja në faqe, kurrë ajo që shkruan. Vetëm nëse je dakord.","ca":"Fem servir galetes de Pinterest, Google i Microsoft per saber d’on venen les visites i com fan servir la pàgina: es graven els clics i el desplaçament, mai el que escrius. Només si hi estàs d’acord.","lt":"Naudojame „Pinterest“, „Google“ ir „Microsoft“ slapukus, kad matytume, iš kur ateina lankytojai ir kaip jie naudojasi puslapiu: įrašomi paspaudimai ir slinkimas, bet niekada tai, ką rašai. Tik jei sutinki.","lv":"Mēs izmantojam Pinterest, Google un Microsoft sīkdatnes, lai redzētu, no kurienes nāk apmeklētāji un kā viņi lieto lapu: tiek ierakstīti klikšķi un ritināšana, nekad tas, ko raksti. Tikai ar tavu piekrišanu.","et":"Kasutame Pinteresti, Google’i ja Microsofti küpsiseid, et näha, kust külastajad tulevad ja kuidas nad lehte kasutavad: salvestatakse klõpsud ja kerimine, mitte kunagi see, mida sa kirjutad. Ainult siis, kui oled nõus.","zh-Hans":"我们使用Pinterest、Google和Microsoft的Cookie，了解访问者从哪里来、如何使用本页面：会记录点击和滚动，但绝不记录你输入的内容。只在你同意时使用。","zh-Hant":"我們使用Pinterest、Google和Microsoft的Cookie，了解訪客從哪裡來、如何使用本頁面：會記錄點擊和捲動，但絕不記錄你輸入的內容。只在你同意時使用。"};
  T = [L[document.documentElement.lang] || L.en, T[1], T[2]];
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
/* letture degli articoli del blog: solo somme, senza cookie (Guido, 02/01/2027) */
(function () { if (!/\/money-tips\//.test(location.pathname) || location.hostname !== 'lullaby.100tak.com') return; window.__lq = location.search; var s = document.createElement('script'); s.defer = true; s.src = '/leggi.js?1'; document.head.appendChild(s); })();
