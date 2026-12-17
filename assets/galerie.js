/* Großansicht für die Galerien: Klick auf ein Bild zeigt es groß.
   Pfeiltasten oder Wischen blättern, Esc schließt. Ohne JavaScript öffnet der Link einfach das Bild. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.galerie .werk > a'));
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var en = document.documentElement.lang === 'en';
  var T = en
    ? { titel: 'Large view', zu: 'Close ✕', zurueck: 'Previous picture', weiter: 'Next picture', bild: 'Picture ', von: ' of ' }
    : { titel: 'Großansicht', zu: 'Schließen ✕', zurueck: 'Vorheriges Bild', weiter: 'Nächstes Bild', bild: 'Bild ', von: ' von ' };

  var dlg = document.createElement('dialog');
  dlg.className = 'grossansicht';
  dlg.setAttribute('aria-label', T.titel);
  dlg.innerHTML =
    '<p class="zaehler" aria-live="polite"></p>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button type="button" class="schliessen">' + T.zu + '</button>' +
    '<button type="button" class="zurueck" aria-label="' + T.zurueck + '">‹</button>' +
    '<button type="button" class="weiter" aria-label="' + T.weiter + '">›</button>';
  document.body.appendChild(dlg);

  var img = dlg.querySelector('img');
  var cap = dlg.querySelector('figcaption');
  var zaehler = dlg.querySelector('.zaehler');
  var aktuell = 0;

  function zeige(i) {
    aktuell = (i + links.length) % links.length;
    var a = links[aktuell];
    var klein = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = klein ? klein.alt : '';
    var fc = a.parentNode.querySelector('figcaption');
    cap.innerHTML = fc ? fc.innerHTML : '';
    zaehler.textContent = T.bild + (aktuell + 1) + T.von + links.length;
    [aktuell + 1, aktuell - 1].forEach(function (n) {
      var nb = links[(n + links.length) % links.length];
      if (nb) { var p = new Image(); p.src = nb.getAttribute('href'); }
    });
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      zeige(i);
      dlg.showModal();
    });
  });

  dlg.querySelector('.schliessen').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.zurueck').addEventListener('click', function () { zeige(aktuell - 1); });
  dlg.querySelector('.weiter').addEventListener('click', function () { zeige(aktuell + 1); });

  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { zeige(aktuell + 1); }
    if (e.key === 'ArrowLeft') { zeige(aktuell - 1); }
  });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.tagName === 'FIGURE') dlg.close();
  });

  dlg.addEventListener('close', function () {
    var a = links[aktuell];
    if (a) a.focus();
  });

  var startX = null;
  dlg.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) zeige(aktuell + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
