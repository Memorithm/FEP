# FEP × Boole A16 — Plancher de rang et minima d'ordre cinq aux modules 31 et 32

Note de recherche non normative. Base de provenance : `8af8cd878aeafddc80bbdf3d4e84f92c2e9442a3`. Prolonge A12 (automate des déficits et filtre sectoriel), A13 (contre-exemples au déficit unitaire), A14 (dilatation entière) et A15 (dilatation raccourcie). Les longueurs c(K,5) et g(K,5) sont des minima globaux en lettres, non des coûts de réparation d'un préfixe imposé.

## 1. Plancher de rang (D)

Pour K>=5, le générateur T_b a une seule fibre non singleton, de cardinal trois : b-1,b,b+1. Pour toute partie S du cercle, la perte de cardinal à l'application de T_b est donc au plus deux. Par itération, pour un mot de longueur L et son image S_i après i lettres,

    |S_L| >= |S_i|-2(L-i).

Si le mot est local d'ordre cinq, la permutation induite sur son image, circulaire monotone, a tous ses cycles de longueur cinq (A12) : son rang est 5h, h>=1. D'où

    h >= max(1, ceil((|S_i|-2(L-i))/5)).

À i=0, S_0=C_K, donc h>=max(1,ceil((K-2L)/5)). Cette condition nécessaire est indépendante de tout préfixe imposé. Elle s'ajoute à la fenêtre sectorielle d'A12. À chaque préfixe, si le plancher dépasse la borne supérieure sur h issue du nombre de candidats périodiques survivants dans les secteurs, la continuation locale est impossible. Il ne faut pas substituer à h une valeur arbitrairement fixée à 1. La preuve du plancher ne dépend pas de la représentation informatique des ensembles.

Cette inégalité seule ne donne pas une séparation asymptotique entre c et g : en l'absence d'une borne supérieure suffisamment restrictive sur h, elle n'exclut pas les rangs multiples de cinq supérieurs à cinq.

## 2. Minima exacts (V)

| K | c(K,5) | g(K,5) | Delta | Rang local |
|---:|---:|---:|---:|---:|
| 31 | 13 | 15 | 2 | 5 |
| 32 | 14 | 15 | 1 | 15 |

Les témoins cycliques et locaux sont intégralement enregistrés dans le certificat. Les horizons inférieurs à ceil(K/3) sont exclus par A12 ; pour K=32, L=11 est exclu par l'inégalité analytique A13. Tous les autres horizons cycliques strictement inférieurs à c et tous les horizons locaux de c à g-1 sont parcourus intégralement. Ils restent dans le domaine L<=floor(K/2) des lemmes utilisés. Les témoins sont rejoués sur la transformation entière, en vérifiant les périodes exactes et, pour g, l'inclusion de l'image dans les points de période cinq.

| K | Horizon | Type | Etats marqués | Visites locales | Exclusions par plancher de rang |
|---:|---:|---|---:|---:|---:|
|31|11|cycle|9802|0|0|
|31|12|cycle|141492|0|0|
|31|13|local|698092|67|0|
|31|14|local|5950711|150092|10437|
|32|12|cycle|88599|0|0|
|32|13|cycle|1137374|0|0|
|32|14|local|4391705|6486|432|

Les sept parcours se terminent sans témoin. Les compteurs cumulatifs (avec multiplicité entre racines) sont 20603 racines canoniques, 12417775 états marqués, 156645 visites locales, 10869 exclusions directement attribuées au nouveau filtre de préfixe et 1160 doublons. Ces compteurs ne mesurent pas un gain de temps face à un banc sans filtre. Le passage de Delta=2 à Delta=1 de K=31 à K=32 est un cas négatif pour la monotonie en K ; il ne réfute pas une croissance non bornée sur une sous-suite.

## 3. Rejeu et portée

```sh
node --max-old-space-size=1536 verification/boolean/verify_order_five_rank_floor.js > /tmp/fep-a16.json
cmp /tmp/fep-a16.json results/boolean/order_five_rank_floor.json
```

Le vérificateur utilise des masques non signés sur 32 bits (K<=32, bit 31 inclus). Il reprend les rotations canoniques de gaps, l'automate marqué et les relaxations de continuations d'A12–A13, avec immobilités admises. Les 27 horizons des modules 7 à 12 sont comparés à une énumération directe des transformations distinctes, avec filtre activé et désactivé pour la recherche locale. Le certificat regroupé a été reproduit à l'identique sur CPU isolé. SHA-256 du JSON : `1440245eecf24de3a20ad5b63ef0b72fe1728a5ed804a62020b94c21e1d07a0a`. Le retour de commande a expiré mais le fichier complet de sortie a été retrouvé et comparé octet pour octet ; aucun temps d'exécution ou code de sortie de processus n'est revendiqué pour ce rejeu.

Limites : pas de Rust disponible dans l'environnement de calcul, choix de JavaScript compatible avec la CI existante ; aucune exclusion exhaustive à K>32 ; aucune affirmation de gain de performance, de priorité bibliographique ou de relecture indépendante. La croissance non bornée de Delta reste ouverte. Référentiel normatif FEP 6.0 inchangé, aucun matériel partagé ni entraînement IA. La validation GitHub et la règle d'âge restent obligatoires.
