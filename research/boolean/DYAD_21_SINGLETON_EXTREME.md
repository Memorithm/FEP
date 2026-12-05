# FEP-DYAD 21 — Contre-exemple à deux niveaux et comptage à extrémité singleton

Note non normative prolongeant DYAD-19 et DYAD-20. On conserve les quatre couplages, la graine, la couverture de paires, les candidats, leurs multiplicités, la fonction objectif, les décisions et leur départage. Le lot réfute une conjecture de DYAD-20, mais établit une propriété structurelle suffisante pour borner uniformément le nombre de termes du comptage.

## 1. Résultats (D et V)

La conjecture selon laquelle tous les candidats compatibles avec la graine et la couverture possèdent au plus deux niveaux est fausse. Le contre-exemple V du §3 est obtenu pour q=8, c=6, n=22, sur la face de coordonnée 7 nulle (indices commençant à zéro). La forme a_15-a_16 possède trois niveaux et est compatible avec tous les profils de la graine et de la couverture sur cette face.

En revanche, le théorème suivant est analytique (D) : pour toute configuration cohérente de l'énumération cyclique DYAD-19 (avant même le filtrage), si les coefficients sur les coordonnées libres ont trois niveaux distincts, au moins un niveau extrême possède exactement une coordonnée. Cette propriété est conservée sur tout sous-ensemble des coordonnées libres dès lors que les trois niveaux y subsistent.

Ainsi, pour tout comptage effectivement nécessaire au constructeur, la formule générale à trois niveaux peut être évaluée avec au plus deux termes binomiaux, après une éventuelle réflexion des niveaux. Les cas à zéro, un ou deux niveaux restent traités par les formules sans sommation de DYAD-20. Le cache est conservé pour mutualiser les requêtes, mais il n'est plus nécessaire pour éviter une sommation de longueur O(q).

## 2. Théorème de l'extrémité singleton (D)

Reprendre les notations des quatre couplages de DYAD-19. Les arêtes sont orientées de la référence I vers son complément J. Poser b=L(I) dans {0,1}, et sigma=1-2b. Toute différence de coefficients sur une arête est soit zéro, soit sigma ; au plus une arête de chaque couplage est active. Il suffit de traiter sigma=+1 : le signe opposé inverse l'ordre des niveaux.

Le cœur M1/M2 est un cycle, ou un chemin après suppression d'une coordonnée cible du cœur. Il contient tous les sommets de I. Comme dans DYAD-19, les niveaux relatifs de ses sommets ont une amplitude au plus un : sur un arc simple, les contributions des deux couplages alternent de signe, et chaque couplage contient au plus une arête active.

Chaque sommet supplémentaire j possède deux voisins dans I, de niveaux x,y. Son niveau z satisfait z-x et z-y dans {0,1}. Si x et y sont distincts, z=max(x,y) est imposé. Si x=y, z=x ou z=x+1. Le second choix active simultanément une arête de M3 et une arête de M4. Les deux budgets d'arêtes actives étant limités à un, au plus un sommet supplémentaire peut avoir ce second choix. Tous les autres sommets supplémentaires restent à un niveau du cœur.

Si le cœur est constant, tous les sommets sont donc sur au plus deux niveaux. Si le cœur possède deux niveaux consécutifs, un troisième niveau ne peut apparaître que lorsqu'un sommet supplémentaire à deux voisins de niveau maximal est relevé d'une unité. Ce troisième niveau est supérieur au maximum du cœur et est atteint par ce seul sommet. Si sigma=-1, le troisième niveau est au contraire inférieur au minimum du cœur. Le même raisonnement vaut sur une face, car la suppression d'une cible conserve les deux arêtes de chaque sommet supplémentaire survivant et la connexité du cœur.

Après normalisation z_i=q*w_i=beta+q*e_i avec beta=min z_i, on a e_i dans {0,1,2}. Lorsque les trois niveaux sont présents, leurs multiplicités m=(a,b,c) satisfont

    min(a,c)=1.

Le retrait de coordonnées ne peut augmenter aucune multiplicité. Si les trois niveaux restent présents dans un suffixe ou tout autre sous-ensemble, le niveau extrême singleton est toujours présent exactement une fois. La réflexion échange les deux extrêmes, et la complémentation d'une sélection ne modifie pas l'histogramme. Les clés canoniques DYAD-20 conservent donc cette propriété. □

