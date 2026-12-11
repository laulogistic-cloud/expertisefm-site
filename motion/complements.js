// Compléments de dynamisme : barre de progression de lecture et compteurs de chiffres.
// Séparé de motion/site-motion.js pour rester lisible et se couper facilement.
(function () {
  'use strict';

  /* 1. Barre de progression de lecture ─────────────────────────────
     Elle suit le scroll réel de la page. Mise à jour directe, sans boucle
     d'animation : elle ne dépend pas des animations du navigateur. */
  var barre = document.querySelector('#progres span');
  if (barre) {
    var majProgres = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? window.scrollY / h : 0;
      barre.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)).toFixed(4) + ')';
    };
    window.addEventListener('scroll', majProgres, { passive: true });
    window.addEventListener('resize', majProgres);
    majProgres();
  }

  /* 2. Compteurs de chiffres ───────────────────────────────────────
     Un élément porte data-compte (la valeur finale) et data-suffixe (l'unité).
     Le texte écrit dans la page reste la référence : il revient tel quel à la fin.
     Aucun chiffre n'est inventé : on anime celui qui est déjà publié. */
  var compteurs = document.querySelectorAll('[data-compte]');

  function texteActuel(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.textContent.trim()) return n;
    }
    return null;
  }

  function animer(el) {
    var cible = parseFloat(el.getAttribute('data-compte'));
    var suffixe = el.getAttribute('data-suffixe') || '';
    var noeud = texteActuel(el);
    if (!noeud || isNaN(cible)) return;
    var depart = cible > 10 ? 0 : 0;
    var duree = 900;
    var t0 = null;
    function pas(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / duree);
      var e = 1 - Math.pow(1 - k, 3); /* sortie douce */
      noeud.textContent = Math.round(depart + (cible - depart) * e) + suffixe;
      if (k < 1) requestAnimationFrame(pas);
      else noeud.textContent = cible + suffixe;
    }
    requestAnimationFrame(pas);
  }

  function lancer(el) {
    if (el.__compte) return;
    el.__compte = true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animer(el);
  }

  if (compteurs.length) {
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entrees) {
        entrees.forEach(function (e) {
          if (e.isIntersecting) { lancer(e.target); obs.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      Array.prototype.forEach.call(compteurs, function (el) { obs.observe(el); });
    }
  }

  /* 3. Recalcul après un changement de page interne ────────────────
     La page d'accueil change de "page" sans rechargement : les animations
     au scroll doivent se recaler, sinon les sections restent invisibles. */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[onclick*="go("]') : null;
    if (!t) return;
    window.setTimeout(function () {
      if (window.SITE_MOTION && window.SITE_MOTION.refresh) window.SITE_MOTION.refresh();
      if (barre) barre.style.transform = 'scaleX(0)';
    }, 60);
  });

  window.DYNAMIQUE = { animerTout: function () { Array.prototype.forEach.call(compteurs, animer); } };
})();
