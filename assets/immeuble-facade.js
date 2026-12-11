/* L'immeuble qui parle — construction de la façade.
   Le bâtiment est un volume : toiture, quatre étages, rez-de-chaussée, sous-sol,
   parking. Les fenêtres sont des fenêtres (58 × 76), pas des cartes de tableau.
   Les données restent dans assets/fiches-*.js : rien n'est redéclaré ici. */

window.construireFacade = function (hote, F, D) {
  'use strict';

  /* Les 10 familles de données deviennent 8 zones visuelles : on ne montre pas
     un concept comme un étage, on le range dans une zone du bâtiment. */
  var ZONES = [
    { id: 'toiture', nom: 'Toiture',         fam: 'Pilotage · stratégie', cls: 'zone-pilotage',    balise: 'toiture',  niv: ['toiture'] },
    { id: 'e4',      nom: 'Étage 4',         fam: 'Techniques',           cls: 'zone-technique',   balise: 'etage',    niv: ['n4'] },
    { id: 'e3',      nom: 'Étage 3',         fam: 'Maintenance · GMAO',   cls: 'zone-maintenance', balise: 'etage',    niv: ['n3'] },
    { id: 'e2',      nom: 'Étage 2',         fam: 'Énergie · conformité', cls: 'zone-energie',     balise: 'etage',    niv: ['n5'] },
    { id: 'e1',      nom: 'Étage 1',         fam: 'Sécurité incendie',    cls: 'zone-securite',    balise: 'etage',    niv: ['n6'] },
    { id: 'rdc',     nom: 'Rez-de-chaussée', fam: 'Terrain · gestion',    cls: 'zone-terrain',     balise: 'rdc',      niv: ['rdc', 'n1'] },
    { id: 'ss',      nom: 'Sous-sol',        fam: 'Preuves · patrimoine', cls: 'zone-memoire',     balise: 'sous-sol', niv: ['ss', 'n2'] },
    { id: 'pk',      nom: 'Parking',         fam: 'Interfaces',           cls: 'zone-interfaces',  balise: 'parking',  niv: ['parking'] }
  ];

  /* Le premier écran ne montre que les fenêtres qui portent une décision ou une
     obligation ; « Vue complète » ouvre les 98. */
  var ESSENTIEL = ['FM', 'MOA', 'AMOA', 'PPI', 'GTB', 'CVC', 'CTA', 'VMC', 'TGBT', 'CPT',
    'GMAO', 'PREV', 'DI', 'DPE', 'BACS', 'DEET', 'SSI', 'ERP', 'EXT', 'DES', 'REG',
    'EXPL', 'PRESTA', 'ACC', 'OCC', 'DOE', 'ASL', 'PV', 'ASSUR', 'FOURN', 'ST', 'ORGA'];

  var RESEAUX = [
    { cls: 'elec',  d: 'M150 980 V760 H430 V96' },
    { cls: 'air',   d: 'M270 980 V800 H560 V96' },
    { cls: 'eau',   d: 'M390 980 V840 H690 V96' },
    { cls: 'chaleur', d: 'M510 980 V880 H300 V96' },
    { cls: 'data',  d: 'M630 980 V920 H820 V96' }
  ];

  function siglesDeZone(z) {
    return Object.keys(F).filter(function (k) { return z.niv.indexOf(F[k].niv) > -1; });
  }
  function aAlerte(k) {
    return D.alertes.some(function (a) { return a.fiche === k; });
  }

  hote.className = 'immeuble';
  hote.innerHTML = '';

  /* réseaux — décor vivant, derrière les fenêtres */
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'reseaux');
  svg.setAttribute('viewBox', '0 0 900 1000');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  RESEAUX.forEach(function (r) {
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('class', 'reseau ' + r.cls);
    p.setAttribute('d', r.d);
    svg.appendChild(p);
  });
  hote.appendChild(svg);

  ZONES.forEach(function (z) {
    var sigles = siglesDeZone(z);
    var el = document.createElement('div');
    el.className = z.balise + ' ' + z.cls;
    el.dataset.zone = z.id;

    var visibles = sigles.filter(function (k) { return ESSENTIEL.indexOf(k) > -1; }).length;

    var tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = '<b>' + z.nom + '</b><i>' + z.fam + '</i><u>' + visibles + ' / ' + sigles.length + ' fiches</u>';
    el.appendChild(tag);

    if (z.id === 'rdc') {
      var porte = document.createElement('button');
      porte.type = 'button';
      porte.className = 'porte';
      porte.textContent = 'Entrée';
      porte.addEventListener('click', function () {
        var cible = document.querySelector('.fen[data-sigle="ACC"]');
        if (cible) cible.click();
      });
      el.appendChild(porte);
    }

    sigles.forEach(function (k) {
      var f = F[k];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fen' + (aAlerte(k) ? ' alerte' : '') + (ESSENTIEL.indexOf(k) > -1 ? '' : ' sec');
      b.dataset.sigle = k;
      b.title = k + ' — ' + f.nom;
      b.setAttribute('aria-label', k + ' : ' + f.nom);
      b.innerHTML = '<b>' + k + '</b>';
      el.appendChild(b);
    });

    hote.appendChild(el);
  });

  /* légende des réseaux, sous le bâtiment */
  var leg = document.createElement('div');
  leg.className = 'legende';
  leg.innerHTML =
    '<span><i style="background:#FFD24A"></i>électricité</span>' +
    '<span><i style="background:#7FB2FF"></i>air</span>' +
    '<span><i style="background:#59D6C0"></i>eau</span>' +
    '<span><i style="background:#FF9C6B"></i>chaleur</span>' +
    '<span><i style="background:#C7A8FF"></i>données</span>' +
    '<span><i style="background:#FF7A6B"></i>sécurité</span>';
  hote.appendChild(leg);
};