## 3. Contre-exemple reproductible (V)

Paramètres : q=8, c=6, n=22. Références I1={0,...,7}, I2={8,...,15}, les compléments sont ordonnés par indices croissants. Les quatre couplages et la couverture des paires sont exactement ceux de DYAD-19. La graine contient 103 profils ; 28 profils de poids 2q sont ajoutés par la couverture. Leur union contient 131 profils.

Sur la face f=7, le vecteur de numérateurs w (noté z dans les preuves) est nul sauf w_15=8 et w_16=-8. Ainsi L(a)=a_15-a_16. L'énumération cohérente et le filtre du constructeur retrouvent ce candidat parmi quatre candidats à trois niveaux. Sur les 59 profils de la face avant correction, L vaut zéro 26 fois et un 33 fois. Il est donc booléen sur ce domaine, mais n'est ni nul ni une projection : la pleine dimension de la face garantit l'unicité de ses coefficients.

Un profil de la couche q qui invalide cette forme est

    {0,1,2,3,4,5,6,16},

de masque décimal 65663, omettant les coordonnées 7 et 15. Il donne L=-1. Ce profil n'appartient pas à la graine et à la couverture initiales. Il sert de témoin négatif ; il n'est pas affirmé que le constructeur choisit précisément ce profil comme correction.

Le vérificateur reconstruit intégralement la graine, la couverture et le candidat. Il contrôle les 59 valeurs et le témoin négatif. Aucun argument de minimalité de ce contre-exemple parmi toutes les constructions ou tous les modules n'est revendiqué. La conjecture de DYAD-20 est ainsi réfutée sans ambiguïté. La propriété singleton du §2 ne contredit pas ce contre-exemple, qui a même ses deux niveaux extrêmes de multiplicité un.

## 4. Comptage exact à deux termes au plus (D)

Pour une requête H_m(k,s) avec trois niveaux présents, réfléchir si nécessaire les niveaux de manière à placer l'extrémité singleton au niveau 2. La transformation exacte est

    H_(a,b,c)(k,s)=H_(c,b,a)(k,2k-s).

Une fois c=1, le nombre j d'indices de niveau 2 sélectionnés ne peut être que 0 ou 1. Par la formule DYAD-19,

    H_(a,b,1)(k,s)
       = C(b,s)*C(a,k-s)
         + C(b,s-2)*C(a,k-s+1).

La convention C(m,h)=0 hors de 0<=h<=m rend cette formule exacte, y compris si un des deux termes est impossible. Les bornes de support DYAD-20 et les bornes exactes de sommation permettent de ne calculer que les termes admissibles. Les histogrammes à moins de trois niveaux utilisent les formules déjà établies. La réflexion choisissant la plus petite multiplicité extrême conserve aussi la formule générale sur un histogramme arbitraire, sans prétendre alors à la borne de deux termes.

La somme de rejets et l'espérance conditionnelle restent identiques à celles du noyau direct. Le cache de DYAD-20 est maintenu avec les mêmes clés et la même durée de vie. Le constructeur ne change ni l'ordre de parcours des décisions, ni les départages, ni les profils, pour une même graine. Les requêtes d'audit portant sur des histogrammes généraux sont séparées des requêtes effectivement produites par le constructeur.

## 5. Complexité (D)

Avec une table de Pascal commune, chaque compte du constructeur se calcule en O(1) opérations arithmétiques sur les comptes (au plus deux produits de trois coefficients binomiaux, ou la formule à moins de trois niveaux). La réflexion et les tests de support sont de coût constant en opérations sur indices. Les comptes ont une longueur binaire O(n+log K), comme dans les lots précédents. Le coût des multiplications BigInt n'est pas assimilé à un coût binaire constant.

Avec K=O(n^4) configurations candidates au plus, O(n) décisions par profil et O(log n) profils correctifs au plus, le majorant de la phase corrective est toujours O(n^5 log n) opérations arithmétiques. Mais cette borne ne dépend désormais plus d'un taux de hit ni du cache des requêtes : un comptage direct sans cache atteint aussi ce majorant. Dans l'algorithme de production sans cache, les comptes ne nécessitent qu'une table Pascal O(n^2) commune et trois multiplicités par candidat. Le vérificateur maintient le cache de DYAD-20 et ses oracles pour la parité, donc ne constitue pas un benchmark de ce mode sans cache. La borne O(n^5) évoquée comme objectif en DYAD-20 n'est pas établie : elle requerrait un autre raffinement du nombre de candidats, des étapes ou des parcours. La complexité totale du constructeur, la mémoire physique et le temps CPU ne sont pas mesurés.

