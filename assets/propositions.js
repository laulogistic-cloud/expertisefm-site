/* Écran d'entrée — ce que l'on montre après le clic.
   Un profil = trois offres maximum, avec livrable, délai et prix.
   Les prix reprennent le catalogue (config/catalogue_produits.json) et son
   document de vendabilité. Le statut est affiché : une hypothèse n'est pas un engagement. */

window.PROPOSITIONS = {
  profils: [
    { id: 'moa', nom: 'Direction immobilière · maître d\u2019ouvrage',
      phrase: 'Vous décidez, vous financez, vous répondez de l\u2019état du patrimoine.',
      offres: ['diagnostic360', 'auditflash', 'etattechnique'] },
    { id: 'gestion', nom: 'Gestionnaire de parc · property',
      phrase: 'Vous coordonnez des sites, des contrats et des prestataires qui ne rendent pas toujours compte.',
      offres: ['forfait', 'memoire', 'taskforce'] },
    { id: 'syndic', nom: 'Syndic · ASL · AFUL',
      phrase: 'Vous portez des immeubles dont personne n\u2019a l\u2019état technique à jour.',
      offres: ['etattechnique', 'memoire', 'auditflash'] },
    { id: 'exploitant', nom: 'Exploitant · responsable technique',
      phrase: 'Vous tenez le quotidien et vous manquez de temps pour écrire ce que vous constatez.',
      offres: ['taskforce', 'auditflash', 'forfait'] },
    { id: 'prestataire', nom: 'Entreprise · prestataire · bureau d\u2019études',
      phrase: 'Vous avez un périmètre à couvrir et pas toujours la personne pour le faire.',
      offres: ['renfort', 'conformite', 'diagnostic360'] },
    { id: 'decouverte', nom: 'Je découvre · autre situation',
      phrase: 'Vous ne savez pas encore de quel document vous avez besoin.',
      offres: ['forfait', 'etattechnique', 'auditflash'] }
  ],

  offres: {
    etattechnique: {
      titre: 'État technique daté d\u2019un immeuble',
      promesse: 'Ce que l\u2019immeuble ne dit pas, écrit noir sur blanc, photo par photo.',
      livrable: 'Inventaire par lot et par équipement, écarts classés (sécurité, réglementaire, contractuel, usage), cinq priorités.',
      delai: '1,5 jour sur site, document remis sous 5 jours',
      prix: '750 € HT par immeuble',
      statut: 'prix de lancement'
    },
    auditflash: {
      titre: 'Audit Flash 48–72 h',
      promesse: 'Un constat rapide et daté, pour décider sans attendre un rapport de quarante pages.',
      livrable: 'Constat écrit et photographié, écarts, trois décisions à prendre, une page de synthèse.',
      delai: '48 à 72 heures',
      prix: 'dès 750 € HT',
      statut: 'prix d\u2019entrée'
    },
    forfait: {
      titre: 'Suivi préventif mensuel',
      promesse: 'La rente : un site suivi tous les mois, sans y penser.',
      livrable: 'Tableau de bord, contrôles réglementaires, alertes d\u2019échéance, reporting d\u2019une page.',
      delai: 'Mensuel, sans engagement de durée',
      prix: '340 · 450 · 790 € HT / mois',
      statut: 'prix de lancement'
    },
    diagnostic360: {
      titre: 'Diagnostic FM 360',
      promesse: 'Comprendre un site en profondeur avant de décider quoi que ce soit.',
      livrable: 'Audit exploitation, contrats, prestataires, conformité, CAPEX, plan d\u2019action chiffré.',
      delai: '2 à 4 semaines',
      prix: '750 € HT / jour',
      statut: 'prix fait'
    },
    taskforce: {
      titre: 'Task-Force exploitation',
      promesse: 'Quand un site n\u2019a plus de pilote, quelqu\u2019un tient le périmètre.',
      livrable: 'Plan J+1 / J+3 / J+5, trois actions par semaine, compte rendu hebdomadaire.',
      delai: 'Démarrage sous 24 à 48 h après accord',
      prix: '660 € HT / jour',
      statut: 'prix fait'
    },
    memoire: {
      titre: 'Récupération de mémoire · passation',
      promesse: 'Ce qui n\u2019est pas transmissible n\u2019est pas piloté.',
      livrable: 'Historique reconstitué, cartographie des contrats, tableau des lacunes, dossier de passation.',
      delai: '5 à 10 jours',
      prix: '660 € HT / jour',
      statut: 'prix fait'
    },
    conformite: {
      titre: 'Audit & conformité FM/HSE',
      promesse: 'Ce qui est déclaré conforme et ce qui est réellement prouvé sont deux choses.',
      livrable: 'Registre, réserves, rapports de contrôle, comparaison d\u2019offres SSI, décisions à prendre.',
      delai: 'Sous 5 jours (tertiaire jusqu\u2019à 2 000 m²)',
      prix: 'sur devis',
      statut: 'base de chiffrage'
    },
    renfort: {
      titre: 'Renfort technique 24/48 h',
      promesse: 'La personne qui manque, le temps qu\u2019il faut.',
      livrable: 'Prise en charge d\u2019un site ou d\u2019un portefeuille, reporting au donneur d\u2019ordre.',
      delai: 'Engagement 24 à 48 h',
      prix: 'sur devis, selon profil',
      statut: 'base de chiffrage'
    }
  }
};
