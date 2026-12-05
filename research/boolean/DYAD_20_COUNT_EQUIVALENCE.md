# FEP-DYAD 20 — Équivalences exactes et mutualisation des comptages conditionnels

Note non normative prolongeant DYAD-19. On conserve les blocs, la graine, les couvertures, les candidats avec leurs multiplicités, la fonction objectif, les décisions et leur départage. Le lot optimise le calcul des comptes, sans changer les dimensions de localisation.

## 1. Symétries de comptage (D)

Noter H_m(k,s) le nombre de sous-ensembles d'indices étiquetés de cardinal k et de somme s, les niveaux 0,1,2 ayant respectivement les multiplicités m=(a,b,c). Poser N=a+b+c et W=b+2c. Par convention un compte hors domaine vaut zéro.

La réflexion des niveaux, e -> 2-e, donne une bijection de sous-ensembles entre H_(a,b,c)(k,s) et H_(c,b,a)(k,2k-s). La complémentation de la sélection, U -> U^c, donne une bijection entre H_m(k,s) et H_m(N-k,W-s). Ces deux involutions commutent. Leurs quatre transformations forment une orbite de taille au plus quatre :

    (a,b,c,k,s)
    (c,b,a,k,2k-s)
    (a,b,c,N-k,W-s)
    (c,b,a,N-k,2(N-k)-W+s).

L'orbite peut avoir une taille inférieure en présence de points fixes. La clé canonique est le minimum lexicographique numérique de ces cinq-tuples. Chaque requête d'une même orbite possède exactement le même compte. La preuve vaut aussi pour les cibles impossibles. La conservation des comptes ne dépend pas d'une hypothèse de distribution aléatoire des coefficients.

## 2. Comptage exact sans sommation dans les cas dégénérés (D)

Pour k dans [0,N], les sommes minimale et maximale accessibles sont

    low=max(0,min(b,k-a))+2*max(0,k-a-b)
    high=2*min(c,k)+max(0,min(b,k-c)).

Cela résulte du remplissage des k places dans l'ordre croissant ou décroissant des niveaux. Une cible hors de cet intervalle a un compte nul. Une cible dans l'intervalle n'est pas nécessairement accessible (par exemple lorsque seul les niveaux 0 et 2 sont présents).

Si un seul niveau e est présent, le compte est C(N,k) lorsque s=e*k, sinon zéro. L'histogramme vide est inclus avec N=k=s=0, compte 1. Si exactement deux niveaux i<j sont présents, de multiplicités m_i,m_j, le nombre v d'indices sélectionnés au niveau j est nécessairement

    v=(s-i*k)/(j-i).

Si v n'est pas entier, le compte est nul. Sinon le compte vaut

    C(m_j,v)*C(m_i,k-v),

avec la convention des coefficients binomiaux nuls hors domaine. Ces cas ne demandent aucune sommation. Pour trois niveaux présents, on utilise la formule binomiale de DYAD-19, avec ses bornes exactes de sommation. Aucun cas à trois niveaux n'est supposé impossible dans le constructeur général.

## 3. Mutualisation et parité (D)

Ouvrir un cache vide pour le comptage initial d'un profil correctif, puis un autre cache vide à chaque décision conditionnelle, commun aux deux branches de cette décision. Rejeter immédiatement les requêtes k hors de [0,N] ou s hors de [0,2k]. Pour toute autre requête, construire sa clé canonique. Si la clé est présente, restituer son compte exact ; sinon calculer le compte par la section 2 et le mémoriser. Détruire le cache à la fin de la décision. Les entrées nulles sont mémorisées au même titre que les autres.

Les candidats, y compris d'éventuels doublons provenant de différents domaines, continuent à contribuer séparément à la somme du nombre de rejets. Il ne faut pas fusionner leurs poids ou leurs contributions : seule l'évaluation de H est mutualisée. Puisque les comptes sont identiques requête par requête, les numérateurs et dénominateurs des espérances conditionnelles, leurs comparaisons par produits croisés, et le départage par zéro en cas d'égalité restent inchangés. Par induction sur les décisions et les profils correctifs, le constructeur produit exactement les mêmes profils, dans le même ordre, que DYAD-19. La rigidité et les profils de localisation sont donc conservés.

## 4. Nouveau majorant de la phase corrective (D)

A une décision fixée, le suffixe contient L indices. Pour chaque candidat actif le total N de ses multiplicités est L ou L-1, selon la présence dans le suffixe de sa coordonnée interdite. Il y a au plus deux valeurs du cardinal demandé k (une par branche). Le nombre de triplets non négatifs de somme N est C(N+2,2)=O(n^2). Pour chaque triplet et cardinal, les cibles retenues sont des entiers de [0,2k], soit O(n) valeurs. Le nombre de requêtes distinctes valides dans un cache local est ainsi O(n^3). La canonicalisation ne peut pas augmenter ce nombre, même si les cardinaux transformés peuvent différer des cardinaux demandés. Le comptage initial satisfait la même borne.

Il y a K=O(n^4) candidats d'après DYAD-19. Chaque décision demande O(K) requêtes, chacune nécessitant O(1) opérations de formation de clé, et au plus O(n^3) évaluations différentes du noyau. Une évaluation coûte au plus O(n) termes binomiaux. Avec une table de Pascal commune et un accès associatif à coût unitaire (ou adressage direct par le cinq-tuple borné), la décision coûte donc O(K+n^4)=O(n^4) opérations arithmétiques sur les comptes et les clés. Pour O(n) décisions par profil et O(log n) profils, la phase corrective a un majorant

    O(n^5 log n)

