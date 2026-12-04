# FEP × Boole A1 — Complexité du suivi d’état et spectre modulaire

4 décembre 2026. Référentiel FEP 6.0 release 1.0, ZEKRITI TAREK. Note de recherche hors noyau : aucune loi, constante, convention de signe ni page normative modifiée.

## Énoncés : phase seule et noyau complet

- **[D, propre à FEP pour la classification]** Soit `T_b(x)=f_K(x,b)=x+u_K(b−x) mod K`, et `M_K=<T_b>` (le mot vide donne l'identité). Les relèvements de `T_b` sont monotones de degré circulaire un, donc les compositions préservent l'ordre circulaire faible. Le groupe de neutre idempotent `e` s'injecte dans les permutations circulaires de `Im(e)` : `g=g∘e`. Tous les groupes locaux sont donc cycliques. Pour K=2, le monoïde est trivial ; pour K=3, identité et constantes ; pour K=4, identité, quatre projections sur des paires antipodales et quatre constantes. À K=4, toute lettre suivante fixe une paire antipodale point par point ou l'écrase en constante. Ces trois monoïdes sont apériodiques. Voir les [preuves de référence](../../docs/source/FEP_niveau1_chapitre17.md).
- **[D / DA / V, non-apériodicité]** Pour K impair ≥5, le [chapitre 18, §18.6](../../docs/source/FEP_niveau1_chapitre18.md) réalise tous les ordres locaux 1,…,K−2. Pour K pair entre 6 et 14, le certificat ci-dessous exhibe un groupe non trivial. Pour K pair ≥16, la [classification assistée du rang K−4](../../docs/source/FEP_niveau1_rang_K_moins_4_complet.md), composante 0, fournit un groupe d'ordre (K−4)/2. Le résultat couvre donc chaque K entier ≥5, sans prétendre classifier tous les ordres des grands modules pairs.
- **[Hérité + application D]** Pour un K fixé, le produit d'un mot sur ce monoïde est dans AC⁰ si K≤4 et dans ACC⁰ pour tout K. Pour K≥5, la présence de C_p donne une réduction de MOD_p au produit (donc hors AC⁰). Ne pas confondre évaluation d'un *mot* et évaluation d'un *circuit* de produits. Ne pas déduire une séparation ACC⁰/NC¹.
- **[D, résultat antérieur FEP #81]** Le monoïde du **noyau complet**, qui conserve motif, phase, polarité et autres composantes, n'est pas le monoïde de phase. Pour un profil entier fixé aux constantes de référence et paramètres admissibles, [#81](https://github.com/Memorithm/FEP/pull/81) fournit le plongement local de T_(2BK−1), donc un groupe non résoluble. Le problème du mot est NC¹-complet sous les réductions AC⁰ usuelles. L'appartenance a une preuve directe par produit équilibré et table de multiplication du monoïde fixé. Ces résultats ne portent ni sur K fourni en entrée ni sur la complexité d'un entraînement.

## MOD_p : ce qui est exactement certifié

Pour un premier p, un C_p local réalise le prédicat « nombre de 1 multiple de p » : faire jouer le neutre local pour 0 et un générateur du groupe pour 1, comparer le produit au neutre ; les mots sont de longueur positive. Pour des entrées en lettres T_b, remplacer ces deux éléments par des mots fixes ; dans le problème du mot sur M_K, ils sont simplement deux lettres de l'alphabet. Réciproquement, avec une substitution fixe en deux mots et lecture du produit ou de son action, la suite sur les entrées 1^n doit avoir période éventuelle divisible par p. Elle provient des puissances d'un élément du monoïde ; leur partie périodique donne un groupe dont l'ordre est divisible par p. Cette équivalence porte sur ce **codage par substitution fixe**, pas sur l'exclusion de toutes les réductions AC⁰ vers un monoïde à plusieurs modules premiers.

Pour **tout K impair ≥5**, les premiers certifiés sont exactement les p≤K−2 (D). Pour K pair ≥16, les facteurs premiers de (K−4)/2 sont garantis ; la borne de rang K−4 borne les premiers possibles. Les absences intermédiaires ne sont pas prouvées pour les grands K pairs. **Exemple négatif :** K=14 et K=16 n'ont pas le même spectre : 11 est absent à K=14 et présent à K=16 (V). La borne de rang ne suffit pas à lire le spectre.

| K pairs contrôlés | Premiers p |
| --- | --- |
| 2, 4 | aucun |
| 6 | 2, 3 |
| 8 | 2, 3, 5 |
| 10, 12, 14 | 2, 3, 5, 7 |
| 16 | 2, 3, 5, 7, 11 |

**[V]** Le graphe à rang r a pour sommets les r-parties ; une arête est retenue exactement quand T_b agit injectivement, et porte son décalage. Dans une composante fortement connexe, les différences de potentiels engendrent les poids des circuits dans Z/r. Une boucle permutant une partie se prolonge en un groupe de puissances périodiques du mot, dont l'ordre est multiple de celui observé. Inversement tout groupe local fournit de tels circuits sur l'image de son neutre. Prendre les diviseurs des ordres par composante donne ainsi le spectre exact. Le parcours du monoïde par fermeture sous lettres et le calcul des cycles de chaque transformation recoupent les premiers pour K=2…9, par une méthode sans graphe de parties. K=2…16 sont contrôlés par SCC. Rejeu : `node verification/boolean/verify_phase_modular_spectrum.js`, avec certificat JSON inscrit au manifeste des relectures.

## Banc IA proposé [protocole, non exécuté]

Trois niveaux, à distinguer d'un classement préalable des architectures : (1) phase apériodique K=4, suivi exact et réinitialisation ; (2) phase K=8, cycles d'ordres premiers 2/3/5 isolés et contrôle d'ordre non disponible ; (3) secteur local non commutatif issu de #81, composition de permutations sur cinq codes au minimum. Comparer Transformer causal, SSM et RNN à paramètres/entraînement appariés, contre un oracle fini et des baselines position seule et bag-of-tokens. Appariement de la taille d'alphabet, de la longueur effective et de la fréquence des états autant que possible ; équilibrage des résidus et perturbations préservant le multiensemble des lettres, mais pas toujours le produit. Apprendre sur des longueurs 16…128 ; séparer validation et TEST d'extrapolation 256…512 ; mesurer exactitude de l'état final et par préfixe, et persistance après une réinitialisation. Utilité potentielle : isoler le suivi de phase, de résidu et de composition non commutative. Aucune supériorité ni performance matérielle revendiquée.

## Antériorité

- Barrington et Thérien, [Finite Monoids and the Fine Structure of NC¹](https://doi.org/10.1145/48014.63138), JACM 1988, pour le lien monoïdes/circuits ; Smolensky, [Algebraic Methods in the Theory of Lower Bounds](https://doi.org/10.1145/28395.28404), STOC 1987, pour la limite modulaire. Ce sont des résultats **hérités**.
- Levi et Mitchell, [On rank properties of endomorphisms of finite circular orders](https://doi.org/10.1080/00927870500454091), 2006 : contexte classique des applications circulaires. Les groupes cycliques ne sont pas une nouveauté; la question FEP est l'accessibilité avec ses lettres T_b.
- Merrill, Petty et Sabharwal, [The Illusion of State in State-Space Models](https://proceedings.mlr.press/v235/merrill24a.html), 2024, et Li, Guo et Andreas, [(How) Do Language Models Track State?](https://proceedings.mlr.press/v267/li25r.html), 2025, précèdent le banc sur le suivi d'état et de permutations. L'échelle FEP est une proposition de jeu de tâches, pas une découverte sur ces classes de réseaux ni une revendication de priorité bibliographique.
