# FEP 6.0 · Guide de lecture de la consolidation P0

**Version de travail pour relecture.** Cette consolidation enrichit le manuel
cumulatif de niveau 1 ; elle ne modifie ni les définitions ni les lois de la
[release 1.0 de référence](FEP_6.0_manuel_de_reference.pdf).

## Où lire quoi

- **Chapitre 22, pages 45 à 49 du [manuel cumulatif](FEP_Release_1.0_Niveau_1_manuel.pdf)** :
  reconstruction d'un parenthésage par interrogations de phase.
  [Source et antériorité](../research/reconstruction/CONSOLIDATION_P0.md).
- **[Annexe séparée : Métriques des mots de M_K](FEP_P0_annexe_metriques.pdf)** :
  seuls les acquis A1–A14 sont repris, sans convention nouvelle.
  [Source, statuts et certificats](../research/boolean/CONSOLIDATION_P0_WORD_METRICS.md).

## Trois objets, trois questions

| Objet | Question | Où elle est traitée |
| --- | --- | --- |
| Algèbre complète FEP | Que contiennent et que transforment le motif, la résilience, la phase et la polarité ? | Manuel de référence, notamment §7.1 pour la réduction au secteur saturé. |
| Loi de phase f_K | Combien d'interrogations de phase faut-il pour retrouver un parenthésage fixé ? | Chapitre 22. |
| Monoïde M_K | Combien de traductions à droite faut-il composer pour produire un comportement donné ? | Annexe A1–A14. |

## Exemple à lire avant les bornes

Au module 4, prenons trois feuilles de phases 0, 1, 2. La loi de phase donne
f_4(0,1)=1, f_4(1,2)=2 et f_4(0,2)=0. L'arbre de gauche
((0,1),2) donne alors 2 et l'arbre de droite (0,(1,2)) donne 0.
Cette interrogation distingue ces **deux** candidats. Pour davantage de
feuilles, une même entrée ne distingue pas nécessairement tous les arbres :
le chapitre étudie le nombre de requêtes nécessaires, et distingue les
requêtes fixées d'avance des requêtes choisies d'après les réponses déjà reçues.

L'associativité de la composition dans M_K ne contredit pas cet exemple :
ce ne sont pas les mêmes opérations. Une seule sortie de l'état complet
ne doit pas non plus être confondue avec la possibilité de réinterroger
la même structure sous des entrées choisies.

## Ce qui reste ouvert

Le spectre pour K ≥ 5 est présenté avec son antériorité ; il ne fournit pas
automatiquement le coût de reconstruction. Le coût adaptatif ternaire est
certifié jusqu'à douze feuilles. Les filtres conditionnels à treize feuilles
ne constituent ni un optimum ni une borne inconditionnelle. L'annexe sépare
preuves, certificats finis et limites de leur domaine ; les pistes gelées ne
sont pas incorporées. Relecture de Claude et décision de l'auteur avant fusion.
