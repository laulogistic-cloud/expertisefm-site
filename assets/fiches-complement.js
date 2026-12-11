/* Fiches complémentaires référencées par les parcours */
Object.assign(window.IMMEUBLE.fiches, {
KPI:{s:'KPI', nom:'Indicateur clé de performance', niv:'toiture',
 d:'Mesure chiffrée et datée qui permet de dire si un engagement est tenu : délai, disponibilité, coût, confort, consommation.',
 fait:'Un indicateur se définit par une formule, une source, une période et un seuil. Sans formule écrite, deux personnes obtiennent deux résultats différents avec les mêmes données.',
 acteurs:['Gestionnaire','Responsable technique','Prestataire','Direction'],
 lie:['FM','GMAO','MTTR','CMT','CPT','PROP'],
 pas:['Un KPI n\u2019est pas un chiffre isolé.','Un indicateur déclaratif n\u2019est pas une mesure.','Un bon KPI ne compense pas un mauvais service.'],
 clignote:['Indicateur sans formule ni source.','Période de mesure non définie.','Résultat non confronté au terrain.','Indicateur calculé par le prestataire seul, sans contrôle.'],
 preuve:['Fiche de définition de chaque indicateur.','Données sources datées.','Rapport mensuel reproductible.'],
 momo:'Un indicateur sans formule est une opinion avec des chiffres.',
 q:'Quelle est la formule, quelle est la source, et qui contrôle le calcul ?'},

BUD:{s:'BUD', nom:'Budget d\u2019exploitation et d\u2019investissement', niv:'n2',
 d:'Prévision chiffrée des dépenses de fonctionnement et d\u2019investissement d\u2019un bâtiment, votée puis suivie.',
 fait:'Le budget sépare l\u2019exploitation (contrats, énergie, consommables) de l\u2019investissement (renouvellements, travaux). Le confondre conduit à financer des renouvellements avec un budget de fonctionnement, ou l\u2019inverse.',
 acteurs:['Propriétaire','Gestionnaire','Responsable technique','Contrôle de gestion'],
 lie:['CHG','PPI','BAIL','CMT','KPI'],
 pas:['Un budget n\u2019est pas une autorisation de dépense illimitée.','Le budget d\u2019exploitation ne finance pas les travaux lourds.','Un budget respecté ne prouve pas un bon service.'],
 clignote:['Pas de distinction exploitation / investissement.','Dépassement sans avenant ni arbitrage.','Provision pour aléas nulle.','Renouvellements non provisionnés.'],
 preuve:['Budget voté et actualisé.','Suivi réalisé / engagé.','Justification des écarts.'],
 momo:'Exploitation et investissement sont deux poches : les mélanger coûte deux fois.',
 q:'Quelle part du budget va à l\u2019exploitation, quelle part aux renouvellements, et qui l\u2019assume ?'}
});
