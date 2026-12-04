# FEP × Boole A9 — Forme normale directionnelle et exclusion locale paire à l'ordre quatre

Note non normative prolongeant [A8](FUSION_A8_ORDER_FOUR_ODD_LOCAL.md) et [A7](FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md). Pour K pair, on étudie les mots de longueur minimale L=K/2 dans les modules où cette longueur est réalisable selon A6. L'objectif est de distinguer l'existence d'un cycle de quatre points de la localité de la transformation entière.

## 1. Théorème de rigidité directionnelle (D)

Soit K=2m>=12 et W un mot de longueur m possédant un cycle de quatre points. Après réflexion éventuelle, son enroulement signé est +1 : l'enroulement est premier avec quatre, non nul, et sa valeur absolue est au plus 4m/K=2. Noter a_j les quatre positions initiales dans l'ordre relevé, a_(j+4)=a_j+K, et d_j=a_(j+1)-a_j. Les sorties relevées prescrites sont a_(j+1). Avec les déficits E_j(i)=i-(x_j(i)-a_j), les relations d'A6 donnent

    0<=E_j(i)<=m-d_j,
    0<D_j(i)=d_j+E_j(i)-E_(j+1)(i)<=m.

À chaque lettre, la somme des quatre déplacements est au plus deux : les configurations de quatre déplacements +1 ou trois +1 et un zéro sont exclues par l'argument d'arc d'A6, qui impose alors un écart >=m+1. Or la somme sur le mot entier vaut K=2m. Chaque lettre a donc exactement une somme de deux.

Deux configurations de signes seulement pourraient donner cette somme : trois +1 et un -1, ou deux +1 et deux zéros. La seconde est impossible. En effet, les deux points immobiles seraient nécessairement le centre et son antipode. Les deux points positifs sont dans le même demi-cercle ouvert entre eux ; l'autre demi-cercle est vide de points marqués. Il existe donc un écart D_j=m entre les deux points immobiles consécutifs. L'égalité D_j=m impose E_j=m-d_j et E_(j+1)=0. L'immobilité du premier augmente son déficit d'une unité, dépassant sa valeur finale admissible, contradiction.

Ainsi chaque lettre fait avancer exactement trois points de +1 et reculer le quatrième de -1. Le nombre de reculs du point j est nécessairement (m-d_j)/2. En particulier

    d_j = m mod 2 pour chaque j,
    sum_j E_j(i)=2i.

La congruence concerne les écarts initiaux, pas nécessairement les positions absolues. La somme des déficits détermine la profondeur. Ce résultat porte sur tous les mots à cette longueur et n'impose aucune restriction de rang à la transformation entière. □

## 2. Automate des déficits et coaccessibilité (D)

Par translation et choix d'un point initial du cycle, on prend a_0=0 et d_0=min_j d_j ; tous les quadruplets d'écarts positifs de somme K et de même parité que m sont énumérés, avec d_j<=m. Les symétries utilisées préservent la localité et la longueur : contrairement à une rotation cyclique du mot, elles sont des conjugaisons de la transformation entière.

Un état marqué est le vecteur E de quatre déficits entiers. La profondeur i=sum(E)/2 est implicite. Les positions courantes sont a_j+i-E_j modulo K. Une lettre de centre b est admissible si elle fait avancer trois points et reculer un seul, conserve les écarts strictement positifs, et si le nouveau déficit f_j satisfait

    0<=f_j<=m-d_j,
    (m-d_j)-f_j<=2*(m-i-1).

La seconde condition est une borne nécessaire sur le budget de reculs restant. À la profondeur m, l'état final est E_j=m-d_j. L'automate est acyclique par somme strictement croissante des déficits. Une récurrence arrière mémorisée conserve exactement les transitions coaccessibles à cet état terminal. Il ne faut pas confondre deux centres donnant le même état marqué : ils peuvent agir différemment sur les points non marqués. Toutes les étiquettes de centre admissibles sont donc conservées.

Pour décider la localité, on parcourt ensuite les transitions coaccessibles en augmentant l'état marqué de la table complète F des images des K entrées. À profondeur égale, deux couples (E,F) identiques ont exactement les mêmes continuations ; leur déduplication est sûre. Au terme du mot, on vérifie que les quatre points marqués forment le cycle prescrit. L'élément est local d'ordre quatre si et seulement si chaque point x de Im(F) satisfait F^4(x)=x et F^2(x)!=x. En effet, toutes les orbites périodiques d'une transformation circulaire monotone ont la même longueur ; et ces conditions imposent exactement une permutation d'ordre quatre sur l'image. Le test autorise tous les rangs multiples de quatre, et pas uniquement quatre.

Toute composition locale minimale de longueur m fournirait un chemin de cet automate par le théorème du §1. La normalisation des écarts couvre au moins un représentant de chacune de ses classes de conjugaison. L'absence de terminal local après le parcours complet est donc une exclusion exacte à cette longueur. Le procédé ne généralise pas à lui seul l'exclusion à des modules non parcourus.

## 3. Résultats finis (V)

| K | c(K,4) | g(K,4) | États terminaux dédupliqués par racine | Rang minimal à longueur cyclique minimale |
|---:|---:|---:|---:|---:|
| 12 | 6 | 7 | 5 | 5 |
| 16 | 8 | 9 | 95 | 5 |
| 18 | 9 | 10 | 1710 | 7 |
| 20 | 10 | 11 | 5670 | 5 |
| 22 | 11 | 12 | 54418 | 7 |
| 24 | 12 | 13 | 647708 | 5 |

Aucun des états terminaux ne vérifie le critère local. Les témoins de longueur c+1 d'A7 donnent immédiatement les minima locaux exacts. K=12,16 sont des contrôles croisés avec A3 ; K=18,20,22,24 sont quatre nouveaux minima locaux exacts. Le rang minimal n'est pas à lui seul un critère d'exclusion locale, puisque des rangs 8 ou 12 peuvent aussi porter des permutations d'ordre quatre. Tous les rangs observés sont soumis au test complet de périodicité. Les histogrammes de rang comptent des états terminaux distincts pour une racine ; les sommes entre racines ne sont pas un décompte de transformations distinctes du monoïde entier.

## 4. Certificat et suite

Résultat exécuté : 161 racines d'écarts, dont 101 coaccessibles ; 2748 états marqués et 5756 transitions marquées avant filtrage par coaccessibilité ; 1703187 états complets distincts par racine, 742138 doublons écartés, 2445224 extensions complètes, 709606 états terminaux testés. À chaque état complet, le certificat contrôle la cohérence des images marquées avec les déficits et, au terme, la permutation prescrite. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_even_exclusion.js. Certificat : results/boolean/order_four_even_exclusion.json. Le théorème directionnel est analytique et général ; les six exclusions locales sont finies. L'extension de la loi Delta(K,4)=1 à tous les pairs K>=16 est une conjecture compatible avec ces résultats, non démontrée ici. La classification impaire est complète par A8. Le parcours des états complets demeure coûteux (une première exploration sans mémorisation des transitions coaccessibles a dépassé le temps disponible) ; une représentation compacte des intervalles d'image serait une piste pour aller plus loin. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies. Aucun entraînement IA ni transfert externe.
