# FEP × Boole A15 — Dilatation raccourcie et profondeur transitoire exacte

Note non normative prolongeant [A14](FUSION_A14_MODULAR_DILATION.md) et [A13](FUSION_A13_ORDER_FIVE_LOCALITY_COUNTEREXAMPLES.md). Deux objectifs : réduire le rapport asymptotique de la longueur cyclique à l'ordre cinq, puis mesurer exactement le coût de restauration du rang d'un mot dilaté. Il ne faut pas confondre ce dernier coût avec le déficit des minima.

## 1. Théorème de dilatation raccourcie (D)

Pour tout entier n>=1,

    c(27n,5) <= 10n + floor(n/2) + 1.

En particulier,

    liminf_(K->inf) c(K,5)/K <= 7/18 = 0,388888...

Cette borne améliore le rapport 11/27 d'A14. Elle ne revendique pas l'optimalité asymptotique.

### 1.1. Construction

Écrire K=27n et choisir un entier a tel que n/2<a<=n. Pour une cible b, la notation b^ell représente ell répétitions du générateur T_b, et non une puissance du nombre b. On utilise le mot de onze blocs

    (17n)^a (18n)^n (19n)^n (24n)^n (25n)^n
    0^n (4n)^n (5n)^n (10n)^n (11n)^n (12n)^n.

La longueur est 10n+a. Les cinq points initiaux marqués sont

    (0,4n,8n,12n,16n+a).

Le choix a=n redonne la dilatation ordinaire du témoin d'A13 pour K=27. Le choix a=floor(n/2)+1 est le plus petit entier satisfaisant la condition stricte de cette construction.

### 1.2. Preuve affine directe

Pour un centre fixe b répété ell fois, un point relevé x dont la distance signée au représentant du centre est d avec |d|<K/2, a pour sortie relevée

    x + sign(d)*min(ell,|d|).

Si d=0, la sortie est x. Cette formule découle de la règle élémentaire : le point avance vers le centre jusqu'à absorption, sans changer de direction avant de l'atteindre. On utilise le représentant b+kK correspondant au demi-cercle le plus court.

La table suivante donne les sorties relevées exactes des cinq points après chacun des blocs ; les valeurs négatives sont des représentants sur Z, non des erreurs de réduction.

| Bloc appliqué | x0 | x1 | x2 | x3 | x4 |
|---|---:|---:|---:|---:|---:|
| initial | 0 | 4n | 8n | 12n | 16n+a |
| 17n, a fois | -a | 4n+a | 8n+a | 12n+a | 17n |
| 18n | -n-a | 5n+a | 9n+a | 13n+a | 18n |
| 19n | -2n-a | 6n+a | 10n+a | 14n+a | 19n |
| 24n | -3n | 5n+a | 11n+a | 15n+a | 20n |
| 25n | -2n | 4n+a | 12n+a | 16n+a | 21n |
| 0 | -n | 3n+a | 11n+a | 17n+a | 22n |
| 4n | 0 | 4n | 10n+a | 18n+a | 23n |
| 5n | n | 5n | 9n+a | 19n+a | 24n |
| 10n | 2n | 6n | 10n | 18n+a | 25n |
| 11n | 3n | 7n | 11n | 17n+a | 26n |
| 12n | 4n | 8n | 12n | 16n+a | 27n |

Chaque ligne découle de la formule précédente et de n/2<a<=n. Par exemple, au bloc 18n, la distance du deuxième point 4n+a est 14n-a<13,5n, ce qui sélectionne la direction positive. L'inégalité stricte explique pourquoi a=n/2 ne peut pas être admis par cette preuve. Au bloc 24n, le représentant pertinent du centre pour le premier point -2n-a est -3n ; sa distance négative vaut n-a, inférieure à la longueur n du bloc. L'absorption produit exactement -3n.

Le certificat vérifie les 55 transitions de cette table par des inégalités homogènes exactes, sans borne supérieure sur n. Pour une forme p*n+q*a, la non-négativité sur le cône n>0,n/2<a<=n équivaut aux deux conditions 2p+q>=0 et p+q>=0. La positivité stricte équivaut aux mêmes conditions avec p+q>0. Pour chaque entrée de la table, un représentant du centre et un sens sont certifiés, avec distance inférieure à K/2 et branche saturée ou pleine correspondante. Les cinq points sont aussi certifiés distincts et circulairement ordonnés à chaque frontière de bloc. La dernière ligne est la première décalée d'un indice, avec 27n pour la dernière sortie. Elle prouve un cycle exact de longueur cinq. □

Le choix annoncé de a donne la borne universelle. En divisant par 27n et en faisant tendre n vers l'infini, on obtient (10+1/2)/27=7/18. La réduction du coefficient de longueur par rapport à A14 est 1/54 du module ; le gain relatif asymptotique sur le témoin précédent vaut 1/22 (environ 4,545 %).

## 2. Profondeur transitoire et stabilisation des dilatations (D)

Pour une transformation finie F, définir d_F(x) comme le nombre minimal d'itérations pour atteindre son ensemble périodique, et H(F)=max_x d_F(x). Si toutes les orbites périodiques ont longueur q>=2, alors

    F^s est local d'ordre q si et seulement si
        s>=H(F) et pgcd(s,q)=1, pour s>=1.

