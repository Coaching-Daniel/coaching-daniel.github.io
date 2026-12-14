/* Auswahl des Kontaktwegs (WhatsApp, E-Mail, Anruf) für Erstgespräch und Pay it forward.
   Ohne JavaScript bleiben die Buttons normale E-Mail-Links. */
(function () {
  var MAIL = 'coaching@daniel-oesterreich.de';
  var TEL = '+4915630058973';
  var TEL_SHOW = '+49 1563 0058973';
  var WA_BASE = 'https://wa.me/4915630058973?text=';

  /* Je nach Button: Betreff (Anfang), Überschrift-Zeile, Einleitung, WhatsApp-Text */
  var TYPES = [
    { key: 'Anfrage Wandercoaching', subject: 'Anfrage Wandercoaching – Studien- und Berufswahl',
      eyebrow: 'Wandercoaching',
      sub: 'Für die Studien- und Berufswahl. Such dir den Weg aus, der für dich am leichtesten ist.',
      wa: 'Hallo Daniel, ich interessiere mich für das Wandercoaching zur Studien- und Berufswahl.' },
    { key: 'Anfrage Erstgespr', subject: 'Anfrage Erstgespräch – Coaching in der Natur',
      eyebrow: 'Kostenloses Erstgespräch',
      sub: '30 Minuten, telefonisch oder bei einem Spaziergang. Such dir den Weg aus, der für dich am leichtesten ist.',
      wa: 'Hallo Daniel, ich interessiere mich für ein Erstgespräch.' },
    { key: 'Pay it forward – Coaching mitzahlen', subject: 'Pay it forward – Coaching mitzahlen',
      eyebrow: 'Pay it forward',
      sub: 'Schön, dass du ein Coaching mitzahlen möchtest. Such dir den Weg aus, der für dich am leichtesten ist.',
      wa: 'Hallo Daniel, ich möchte bei Pay it forward ein Coaching mitzahlen.' },
    { key: 'Pay it forward – vertrauliche', subject: 'Pay it forward – vertrauliche Anfrage',
      eyebrow: 'Pay it forward',
      sub: 'Deine Anfrage bleibt vertraulich. Ein, zwei Sätze reichen, alles Weitere besprechen wir persönlich.',
      wa: 'Hallo Daniel, ich habe eine vertrauliche Anfrage zu Pay it forward.' }
  ];
  function typeOf(href) {
    var m = href.match(/[?&]subject=([^&]*)/); if (!m) return null;
    var subj = decodeURIComponent(m[1]);
    for (var i = 0; i < TYPES.length; i++) if (subj.indexOf(TYPES[i].key) === 0) return TYPES[i];
    return null;
  }

  var links = Array.prototype.filter.call(document.querySelectorAll('a[href^="mailto:' + MAIL + '?subject="]'), function (a) { return typeOf(a.getAttribute('href')); });
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var ico = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19l1.3-3.6A7.5 7.5 0 1 1 8.6 18.7z"/><path d="M9 10.5c.3 1.6 1.9 3.2 3.5 3.5l1.2-1 1.6.8"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-2z"/></svg>'
  };

  var d = document.createElement('dialog');
  d.className = 'kw';
  d.setAttribute('aria-labelledby', 'kw-title');
  d.innerHTML =
    '<button type="button" class="kw-close" aria-label="Schließen">×</button>' +
    '<span class="eyebrow kw-eyebrow"></span>' +
    '<h2 id="kw-title">Wie magst du dich melden?</h2>' +
    '<p class="kw-sub"></p>' +
    '<a class="kw-opt kw-wa" href="#" target="_blank" rel="noopener">' + ico.wa +
      '<span><strong>WhatsApp</strong><em>Schreib mir eine kurze Nachricht</em></span></a>' +
    '<div class="kw-opt kw-mail">' + ico.mail +
      '<span><strong>E-Mail</strong><em class="kw-addr">' + MAIL + '</em>' +
      '<span class="kw-actions"><button type="button" class="kw-copy">Adresse kopieren</button>' +
      '<a class="kw-mailto" href="#">Mail-Programm öffnen</a></span></span></div>' +
    '<a class="kw-opt" href="tel:' + TEL + '">' + ico.tel +
      '<span><strong>Anrufen</strong><em>' + TEL_SHOW + '</em></span></a>' +
    '<p class="kw-note">Für die erste Nachricht reichen ein paar Sätze.</p>';
  document.body.appendChild(d);

  var copyBtn = d.querySelector('.kw-copy');
  copyBtn.addEventListener('click', function () {
    function done() { copyBtn.textContent = 'Kopiert ✓'; setTimeout(function () { copyBtn.textContent = 'Adresse kopieren'; }, 2500); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(MAIL).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var r = document.createRange(); r.selectNodeContents(d.querySelector('.kw-addr'));
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); done(); } catch (e) {}
    }
  });

  d.querySelector('.kw-close').addEventListener('click', function () { d.close(); });
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var t = typeOf(a.getAttribute('href'));
      d.querySelector('.kw-eyebrow').textContent = t.eyebrow;
      d.querySelector('.kw-sub').textContent = t.sub;
      d.querySelector('.kw-wa').href = WA_BASE + encodeURIComponent(t.wa);
      d.querySelector('.kw-mailto').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(t.subject);
      var nav = document.getElementById('menu');
      if (nav) nav.classList.remove('open');
      d.showModal();
      d.querySelector('.kw-opt').focus();
    });
  });
})();
