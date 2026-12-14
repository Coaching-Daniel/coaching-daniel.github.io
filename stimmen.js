/* Stimmen-Slider: wechselt automatisch, per Pfeil, Punkt, Wischen oder Tastatur */
(function () {
  var root = document.querySelector('.stimmen');
  if (!root) return;
  var track = root.querySelector('.stimmen-track');
  var slides = track.querySelectorAll('.stimme-card');
  var dotsBox = root.querySelector('.stimmen-dots');
  var INTERVAL = 9000;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null, paused = false;

  if (slides.length < 2) { root.querySelector('.stimmen-nav').hidden = true; return; }

  var dots = Array.prototype.map.call(slides, function (s, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Stimme ' + (i + 1));
    b.addEventListener('click', function () { go(i); restart(); });
    dotsBox.appendChild(b);
    return b;
  });

  function current() { return Math.round(track.scrollLeft / track.clientWidth); }
  function go(i) {
    var n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  }
  function mark() {
    var c = current();
    dots.forEach(function (d, i) { d.setAttribute('aria-current', i === c ? 'true' : 'false'); });
  }
  function start() { if (!reduce && !timer) timer = setInterval(function () { if (!paused) go(current() + 1); }, INTERVAL); }
  function restart() { clearInterval(timer); timer = null; start(); }

  root.querySelectorAll('.stimmen-btn').forEach(function (b) {
    b.addEventListener('click', function () { go(current() + Number(b.dataset.dir)); restart(); });
  });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current() + 1); restart(); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(current() - 1); restart(); }
  });
  var t;
  track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(mark, 60); }, { passive: true });
  root.addEventListener('mouseenter', function () { paused = true; });
  root.addEventListener('mouseleave', function () { paused = false; });
  root.addEventListener('focusin', function () { paused = true; });
  root.addEventListener('focusout', function () { paused = false; });
  track.addEventListener('touchstart', function () { restart(); }, { passive: true });
  document.addEventListener('visibilitychange', function () { paused = document.hidden; });

  mark();
  start();
})();