En effet, l'image de F^s est contenue dans les points périodiques exactement lorsque s>=H(F), et elle contient toujours tout l'ensemble périodique, car F y est bijective. Les points périodiques de F^s sont les mêmes que ceux de F. Sa restriction périodique est la puissance s de cycles de longueur q, donc d'ordre q/pgcd(s,q). □

La conjugaison par types résiduels d'A14 préserve toute l'orbite d'un point, y compris les absorptions vers la grille. Elle préserve donc également sa profondeur. L'histogramme des profondeurs d'une dilatation quelconque est la somme de celui de la grille et des histogrammes de ses couches non nulles, pondérés par leurs multiplicités. Le maximum de profondeur est le maximum des maxima des types présents. Ainsi les représentants n=1,2,3 suffisent à calculer la profondeur de toute dilatation entière d'un mot fixé, et à déterminer le plus petit exposant positif donnant un élément local d'ordre q. Aucun passage à la limite numérique n'est nécessaire.

## 3. Application au témoin local de K=27 (D+V)

Reprenons le témoin local U d'A14, de longueur 13, dont la dilatation U[n] perd sa localité lorsque n>=2 :

    U=(17,18,19,20,21,4,25,9,9,10,11,12,16).

Noter F_n la transformation de U[n]. Les profondeurs sont calculées exactement sur les représentants, par élimination des sommets d'indegre nul du graphe fonctionnel puis propagation inverse des distances.

| Type de couche | profondeur 0 | profondeur 1 | profondeur 2 | profondeur 3 |
|---|---:|---:|---:|---:|
| grille | 5 | 22 | 0 | 0 |
| basse | 0 | 22 | 4 | 1 |
| médiane | 0 | 22 | 4 | 1 |
| haute | 5 | 22 | 0 | 0 |

Il en résulte, pour tout n>=1, l'histogramme exact :

    # profondeur 0 = 5*ceil(n/2),
    # profondeur 1 = 22*n,
    # profondeur 2 = 4*floor(n/2),
    # profondeur 3 = floor(n/2).

La somme est 27n. La profondeur maximale vaut 1 si n=1 et 3 sinon. Comme les cycles ont tous longueur cinq, le plus petit exposant positif donnant un élément local d'ordre cinq est 1 si n=1, et 3 si n>=2. En particulier, malgré un nombre non borné de points transitoires dans l'image, le nombre de répétitions du mot nécessaire à sa stabilisation reste uniformément borné. La longueur de cette réparation par répétition est 39n pour n>=2 ; elle n'est pas revendiquée minimale parmi les suffixes arbitraires.

### 3.1. Borne de réparation à rang périodique fixé (D)

Chaque générateur élémentaire diminue le rang d'une transformation composée d'au plus deux, puisqu'il possède une seule fibre triple non singleton. Soit S un suffixe arbitraire de longueur s appliqué après F_n, avec pour objectif une image de cardinalité au plus |Per(F_n)|. Alors

    rank(S o F_n) >= rank(F_n)-2s,

d'où, par A14,

    s >= ceil((rank(F_n)-|Per(F_n)|)/2)
      = ceil(5*floor(n/2)/2).

Cette borne s'applique en particulier à toute réparation qui doit restaurer exactement l'image périodique originale (ou son cardinal). Elle croît linéairement en n. Elle ne s'applique pas sans cette contrainte à une réparation autorisée à créer un ensemble périodique de rang supérieur. Elle ne démontre pas non plus une minoration de g(27n,5), puisqu'un autre mot peut éviter le préfixe imposé U[n].

On dispose donc d'une séparation rigoureuse entre un coût de restauration à rang fixé, non borné en lettres, et un exposant de stabilisation uniformément égal à trois.

## 4. Certificat et qualification

Rejeu : node verification/boolean/verify_shortened_dilation.js. Certificat : results/boolean/shortened_dilation.json.

Résultat exécuté : 55 transitions de blocs affines et 60 contrôles de distinction symboliques, 64 modules dilatés jusqu'à K=1728, 109440 déplacements marqués rejoués, 2171 lettres de rejeu sur des transformations entières, 4509 profondeurs comparées à leurs types représentatifs, 351 contrôles de grille et 13 contrôles de rang. Les histogrammes et les exposants minimaux sont contrôlés aux facteurs 1..10,16,32,64. Zéro assertion échouée.

Le raccourcissement a été découvert par suppressions gloutonnes dans le mot dilaté ; sa validité universelle résulte de la preuve affine, non de l'heuristique de recherche. Les théorèmes de raccourcissement, de stabilisation et de restauration sont D, les tables des représentants de profondeur sont V. Les essais de suppression sur trois témoins locaux stables (K=26,28,30) aux facteurs 2,3,4,5,8,12 n'ont trouvé aucune suppression préservant la localité à ces mots fixés ; ils ne constituent pas une exclusion de mots plus courts en général. Aucune nouvelle minoration asymptotique de g(K,5) n'est obtenue et la croissance de Delta(K,5) reste ouverte. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies. Aucun transfert externe ni entraînement IA.

## 5. Intégration

La branche de cette note est empilée sur le commit A14 de la PR #100, afin de ne pas invalider ses deux exécutions CI terminées avec succès. Les tentatives de fusion de #100 ont reçu HTTP 405 : contrôle obligatoire fep-required-ci attendu, alors que les deux jobs portent ce nom et sont réussis. Aucun contournement des règles de protection n'est effectué. La présente branche dépend donc de l'intégration de #100.