en opérations arithmétiques, contre O(n^6 log n) pour le majorant DYAD-19. Cette borne inclut les parcours de candidats et les retraits d'indices, mais pas leur énumération initiale et leur filtrage sur la graine. Les compteurs ont O(n+log K) bits ; ce n'est pas une borne en opérations binaires ni en temps CPU mesuré. Une implantation avec arbre associatif équilibré introduit un coût logarithmique pour les accès ; la version Map du banc ne revendique pas de garantie déterministe de temps d'accès.

Le cache local peut contenir O(n^3) comptes exacts au pire, en plus de la table commune de Pascal O(n^2), des trois multiplicités par candidat et des vecteurs de coefficients et autres états. Il s'agit d'un compromis de stockage, non d'une amélioration garantie de la mémoire par rapport à DYAD-19. Les nombres d'entrées observés ci-dessous sont beaucoup plus petits que ce majorant, mais ne permettent pas d'abaisser celui-ci universellement. Une implémentation à adressage direct du domaine des clés peut préserver la borne d'opérations ; les allocations concrètes doivent être dimensionnées séparément.

## 5. Qualification et reproductibilité (V)

Rejeu : node verification/boolean/verify_dyadic_count_equivalence.js.
Certificat : results/boolean/dyadic_count_equivalence.json.

Le vérificateur dérive du code DYAD-19 au SHA fccfe323dda381368f7ddfe42f8588e3ac8214df. Il conserve les oracles des couplages et de la rigidité, et compare chaque requête mutualisée au noyau direct non mutualisé. Cet appel de référence est réservé à la qualification : les compteurs d'évaluations du noyau optimisé ne comptent pas son coût. Il compare également au certificat DYAD-19 tous les profils dans leur ordre, 200 champs de cas et 34 compteurs communs.

Pour les dix couples (q,c) de référence, n<=36 :

| n | Requêtes | Hors domaine | Hits | Évaluations canoniques | Pic cache |
|---:|---:|---:|---:|---:|---:|
| 6 | 0 | 0 | 0 | 0 | 0 |
| 8 | 168 | 14 | 69 | 85 | 9 |
| 9 | 0 | 0 | 0 | 0 | 0 |
| 10 | 1008 | 60 | 750 | 198 | 14 |
| 12 | 0 | 0 | 0 | 0 | 0 |
| 14 | 1376 | 100 | 781 | 495 | 23 |
| 15 | 8956 | 475 | 7683 | 798 | 23 |
| 20 | 35214 | 1480 | 31885 | 1849 | 31 |
| 28 | 198140 | 6470 | 187424 | 4246 | 33 |
| 36 | 566082 | 16846 | 543013 | 6223 | 33 |
| Total | 810944 | 25445 | 771605 | 13894 | 33 |

Le pic est le maximum sur les caches locaux et n'est pas une somme. Les 771605 hits représentent 95,15 % de toutes les requêtes et 98,23 % des requêtes retenues après le test hors domaine. Les 13894 évaluations représentent 1,71 % de toutes les requêtes. Les 25445 requêtes hors domaine sont rejetées sans cache. La décomposition permet de distinguer la mutualisation (14357 clés brutes différentes cumulées par scope) de l'effet propre des symétries (13894 clés canoniques, soit 463 clés de moins, environ 3,23 %). Le bénéfice dominant dans ce banc est la répétition de requêtes identiques, pas la seule symétrie.

Parmi les 13894 évaluations canoniques, 3138 sont annulées par les bornes de support, 209 ont au plus un niveau présent, et 10547 utilisent la formule à deux niveaux. Aucune évaluation canonique de ce banc ne requiert la somme à trois niveaux. Le noyau de DYAD-19 effectuait 668872 termes de sommation sur les mêmes requêtes. Le noyau optimisé n'en effectue aucun sur ces dix blocs, mais effectue des produits binomiaux dans le cas à deux niveaux, des accès au cache et des calculs de clés. L'absence de sommes à trois niveaux est un résultat V et non un théorème pour toutes les tailles.

Pour couvrir cette branche générale, l'oracle exhaustif indépendant des 216 histogrammes (a,b,c) dans [0,5]^3 énumère 250047 sous-ensembles étiquetés et contrôle 36828 cibles de cardinal et de somme, dont les cibles hors domaine. Il vérifie 110484 identités de symétrie et les clés d'orbite correspondantes. Le noyau canonique optimisé est contrôlé sur les 36828 cibles, dont 5750 appels à la branche trois niveaux, totalisant 8000 termes de sommation. Ces compteurs synthétiques sont séparés des compteurs de construction.

PASS_EXACT : 810944 parités de requêtes, 1080 scopes de cache, 1240 profils ordonnés identiques, 45 ajouts correctifs et 1035 décisions identiques. Zéro assertion échouée.

## 6. Portée et limites

Le choix de la canonicalisation numérique et de la durée de vie du cache par décision est méthodologique. Le lot démontre la parité et un majorant de comptage amélioré ; il ne démontre ni une accélération CPU ni une réduction de RSS, ni un taux de hit universel. Le banc contient intentionnellement les oracles anciens et les structures d'audit, qui ne sont pas requis en production. La réduction des appels au noyau n'est pas une mesure de temps. La question de savoir si les candidats compatibles avec la graine et la couverture ont toujours deux niveaux au plus reste ouverte ; l'absence de requêtes nécessitant trois niveaux dans ces dix cas justifie une recherche séparée, pas la suppression de cette branche. Aucun port Rust ni transfert externe qualifié. Référentiel normatif FEP inchangé ; relecture indépendante requise.

Intégration : branche empilée sur le SHA fccfe323dda381368f7ddfe42f8588e3ac8214df de #115. Les dépendances #114 et #115 restent soumises à leurs contrôles obligatoires avant intégration.
