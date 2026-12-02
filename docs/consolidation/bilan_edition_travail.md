# Bilan de consolidation — 2 décembre 2026

Statut : relecture en cours, non normatif. Aucune nouvelle recherche, aucune modification des lois, aucune PR ouverte.

## Contre-tests PR32–50

Banc fini indépendant : coefficients polynomiaux ordinaires calculés par convolution des sous-arbres (C++), puis multiplicité des permutations des occurrences, HNF et Smith entiers (Python/SymPy). Les premiers essais en Python ont atteint la limite d'exécution ; le second moteur a terminé les lots.

- 74 matrices de Smith, 521800 colonnes, 537840 permutations étiquetées.
- Ordres 3 et 4 : tous les arbres ordonnés, K=4..12. Ordre 8 : K=4..14.
- 17655220 décompositions ordinaires ; 497393 contrôles d'augmentation/moment.
- Témoins d'ordre 16 à K=15,16,20,24,26,31,32,48 ; contrôles de blocs de PR50 : 1240.
- Statut : PASS_FINITE. Ne certifie ni tous les certificats DA ni la classification intégrale à l'ordre 32.

## Composition locale du manuscrit

FEP_manuel_consolide_version_de_travail.pdf — 194 pages, SHA-256 037b153594d815087083ca8bd8b58a3b437295376842bf4b1a75217ce3f11f5b.
32 pages historiques inchangées pixel par pixel, chapitres 17–29, 114 signets et 15 liens internes du sommaire. 61 empreintes de sources vérifiées dans le snapshot local, dont quatre notes de la branche arrêtée exclues. Les autres textes PR62–80 restent hors manuel. 57 sources dans le périmètre, dont certaines utilisées comme antécédents et non reproduites intégralement.

Annexe unique B.1–B.9 : PR29 expérimentale, conventions signées et limite, PR61 et frontière d'archive. Numérotation de composition provisoire. Les sources historiques et leurs limites sont conservées ; une harmonisation des références croisées, des statuts et des résultats supplantés reste nécessaire.

Le PDF et le banc de Smith ci-dessus ont été produits localement ; leurs fichiers binaires et codes sources ne sont pas déposés par ce commit. Ce bilan n'est pas une qualification RemoteOps. Ne pas promouvoir le manifeste à relu ni remplacer le PDF normatif avant la relecture restante, la qualification reproductible et le contrôle bibliographique. 
