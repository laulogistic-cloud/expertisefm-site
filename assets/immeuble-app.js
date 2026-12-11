(function () {
  'use strict';
  var D = window.IMMEUBLE, F = D.fiches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var nivOf = function (id) { for (var i = 0; i < D.niveaux.length; i++) if (D.niveaux[i].id === id) return D.niveaux[i]; return { nom: '', sous: '' }; };
  var total = Object.keys(F).length;
  var libelleComplet = 'Vue complète · ' + total + ' fenêtres';
  var actifs = [];

  /* ── 1. l'immeuble ── */
  var bat = $('#bat');
  window.construireFacade(bat, F, D);
  $('#st-fiches').textContent = total;
  $('#st-alertes').textContent = D.alertes.length;
  $('#st-calques').textContent = D.calques.length;
  $('#st-niveaux').textContent = D.niveaux.length;

  var boutonComplet = $('#vue-complete');
  function montrerTout() {
    if (!boutonComplet || bat.classList.contains('complet')) return;
    bat.classList.add('complet');
    boutonComplet.setAttribute('aria-pressed', 'true');
    boutonComplet.textContent = 'Vue essentielle';
  }
  if (boutonComplet) {
    boutonComplet.textContent = libelleComplet;
    boutonComplet.addEventListener('click', function () {
      var on = bat.classList.toggle('complet');
      boutonComplet.setAttribute('aria-pressed', String(on));
      boutonComplet.textContent = on ? 'Vue essentielle' : libelleComplet;
    });
  }

  /* ── 2. parcours ── */
  var chips = $('#chips-profil'), note = $('#note-profil'), profilActif = null;

  function profilCourant() {
    for (var i = 0; i < D.profils.length; i++) if (D.profils[i].id === profilActif) return D.profils[i];
    return null;
  }
  function majNote() {
    var p = profilCourant();
    note.textContent = p ? p.desc
      : actifs.length ? 'Aucun parcours sélectionné : les calques actifs filtrent les fenêtres.'
      : 'Aucun parcours sélectionné : toutes les fenêtres sont actives.';
  }

  D.profils.forEach(function (p) {
    var b = document.createElement('button');
    b.className = 'chip'; b.type = 'button'; b.textContent = p.nom;
    b.setAttribute('aria-pressed', 'false');
    b.dataset.profil = p.id;
    b.addEventListener('click', function () { setProfil(profilActif === p.id ? null : p.id); });
    chips.appendChild(b);
  });

  /* Un parcours et des calques ne se cumulent pas : le dernier choix efface l'autre. */
  function setProfil(id) {
    profilActif = id;
    Array.prototype.forEach.call(chips.children, function (c) {
      c.setAttribute('aria-pressed', String(c.dataset.profil === id));
    });
    if (id) viderCalques();
    majNote();
    appliquerFiltres();
  }

  /* ── 3. la fiche ── */
  var panneau = $('#fiche'), bd = $('#fiche-bd'), voile = $('#voile'), courant = null;

  function bloc(titre, num, corps, cls) {
    return '<div class="blk' + (cls ? ' ' + cls : '') + '"><h4>' + titre + '<i>' + num + '</i></h4>' + corps + '</div>';
  }
  function liste(arr, cls) {
    return '<ul>' + arr.map(function (x) { return '<li>' + (cls || esc(x)) + '</li>'; }).join('') + '</ul>';
  }

  function ouvrir(sigle) {
    var f = F[sigle];
    if (!f) return;
    courant = sigle;
    var n = nivOf(f.niv);
    Array.prototype.forEach.call(document.querySelectorAll('[data-zone]'), function (z) { z.classList.remove('zone-active'); });
    var fenetre = document.querySelector('.fen[data-sigle="' + sigle + '"]');
    var zoneEl = fenetre ? fenetre.closest('[data-zone]') : null;
    /* le libellé de zone vient de la façade : une seule source de vérité */
    var zoneNom = '';
    if (zoneEl) {
      zoneEl.classList.add('zone-active');
      zoneNom = zoneEl.querySelector('.tag b').textContent;
    }
    $('#f-sigle').textContent = sigle;
    $('#f-nom').textContent = f.nom;
    /* le niveau de lecture porte un thème ; l'étage affiché est celui de la fenêtre */
    $('#f-fam').textContent = n.sous;
    var lies = (f.lie || []).filter(function (x) { return F[x]; });
    $('#f-fen').innerHTML = '<b>' + esc(zoneNom) + '</b>'
      + (lies.length ? '<br>Liée à : ' + lies.map(function (x) { return esc(x); }).join(' · ') : '');

    var liens = lies.map(function (s) {
      return '<button type="button" data-lien="' + s + '">' + s + '</button>';
    }).join('');
    var html = '';
    html += bloc('Définition simple', 'le terme', '<p>' + esc(f.d) + '</p>');
    html += bloc('Ce que cela fait concrètement', 'l\u2019usage', '<p>' + esc(f.fait) + '</p>');
    html += bloc('Qui est derrière', 'l\u2019acteur', liste(f.acteurs));
    html += bloc('Avec quoi cela se lie', 'les liens', '<div class="liens">' + liens + '</div>');
    html += bloc('Ce que ce n\u2019est pas', 'l\u2019erreur', liste(f.pas));
    html += bloc('Ce qui doit clignoter', 'l\u2019obligation', liste(f.clignote), 'clignote');
    html += bloc('La preuve attendue', 'la preuve', liste(f.preuve));
    html += bloc('', 'se souvenir', '<p>' + esc(f.momo) + '</p>', 'momo');
    html += bloc('La question à poser', 'la question', '<p>' + esc(f.q) + '</p>');
    bd.innerHTML = html;
    bd.scrollTop = 0;

    Array.prototype.forEach.call(bd.querySelectorAll('[data-lien]'), function (b) {
      b.addEventListener('click', function () { ouvrir(b.dataset.lien); });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.fen'), function (el) {
      el.classList.toggle('lie', (f.lie || []).indexOf(el.dataset.sigle) > -1 || el.dataset.sigle === sigle);
    });
    panneau.inert = false;
    panneau.classList.add('on');
    panneau.setAttribute('aria-hidden', 'false');
    voile.classList.add('on');
    document.documentElement.classList.add('fiche-on');
    $('#fermer').focus();
  }

  function fermerPanneau() {
    panneau.classList.remove('on');
    panneau.setAttribute('aria-hidden', 'true');
    panneau.inert = true;
    voile.classList.remove('on');
    document.documentElement.classList.remove('fiche-on');
    Array.prototype.forEach.call(document.querySelectorAll('.fen'), function (el) { el.classList.remove('lie'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-zone]'), function (z) { z.classList.remove('zone-active'); });
    if (courant) {
      var el = document.querySelector('.fen[data-sigle="' + courant + '"]');
      /* en vue essentielle la fenêtre d'origine peut être masquée */
      if (el && el.getClientRects().length) el.focus();
      else if (boutonComplet) boutonComplet.focus();
    }
    courant = null;
  }
  $('#fermer').addEventListener('click', fermerPanneau);
  voile.addEventListener('click', fermerPanneau);
  document.addEventListener('keydown', function (e) {
    if (!courant) return;
    if (e.key === 'Escape') { fermerPanneau(); return; }
    if (e.key !== 'Tab') return;
    /* le tiroir est modal : la tabulation reste à l'intérieur */
    var f = panneau.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    if (!f.length) return;
    var premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });
  bat.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.fen') : null;
    if (b) ouvrir(b.dataset.sigle);
  });

  /* ── 4. calques ── */
  /* Chaque calque a une règle explicite. Un calque sans règle ne produit aucun bouton
     plutôt que d'éteindre les 98 fenêtres sans le dire. */
  var REGLES = {
    espaces:      function (f)    { return ['rdc', 'ss', 'parking'].indexOf(f.niv) > -1; },
    equipements:  function (f, k) { return f.niv === 'n4' || ['EXT', 'BAES', 'DES', 'RIA', 'CMSI'].indexOf(k) > -1; },
    reseaux:      function (f, k) { return ['GTB', 'GTC', 'CVC', 'CTA', 'VMC', 'PAC', 'TGBT', 'CFO', 'LUM', 'CPT', 'DEET', 'ECS', 'RIA', 'SPK'].indexOf(k) > -1; },
    pilotage:     function (f, k) { return f.niv === 'toiture' || ['GTB', 'GTC', 'BACS', 'GMAO', 'CPT', 'KPI'].indexOf(k) > -1; },
    exploitation: function (f)    { return ['n1', 'n3', 'rdc', 'parking'].indexOf(f.niv) > -1; },
    obligations:  function (f)    { return ['n5', 'n6'].indexOf(f.niv) > -1; },
    preuves:      function (f, k) { return f.niv === 'ss' || ['REG', 'CTRL', 'ORGA', 'PV', 'DOE', 'FV', 'KPI'].indexOf(k) > -1; }
  };

  var MEMO = {};
  function siglesDeCalque(id) {
    if (!REGLES[id]) return [];
    if (!MEMO[id]) {
      MEMO[id] = Object.keys(F).filter(function (k) { return REGLES[id](F[k], k); });
    }
    return MEMO[id];
  }

  var listeCalques = $('#calques-liste');
  D.calques.forEach(function (c) {
    if (!REGLES[c.id]) return;
    var b = document.createElement('button');
    b.className = 'calque'; b.type = 'button';
    b.style.setProperty('--c', c.c);
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<b>' + esc(c.nom) + '</b><span>' + esc(c.d) + '</span>';
    b.addEventListener('click', function () {
      var actif = actifs.indexOf(c.id) > -1;
      if (actif) actifs.splice(actifs.indexOf(c.id), 1); else actifs.push(c.id);
      b.setAttribute('aria-pressed', String(!actif));
      if (!actif) {
        montrerTout();            /* un calque porte sur les 98 fenêtres, pas sur les seules visibles */
        setProfil(null);          /* le dernier choix efface l'autre filtre */
      } else {
        majNote();
        appliquerFiltres();
      }
    });
    listeCalques.appendChild(b);
  });

  function viderCalques() {
    actifs.length = 0;
    Array.prototype.forEach.call(listeCalques.children, function (b) {
      b.setAttribute('aria-pressed', 'false');
    });
  }

  function appliquerFiltres() {
    var union = {};
    actifs.forEach(function (id) { siglesDeCalque(id).forEach(function (s) { union[s] = 1; }); });
    var p = actifs.length ? null : profilCourant();
    bat.classList.toggle('reseaux-on', actifs.indexOf('reseaux') > -1);
    bat.classList.toggle('calque-securite', actifs.indexOf('obligations') > -1);
    Array.prototype.forEach.call(document.querySelectorAll('.fen'), function (el) {
      var s = el.dataset.sigle;
      var actif = actifs.length ? !!union[s] : !!(p && p.fiches.indexOf(s) > -1);
      el.classList.toggle('hit', actif);
      el.classList.toggle('dim', !actif && (actifs.length > 0 || !!p));
    });
  }

  /* ── 5. ce qui clignote ── */
  var al = $('#alertes-liste');
  D.alertes.forEach(function (a) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'alerte' + (a.grav === 'ecart' ? ' ecart' : '');
    b.innerHTML = '<span class="pt"></span><div><b>' + esc(a.t) + '</b><span>' + esc(a.d) + '</span></div><u>' + esc(a.fiche) + '</u>';
    b.addEventListener('click', function () { ouvrir(a.fiche); });
    al.appendChild(b);
  });

  /* ── 6. incidents ── */
  var inc = $('#incidents-liste');
  D.incidents.forEach(function (it) {
    var art = document.createElement('article');
    var h = '<h3>' + esc(it.q) + '</h3><div class="opts">';
    it.options.forEach(function (o, idx) {
      h += '<button class="opt" type="button" data-opt="' + idx + '">' + esc(o.t) + '</button>';
    });
    h += '</div><p class="exp"></p>';
    art.innerHTML = h;
    var exp = art.querySelector('.exp');
    Array.prototype.forEach.call(art.querySelectorAll('.opt'), function (btn) {
      btn.addEventListener('click', function () {
        var o = it.options[+btn.dataset.opt];
        Array.prototype.forEach.call(art.querySelectorAll('.opt'), function (x) { x.classList.remove('ok', 'no'); });
        btn.classList.add(o.ok ? 'ok' : 'no');
        exp.innerHTML = (o.ok ? '✓ ' : '✕ ') + esc(o.e) + ' <a href="#" data-fiche="' + it.fiche + '">Ouvrir la fiche ' + esc(it.fiche) + ' →</a>';
        exp.classList.add('on');
        var l = exp.querySelector('[data-fiche]');
        if (l) l.addEventListener('click', function (e) { e.preventDefault(); ouvrir(it.fiche); });
      });
    });
    inc.appendChild(art);
  });
})();
