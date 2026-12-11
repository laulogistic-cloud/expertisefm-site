/* L'immeuble qui parle — socle de données.
   Chaque fichier fiches-*.js complète IMMEUBLE.fiches par Object.assign. */
window.IMMEUBLE = {
  niveaux: [
    {id:'toiture', nom:'Toiture',       sous:'Pilotage et stratégie',   q:'Quelle est la stratégie, quelle décision, quel pilotage ?'},
    {id:'n6',      nom:'Étage 6',       sous:'Sécurité et conformité',  q:'Quelles obligations s\u2019appliquent, et sont-elles prouvées ?'},
    {id:'n5',      nom:'Étage 5',       sous:'Énergie et environnement',q:'Comment mesure-t-on et améliore-t-on la performance ?'},
    {id:'n4',      nom:'Étage 4',       sous:'Techniques du bâtiment',  q:'Quels systèmes composent réellement le bâtiment ?'},
    {id:'n3',      nom:'Étage 3',       sous:'Maintenance et GMAO',     q:'Comment suit-on les équipements et les interventions ?'},
    {id:'n2',      nom:'Étage 2',       sous:'Immobilier et patrimoine',q:'À qui appartient le bâtiment, qui décide, qui paie ?'},
    {id:'n1',      nom:'Étage 1',       sous:'Gestion et organisation', q:'Comment organise-t-on le travail ?'},
    {id:'rdc',     nom:'Rez-de-chaussée',sous:'Terrain et métier',      q:'Qui intervient, où, avec quel rôle ?'},
    {id:'ss',      nom:'Sous-sol',      sous:'Ce qui fait foi',         q:'Quelles preuves, quels documents, quelles données ?'},
    {id:'parking', nom:'Parking',       sous:'Interfaces externes',     q:'Qui entre, qui contrôle, qui fournit ?'}
  ],

  calques: [
    {id:'espaces',     nom:'Bâtiment et espaces', c:'#7FB2FF', d:'Où se trouve l\u2019élément : bureaux, salle technique, façade, parking, sous-sol.'},
    {id:'equipements', nom:'Équipements',         c:'#FFD24A', d:'Quels objets physiques sont concernés : chaudière, CTA, luminaires, moteurs, portes.'},
    {id:'reseaux',     nom:'Réseaux et fluides',  c:'#59D6C0', d:'Ce qui circule : électricité, air, eau, chaleur, froid, données.'},
    {id:'pilotage',    nom:'Pilotage',            c:'#FDBF01', d:'Qui commande, mesure, règle, alerte : GTB, automates, capteurs, horloges.'},
    {id:'exploitation',nom:'Exploitation',        c:'#C7A8FF', d:'Qui intervient, quand, sous quel contrat : technicien, prestataire, GMAO.'},
    {id:'obligations', nom:'Obligations',         c:'#FF7A6B', d:'Ce qui est exigé et contrôlé : BACS, SSI, ERP, DPE, vérifications périodiques.'},
    {id:'preuves',     nom:'Preuves',             c:'#9BE07A', d:'Ce qui le démontre : DOE, relevé, contrat, rapport de vérification, fiche de vie.'}
  ],

  profils: [
    {id:'moa',  nom:'Maître d\u2019ouvrage',  desc:'Vous décidez et financez. Vous voyez les engagements, les budgets et les preuves à conserver.',
     fiches:['MOA','AMOA','PPI','BUD','BAIL','DOE','BACS','DEET','PV','ASSUR']},
    {id:'gest', nom:'Gestionnaire immobilier', desc:'Vous coordonnez, contractez et rendez compte. Vous voyez les contrats, les charges et le reporting.',
     fiches:['PM','BAIL','CHG','COPRO','ASL','AFUL','CMT','KPI','FOURN','ST']},
    {id:'tech', nom:'Responsable technique',   desc:'Vous exploitez. Vous voyez les équipements, la supervision, les pannes et les interventions.',
     fiches:['GTB','GTC','CVC','CTA','VMC','PAC','TGBT','CPT','GMAO','PREV','DI','MTTR']},
    {id:'fm',   nom:'Prestataire FM',          desc:'Vous exécutez et rendez compte. Vous voyez les engagements de service, les preuves et les limites.',
     fiches:['FM','PRESTA','PROP','DI','CUR','CMT','KPI','REG','DOE','FV']},
    {id:'ctrl', nom:'Contrôleur / AMO',        desc:'Vous vérifiez. Vous voyez les obligations, les échéances et ce qui démontre réellement.',
     fiches:['AMOA','SSI','ERP','DES','BAES','EXT','REG','COS','DPE','BACS','DOE','AUD']},
    {id:'new',  nom:'Étudiant ou nouvel arrivant', desc:'Vous apprenez le métier. Vous voyez d\u2019abord les mots, puis ce qu\u2019ils déclenchent.',
     fiches:['FM','GTB','CVC','GMAO','SSI','ERP','DOE','DPE','AMOA','BACS']}
  ],

  alertes: [
    {id:'a1', grav:'critique', fiche:'BACS',
     t:'Système de plus de 290 kW sans BACS',
     d:'Pour un bâtiment tertiaire dont le chauffage ou la climatisation dépasse 290 kW de puissance nominale utile, l\u2019échéance est passée : 1er janvier 2025. Une GTB présente ne suffit pas, il faut le niveau de fonctions exigé et la preuve des systèmes raccordés.'},
    {id:'a2', grav:'echeance', fiche:'BACS',
     t:'Système de 70 à 290 kW : échéance 1er janvier 2030',
     d:'Le report de 2027 à 2030 vient du décret n° 2025-1343 du 26 décembre 2025. L\u2019obligation s\u2019applique aussi, sans attendre, au renouvellement du système de chauffage ou de climatisation.'},
    {id:'a3', grav:'critique', fiche:'EXT',
     t:'Extincteurs : moins d\u2019un pour 300 m² ou un niveau non couvert',
     d:'En ERP de 5e catégorie, la règle est au moins un extincteur portatif pour 300 m² de plancher et au moins un par niveau. Un extincteur non signalé, inaccessible ou hors contrôle ne compte pas.'},
    {id:'a4', grav:'critique', fiche:'SSI',
     t:'Rapport de vérification SSI absent ou expiré',
     d:'Le SSI se vérifie périodiquement par un organisme compétent, et le rapport se conserve dans le registre de sécurité. Sans rapport à jour, l\u2019installation n\u2019est pas démontrable, même si elle fonctionne.'},
    {id:'a5', grav:'critique', fiche:'DES',
     t:'Désenfumage non essayé',
     d:'Un désenfumage qui n\u2019a pas été essayé n\u2019est pas un désenfumage : volets, exutoires, commandes et alimentation se testent. L\u2019essai se trace au registre.'},
    {id:'a6', grav:'critique', fiche:'REG',
     t:'Registre de sécurité absent ou non tenu',
     d:'Le registre rassemble les vérifications, les consignes, les formations et les travaux. C\u2019est la première pièce demandée en visite de commission : sans lui, tout le reste est réputé non prouvé.'},
    {id:'a7', grav:'echeance', fiche:'DEET',
     t:'Consommations non déclarées sur OPERAT',
     d:'Les bâtiments tertiaires de 1 000 m² ou plus déclarent chaque année leurs consommations sur la plateforme OPERAT, au plus tard le 30 septembre pour l\u2019année précédente. Objectifs : -40 % en 2030, -50 % en 2040, -60 % en 2050.'},
    {id:'a8', grav:'ecart', fiche:'DPE',
     t:'DPE de plus de dix ans',
     d:'Un DPE est valable dix ans. Passé ce délai, il ne vaut plus comme information opposable : il reste une indication, pas une preuve de performance.'},
    {id:'a9', grav:'ecart', fiche:'BAES',
     t:'Autonomie des BAES non vérifiée',
     d:'L\u2019éclairage de sécurité s\u2019essaie régulièrement, et l\u2019autonomie d\u2019une heure se vérifie au moins une fois par an. Un BAES dont la batterie a vieilli s\u2019allume et s\u2019éteint trop tôt.'},
    {id:'a10', grav:'ecart', fiche:'ERP',
     t:'Effectif ou activité modifiés sans réévaluation du classement',
     d:'Le classement d\u2019un ERP dépend de l\u2019effectif reçu et de l\u2019activité. Un changement d\u2019affectation ou une densification peut faire changer de catégorie, donc d\u2019obligations.'},
    {id:'a11', grav:'ecart', fiche:'DOE',
     t:'DOE incomplet : pas de schéma GTB ni d\u2019adressage',
     d:'Sans schéma d\u2019architecture, sans adressage ni sauvegarde du paramétrage, la supervision devient une boîte noire : chaque intervention commence par une enquête.'},
    {id:'a12', grav:'ecart', fiche:'GMAO',
     t:'Préventif en retard sur des équipements de sécurité',
     d:'Un préventif de sécurité en retard n\u2019est pas un retard administratif : c\u2019est une obligation non exécutée, et elle se voit au registre.'}
  ],

  incidents: [
    {id:'i1', q:'Le rapport indique « GTB conforme BACS ». Est-ce suffisant ?',
     fiche:'BACS',
     options:[
       {t:'Oui, puisque la GTB est présente et fonctionne.', ok:false, e:'Une GTB qui fonctionne n\u2019est pas une GTB conforme. La conformité porte sur un niveau de fonctions atteint (classe B de la NF EN ISO 52120-1) et sur les systèmes effectivement raccordés.'},
       {t:'Non : il faut la preuve du niveau de fonctions et du périmètre raccordé.', ok:true, e:'Exact. On demande la liste des systèmes raccordés, la puissance nominale utile, le niveau de fonctions atteint et, le cas échéant, l\u2019étude de temps de retour qui justifie une dérogation.'}
     ]},
    {id:'i2', q:'Le SSI est de catégorie A. L\u2019ERP est-il donc de catégorie 1 ?',
     fiche:'SSI',
     options:[
       {t:'Oui, A correspond à 1.', ok:false, e:'Les deux classements sont indépendants. Le SSI se classe de A à E selon ce qu\u2019il sait faire (détection, asservissements) ; l\u2019ERP se classe de 1 à 5 selon l\u2019effectif et l\u2019activité.'},
       {t:'Non, les deux classements sont indépendants.', ok:true, e:'Exact. Un petit ERP peut avoir un SSI de catégorie A, et un grand ERP un SSI plus simple selon la conception retenue et les dérogations.'}
     ]},
    {id:'i3', q:'Le DPE affiche une classe B. Peut-on en déduire les consommations réelles ?',
     fiche:'DPE',
     options:[
       {t:'Oui, la classe reflète la consommation.', ok:false, e:'Le DPE est une estimation normalisée sur des hypothèses d\u2019usage. Il ne mesure pas ce que le bâtiment consomme cette année, ni l\u2019effet d\u2019une GTB mal réglée.'},
       {t:'Non : il faut des relevés de consommation datés.', ok:true, e:'Exact. Le DPE est une photo ; les compteurs et les factures sont le film. Pour le décret tertiaire, ce sont les consommations déclarées sur OPERAT qui comptent.'}
     ]},
    {id:'i4', q:'Un devis est à 450 € par jour, l\u2019autre à 700 €. Lequel est le moins cher ?',
     fiche:'AMOA',
     options:[
       {t:'Le premier, à 450 €.', ok:false, e:'Un taux journalier ne dit rien du coût. Sans nombre de jours, périmètre, livrables et frais, les deux chiffres ne sont pas comparables.'},
       {t:'Impossible à dire sans jours, périmètre, livrables et frais.', ok:true, e:'Exact. Il faut comparer le coût complet de la mission et ce qu\u2019elle démontre, pas le prix d\u2019une journée.'}
     ]},
    {id:'i5', q:'Le bâtiment est un ERP. Qui contacter pour la vérification périodique ?',
     fiche:'REG',
     options:[
       {t:'La commission de sécurité, qui fait les vérifications.', ok:false, e:'La commission de sécurité visite et donne un avis. Elle ne réalise pas les vérifications techniques : celles-ci sont confiées à des organismes ou techniciens compétents, et leurs rapports alimentent le registre.'},
       {t:'Un organisme compétent pour chaque domaine, et les rapports vont au registre.', ok:true, e:'Exact : SSI, désenfumage, extincteurs, éclairage de sécurité, installations électriques, gaz, ascenseurs… Chaque vérification produit un rapport daté, conservé et présentable.'}
     ]}
  ],

  fiches: {}
};
