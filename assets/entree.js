/* Écran d'entrée et parcours filtré.
   Le site ne s'ouvre plus sur une page longue : une marque, une phrase, deux
   actions. Le contenu n'apparaît qu'après un clic, filtré par profil. */

(function () {
  'use strict';
  var D = window.PROPOSITIONS;
  var entree = document.getElementById('entree');
  var corps = document.body;
  /* Lenis pilote le défilement : on bloque aussi par style en ligne, qui prime sur les feuilles. */
  function verrouiller() {
    document.documentElement.style.overflow = 'hidden';
    corps.style.overflow = 'hidden';
  }
  function deverrouiller() {
    document.documentElement.style.overflow = '';
    corps.style.overflow = '';
  }
  if (entree) {
    corps.classList.add('entree-on');
    document.documentElement.classList.add('entree-on');
    verrouiller();
  }

  function montrer(id) {
    var pages = document.querySelectorAll('.pg');
    for (var i = 0; i < pages.length; i++) pages[i].classList.remove('on');
    var cible = document.getElementById('pg-' + id);
    if (cible) cible.classList.add('on');
    window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  }

  function fermerEntree() {
    if (!entree) return;
    entree.classList.add('sortie');
    corps.classList.remove('entree-on');
    document.documentElement.classList.remove('entree-on');
    deverrouiller();
    window.setTimeout(function () {
      entree.parentNode && entree.parentNode.removeChild(entree);
    }, 420);
  }

  function ouvrirChoix() {
    fermerEntree();
    montrer('choix');
    var premier = document.querySelector('.profil');
    if (premier) premier.focus();
  }

  /* ── construction du choix ── */
  var liste = document.getElementById('profils');
  var zone = document.getElementById('offres');
  var actif = null;

  function carte(id) {
    var o = D.offres[id];
    if (!o) return '';
    return '<article class="offre">' +
      '<div class="offre-tete"><h3>' + o.titre + '</h3><span class="offre-prix">' + o.prix + '</span></div>' +
      '<p class="offre-promesse">' + o.promesse + '</p>' +
      '<p class="offre-detail"><b>Ce que vous recevez</b>' + o.livrable + '</p>' +
      '<p class="offre-detail"><b>Délai</b>' + o.delai + '</p>' +
      '<div class="offre-pied"><span class="offre-statut">' + o.statut + '</span>' +
      '<button type="button" class="offre-cta" data-offre="' + id + '">En parler →</button></div>' +
      '</article>';
  }

  function choisir(id) {
    actif = id;
    var p = null;
    D.profils.forEach(function (x) { if (x.id === id) p = x; });
    if (!p) return;
    Array.prototype.forEach.call(document.querySelectorAll('.profil'), function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.profil === id));
    });
    zone.innerHTML = p.offres.map(carte).join('');
    zone.classList.add('on');
    Array.prototype.forEach.call(zone.querySelectorAll('[data-offre]'), function (b) {
      b.addEventListener('click', function () {
        var o = D.offres[b.dataset.offre];
        var msg = document.getElementById('q-msg');
        if (msg) msg.value = 'Je souhaite en savoir plus : ' + o.titre + ' (' + o.prix + ').';
        var page = document.getElementById('pg-contact');
        var pages = document.querySelectorAll('.pg');
        for (var i = 0; i < pages.length; i++) pages[i].classList.remove('on');
        if (page) page.classList.add('on');
        window.scrollTo(0, 0);
      });
    });
    zone.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  if (liste) {
    D.profils.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'profil';
      b.dataset.profil = p.id;
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<b>' + p.nom + '</b><span>' + p.phrase + '</span>';
      b.addEventListener('click', function () { choisir(p.id); });
      liste.appendChild(b);
    });
  }

  var btnVoir = document.getElementById('entree-voir');
  if (btnVoir) btnVoir.addEventListener('click', ouvrirChoix);

  var btnAcces = document.getElementById('entree-acces');
  if (btnAcces) btnAcces.addEventListener('click', function () {
    fermerEntree();
    montrer('contact');
  });

  var retour = document.getElementById('choix-retour');
  if (retour) retour.addEventListener('click', function () { montrer('home'); });
})();