## 6. Qualification reproductible (V)

Rejeu : node verification/boolean/verify_dyadic_singleton_extreme.js.
Certificat : results/boolean/dyadic_singleton_extreme.json.

Le vérificateur reprend les dix blocs de DYAD-20 et ajoute (q,c)=(8,6). Il compare les configurations cohérentes et les multiensembles de candidats avec l'ancien oracle des quatre couplages. Il contrôle l'extrémité singleton pour chaque configuration de largeur deux, sur le bloc entier et toutes ses faces, au départ et au rejeu final. Il contrôle aussi cette propriété sur chaque requête logique de trois niveaux et borne le nombre de termes de chaque évaluation canonique de construction. Chaque requête optimisée est comparée au noyau général DYAD-19 ; les masses et identités de symétrie sont conservées.

L'oracle synthétique des 216 histogrammes de multiplicités 0..5 est conservé. Parmi ses 36828 cibles, 6790 portent sur des histogrammes à trois niveaux avec une extrémité singleton. Leur compte optimisé est comparé à l'énumération exhaustive des sous-ensembles, et au plus deux termes sont utilisés. Les autres histogrammes synthétiques peuvent nécessiter plus de deux termes ; ils ne sont pas des états de construction.

Le nouveau bloc possède 104 candidats initiaux non triviaux, dont quatre à trois niveaux. Après neuf corrections, il contient 140 profils et toutes les formes non triviales sont éliminées par rejeu complet de l'énumérateur cyclique, vérifié contre l'oracle des quatre couplages. Les 140 témoins entiers sont contrôlés. Les dix blocs antérieurs conservent leurs 1240 profils ordonnés et 210 champs de cas exactement identiques à DYAD-20.

| Compteur | Valeur |
|---|---:|
| Configurations cohérentes, construction et rejeu | 208376 |
| Contrôles de largeur deux / extrémité singleton | 55164 |
| Domaines comparés à l'ancien oracle | 382 |
| Candidats trois niveaux compatibles avant correction | 4 |
| Requêtes de construction comparées | 837896 |
| Hits de cache | 794118 |
| Requêtes hors domaine | 27339 |
| Évaluations canoniques | 16439 |
| Évaluations canoniques à trois niveaux nécessitant la formule générale | 54 |
| Termes de sommation de construction | 81 |
| Maximum de termes d'une évaluation de construction | 2 |
| Tests synthétiques à extrémité singleton | 6790 |
| Décisions conditionnelles | 1233 |
| Corrections | 54 |
| Profils témoins entiers | 1380 |

PASS_EXACT, zéro assertion échouée. Sur le nouveau bloc seulement : 26952 requêtes, 22513 hits, 1894 hors domaine, 2545 évaluations canoniques ; les 54 évaluations générales à trois niveaux proviennent de ce bloc. Le pic de cache est de 34 entrées sur les onze cas. Les champs singletonRequests et threeLevelRequests comptent les évaluations canoniques (non les requêtes logiques totales), selon les tests placés dans le noyau. Aucun cas de rejet défensif des arêtes supplémentaires forcées n'a encore été observé. Les preuves sont indépendantes de cette couverture.

## 7. Intégration et limites

Le choix de réfléchir les niveaux pour placer la plus petite multiplicité au niveau 2 est méthodologique. Ce lot corrige explicitement la conjecture de DYAD-20, conserve la formule générale pour les histogrammes arbitraires et ne revendique pas un minimum global pour le contre-exemple. Aucun benchmark CPU/RSS ni port Rust ni transfert vers un autre dépôt qualifié. Référentiel normatif FEP inchangé ; relecture indépendante requise.

#114 fusionnée après CI verte (run 47490888433), SHA 84c1e68469adc55c7f9d1d1ff637f1346c6841a1. #115 redirigée vers main puis réconciliée au SHA f8ab2a61aa2525bae51f27d89ff92f6d99a80257 avec 64 certificats JSON. Ce lot est empilé sur le SHA 98d1da6b5fc91a133345742bf4725d5d2f5324c6 de #116, afin de préserver les dépendances et la CI de #115. Les branches dépendantes devront être réconciliées après intégration des lots précédents.
