# FEP — Moment de phase des arbres parfaits et classification de Smith quaternaire équilibrée

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Recherche des briques élémentaires. Suite des PR #32–34, fusionnées au départ de cette recherche. D = démonstration ; V = contrôle fini. Le produit étudié est la linéarisation entière du magma de phase, sans modification de loi.

## 1. Réseau de contrastes factoriel (D)

Pour K≥4, V=Z^K, W=ker epsilon où epsilon(e_i)=1, soit B_T=E_T N_n la composition de l'évaluation de l'arbre binaire T à n feuilles et de la somme des permutations de S_n. On note L_T=im B_T. Les colonnes ont toutes somme n! ; la colonne constante de phase i vaut n! e_i.

Pour deux phases adjacentes i,i+1, la loi est la projection droite sur cette paire. Tout arbre évalué sur un mot de ces deux phases restitue sa dernière lettre. Le multiset de n−1 copies de i et une copie de i+1 donne donc la colonne (n−1)![(n−1)e_i+e_(i+1)]. En soustrayant n! e_i, on obtient (n−1)!(e_(i+1)−e_i). Ceci vaut pour n≥2 et tout arbre. Les contrastes adjacents engendrent W.

On a ainsi (n−1)! W ⊆ L_T∩W ⊆ W, et la décomposition exacte

L_T = n! Z e_0 ⊕ (L_T∩W),
V/L_T ≅ Z/n! Z ⊕ W/(L_T∩W).

En particulier les K−1 premiers facteurs invariants divisent (n−1)!, le dernier vaut n!. Ceci affine la borne n! de la PR #33. Corollaire : pour n=p premier (y compris p=2), les K−1 premiers facteurs sont premiers avec p ; le seul facteur invariant divisible par p est le dernier, de valuation 1. Sur F_p, rang B_T=K−1 à l'ordre p, pour tout arbre et tout K≥4. Pour une caractéristique p>n, le rang est K. Ces conclusions ne nécessitent aucune symétrie du parenthésage.

## 2. Moment circulaire et identité des arbres parfaits (D)

Définir mu:V→Z/KZ par mu(e_i)=i mod K, prolongée additivement. Il ne s'agit pas d'une application d'augmentation ni d'un invariant de chaque pas élémentaire de FEP. La loi de phase vérifie

f_K(a,b)+f_K(b,a)=a+b mod K

pour toute paire : les pas opposés s'annulent, et les antipodes sont fixes. Par bilinéarité, mu(x⋆y+y⋆x)=mu(x)epsilon(y)+epsilon(x)mu(y) dans Z/KZ.

Soit P_h l'arbre binaire parfait de hauteur h, avec n=2^h feuilles : P_0 est une feuille, P_(h+1) comporte deux copies de P_h. Pour tout multiset étiqueté (a_1,...,a_n), même si les valeurs coïncident, on a

**mu(B_(P_h)(e_(a_1)⊗...⊗e_(a_n))) = (n−1)! sum_i a_i mod K.**

Preuve par induction. Pour n=1, immédiat. Pour n=2s, associer à chaque permutation des n étiquettes celle qui échange les deux moitiés, en conservant l'ordre interne. Cette involution sans point fixe sur les permutations regroupe deux sorties de racine f_K(x,y), f_K(y,x), dont la somme modulo K est x+y. Elle est égale à la somme des deux sorties gauches x,y. Ainsi le moment total est la somme des évaluations de la moitié gauche sur toutes les permutations. Pour chaque s-sous-ensemble I d'étiquettes de la moitié gauche, les s! permutations de la moitié droite multiplient la contribution gauche ; l'hypothèse inductive donne s!(s−1)! sum_(i∈I) a_i. Chaque étiquette appartient à binom(n−1,s−1) sous-ensembles, et s!(s−1)! binom(n−1,s−1)=(n−1)!. Aucune division dans Z/KZ n'est nécessaire. □

Posons d=gcd(K,(n−1)!). Le réseau image de B_(P_h) est inclus dans le réseau des z∈Z^K vérifiant simultanément epsilon(z)=0 mod n! et mu(z)=0 mod d. La réduction de mu modulo d est bien définie puisque d|K. Le morphisme de V vers Z/n!×Z/d donné par ces deux coordonnées est surjectif (e_0 et e_1−e_0 suffisent). Le quotient V/L_(P_h) surjecte donc sur ce produit ; son indice est multiple de n!d. Le quotient W/(L_(P_h)∩W) surjecte sur Z/d. C'est une obstruction entière pour tout arbre parfait. On ne prétend pas qu'elle soit complète à toutes les hauteurs.

En caractéristique p, lorsque p|K et p≤n−1, l'image possède les deux contraintes indépendantes somme nulle et moment nul modulo p, donc son rang est au plus K−2. Il ne s'agit ni d'un effet réservé aux nombres premiers ni d'une propriété de toutes les formes d'arbres.

## 3. Arbre quaternaire équilibré : résultat universel (D)

Soit T=(a⋆b)⋆(c⋆d), n=4. Pour K≥9, les facteurs de Smith de B_T sont

**(1 répété K−2 fois, gcd(K,6), 24).**

En particulier l'image entière est exactement le réseau

