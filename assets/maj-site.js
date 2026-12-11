// Affiche la date du dernier comptage et les comptages lus dans assets/donnees-site.json.
// Le fichier est réécrit par scripts/actualiser-site.mjs, à la demande.
// Aucune promesse de mise à jour quotidienne : la date affichée est celle du dernier
// passage, et c'est la seule chose que la page peut prouver.
// Si la lecture échoue, rien ne s'affiche : pas de date, plutôt qu'une date fausse.
(function () {
  var ciblesDate = document.querySelectorAll('[data-maj-site]');
  var ciblesFiches = document.querySelectorAll('[data-fiches-outils]');
  if (!ciblesDate.length && !ciblesFiches.length) return;

  function ecrire(nodes, texte) {
    Array.prototype.forEach.call(nodes, function (n) {
      n.textContent = texte;
      n.hidden = false;
    });
  }

  fetch('assets/donnees-site.json', { cache: 'no-store' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (d) {
      var parties = d.generee_le.split('-');
      var jour = parties[2] + '/' + parties[1] + '/' + parties[0];
      ecrire(ciblesDate, 'Site vérifié le ' + jour + ' · ' + d.pages + ' pages · ' + d.fiches_outils + ' fiches outils');
      ecrire(ciblesFiches, String(d.fiches_outils));
    })
    .catch(function () {
      /* silence : mieux vaut aucune donnée qu'une donnée fausse */
    });
})();