L_T={z∈Z^K : sum z_i=0 mod 24, sum i z_i=0 mod gcd(K,6)}.

Preuve : par §1, le quotient de W est annulé par 6. Il suffit de déterminer les rangs de B_T modulo 2 et 3, puisque ces deux composantes du quotient de W ont exposant premier. La borne d'augmentation est K−1 ; §2 donne la borne K−2 si p|K.

Le multiset de quatre phases distinctes (0,1,2,4) produit, en sommant les 24 permutations, la colonne 7e_1+16e_2+e_3. Voici un certificat analytique de cette colonne. Décomposer les permutations selon les trois appariements non ordonnés des quatre étiquettes. Pour {0,1}|{2,4}, les sommes des sorties des paires internes sont e_0+e_1 et 2e_3 ; en symétrisant le produit de ces sommes on obtient 2e_1+6e_2. Pour {0,2}|{1,4}, elles sont 2e_1 et e_2+e_3 ; on obtient 2e_1+6e_2. Pour {0,4}|{1,2}, les sommes sont e_1+e_3 et e_1+e_2 ; le produit symétrisé vaut 3e_1+4e_2+e_3. La somme des trois appariements est 7e_1+16e_2+e_3. Toutes les valeurs intermédiaires sont dans [0,4], où la loi est celle de la droite entière pour K≥9.

Identifier V mod p à F_p[X]/(X^K−1) et la rotation à la multiplication par X. Le polynôme de cette colonne est X(7+16X+X²). Modulo 2 il vaut X(1+X)² ; modulo 3 il vaut X(X−1)². Les rotations engendrent donc un sous-espace de dimension K−deg gcd((X−1)²,X^K−1). Cette dimension est K−1 si p ne divise pas K et K−2 si p divise K, car la multiplicité de la racine 1 de X^K−1 est 1 dans le premier cas et au moins p dans le second. Ces bornes inférieures atteignent les bornes supérieures. Donc W/(L_T∩W) est cyclique d'ordre gcd(K,6), et les facteurs invariants sont ceux annoncés. L'inclusion dans le réseau des deux contraintes de §2 est une égalité puisque leurs indices coïncident. □

L'indice vaut 24 gcd(K,6), et l'obstruction supplémentaire est exactement le moment modulo gcd(K,6). En particulier aucune autre obstruction entière ne subsiste à ce rang d'arbre et pour K≥9. Ceci ne concerne pas l'accessibilité des états consolidés ni celle du monoïde de transitions.

## 4. Petits modules et contrôles finis (D/V)

K=4 : l'identité de la PR #32 donne (6,6,6,24), indépendamment de l'arbre.
Pour K=5,6,7,8, l'énumération exacte des colonnes et élimination sur F_2,F_3 donne les rangs et facteurs suivants. Le quotient de W annulé par 6 (§1) garantit que ces rangs déterminent les facteurs entiers, sans approximation numérique.

| K | rang mod 2 | rang mod 3 | facteurs |
|---|---:|---:|---|
| 4 | 0 | 0 | 6,6,6,24 |
| 5 | 4 | 4 | 1,1,1,1,24 |
| 6 | 0 | 4 | 2,2,2,2,6,24 |
| 7 | 6 | 6 | six 1,24 |
| 8 | 5 | 7 | cinq 1,2,2,24 |
| ≥9 | K−1−[2|K] | K−1−[3|K] | K−2 fois 1, gcd(K,6),24 |

Le vérificateur indépendant calcule les colonnes directement avec la loi modulaire et les 24 permutations. Tout multiset a un représentant à entrée 0 par rotation. Les rotations des colonnes suffisent donc pour calculer les rangs. 123395 colonnes normalisées pour K=4..40, autant de contrôles du moment, 74 calculs de rang sur F_2,F_3, 32 témoins locaux K≥9. Pour K≥9 l'élimination cesse lorsque la borne supérieure analytique est atteinte, sans supprimer les contrôles du moment sur les autres colonnes. Pour K≤8 les rangs sont calculés exhaustivement ou atteignent la borne d'augmentation.

Un second contrôle direct calcule 792 moments pour arbres parfaits d'ordres 2,4,8 sur K=4..21 avec une graine fixe et permutations d'étiquettes explicites : 2912400 évaluations. Toutes les assertions finales ont réussi. Une première exécution a détecté une erreur dans la valeur attendue modulo 3 pour K=4 (rang nul, non 3) ; le contrôle a été corrigé en accord avec le théorème intégral antérieur. Les résultats universels reposent sur les preuves analytiques et non sur l'extrapolation.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_balanced_smith_moment.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_balanced_smith_moment.txt`.

Sources primaires : [filtration factorielle p-adique](FEP_niveau1_valuation_factorielle.md), [facteurs de Smith des parenthésages](FEP_niveau1_smith_parenthesages.md), [classification ternaire](FEP_niveau1_smith_ternaire.md). Les méthodes de réseaux, Smith et polynômes cycliques sont classiques ; l'identité de moment et la classification spécifique à cette loi restent à situer bibliographiquement. Les quatre autres arbres quaternaires ne sont pas classifiés ici ; le moment aux hauteurs supérieures fournit une obstruction, pas une classification. Aucun changement de loi ni du PDF cumulatif. Aucune CI exécutée pour ce lot.
