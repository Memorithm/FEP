# FEP — Monoïdes pairs : classification universelle du rang K−3

Référentiel de ZEKRITI TAREK, release 1.0, niveau 1. Complément aux chapitres 17 et 18 et à la PR #12 (Claude). Aucune loi modifiée.

## 1. Théorème (DA)

Pour tout entier pair K≥12 :

- N(K,K−3)=42K transformations de rang K−3 ;
- J(K,K−3)=7K images distinctes de ce rang ;
- tout couple (noyau, image) atteint de ce rang porte exactement une transformation.

Le statut DA signifie démonstration assistée par ordinateur : le contrôle fini est prolongé à tous les modules pairs par le lemme de localité ci-dessous. La conjecture P aux rangs inférieurs n'est pas résolue.

## 2. Réduction à un premier générateur normalisé

Écrivons K=2m. Comme au chapitre 17, T_b fusionne le triplet {b−1,b,b+1} en b ; les autres fibres non vides sont des singletons. Son image manque exactement les deux points b+m−1 et b+m+1.

Si une transformation f possède h trous (complément de son image), et si le triplet de T_b contient p points occupés, alors T_b∘f possède h+max(p−1,0) trous. Le rang ne croît jamais. Pour étudier les rangs K−2 et K−3, on peut donc éliminer définitivement tout successeur ayant plus de trois trous.

La covariance par rotation permet de normaliser le premier générateur à T_0. Le graphe à explorer part de T_0 et ne conserve que les transformations ayant deux ou trois trous. Pour qu'un successeur soit conservé, le triplet du prochain générateur doit contenir au moins un trou ; sinon les trois positions occupées sont fusionnées et le nombre de trous augmente de deux. Les seuls centres à tester sont donc b=y+d, où y est un trou et d∈{−1,0,1}.

## 3. Lemme de localité pour les mots courts (D)

Fixons m≥64. Considérons des mots d'au plus L=10 lettres dont les centres sont de la forme αm+β (modulo 2m), avec α∈{0,1} et |β|≤B=4. Ces mots sont paramétrés par les mêmes couples (α,β) pour tous m.

Posons H=26. Deux types de positions suffisent :

1. Les voisinages de 0 et de m, écrits x=αm+t avec |t|≤H. Ils sont disjoints. Pendant l'application d'un mot, le décalage entier de x varie d'au plus L. À chaque pas, la différence entre le centre et l'état s'écrit εm+q, où ε∈{0,1} modulo 2 et |q|≤B+H+L<64. Si ε=0, le pas vaut sign(q) ; si ε=1, il vaut −sign(q), avec sign(0)=0. Ces règles ne dépendent pas de m. Chaque sortie se décrit donc par αm+t+δ, où δ ne dépend pas de m.
2. Les deux intervalles restants, entre les voisinages. Sur chacun d'eux, les pas sont constants pour un mot donné : les positions intermédiaires ne peuvent franchir ni le centre ni son antipode, puisque la distance initiale aux deux repères dépasse H>B+L. La transformation est donc x↦x+δ sur chaque intervalle, avec un décalage propre au mot et à l'intervalle, indépendant de m. Cette même propriété vaut pour les positions à distance strictement supérieure à B+L des deux repères.

On en déduit trois invariances :

**Égalité des transformations.** Deux mots égaux comme applications pour m=64 restent égaux pour tout m≥64, et inversement. Les sorties sur chaque voisinage et les deux décalages sur les intervalles sont indépendants de m ; deux décalages compris entre −L et L sont égaux modulo 2m exactement lorsqu'ils sont égaux comme entiers.

**Trous de l'image.** Une position y à distance >H des repères possède un antécédent x=y−δ, en choisissant le décalage de l'intervalle correspondant. En effet x est encore dans le même demi-cycle, à distance >H−L>B+L des repères. Pour y=αm+t avec |t|≤H, tous les antécédents possibles sont y+e avec |e|≤L, car le mot déplace tout point d'au plus L. L'évaluation de ces candidats reste locale : la différence centre−état a un décalage borné par B+H+2L=50<64. L'existence d'un antécédent ne dépend donc pas de m. Les trous ont une description αm+t indépendante de m.

**Coupures manquantes du noyau.** Notons C(f)={x:f(x)=f(x+1)}. Dans les deux intervalles éloignés des repères, la translation ne fusionne aucune paire voisine. Aux frontières et dans les voisinages, l'égalité se décide avec les mêmes expressions locales (on peut aussi évaluer x+1 avec |t|≤H+1). Ainsi C(f) a une description locale indépendante de m. Pour les transformations considérées, de rang au moins K−3≥9, C(f) détermine entièrement le noyau en raison de la monotonie circulaire.

Ces invariances s'appliquent également aux mots translatés de ±1 si leurs centres restent dans |β|≤4. □

## 4. Certificat de fermeture indépendant du module (DA)

Le programme associé effectue un parcours exhaustif au module K=128, soit m=64. Il vérifie :

- 54 transformations normalisées au total, dont deux de rang K−2 et 52 de rang K−3 ;
- chaque transformation est représentée par un mot commençant par T_0, de longueur ≤9, dont tous les centres αm+β satisfont |β|≤2 ;
- chaque trou de chaque transformation a un décalage |t|≤3 autour de 0 ou m ;
- les seuls candidats à un successeur conservé sont b=y+d, d∈{−1,0,1}. Ils ont |β|≤4. Pour chaque candidat conservé, le successeur est déjà dans la liste des 54 applications.

Pour tout m≥64, interprétons les mots du certificat avec le nouveau m. Par invariance de l'égalité, ils restent distincts. Par invariance des trous, leur rang relatif à K est conservé. Chaque successeur admissible est donné par un mot de longueur au plus 10, dont les centres ont |β|≤4 : sa présence dans la liste, ou sa perte de rang, est donc indépendante de m. Aucun autre centre ne peut préserver le rang requis, par le critère du §2.

L'ensemble est ainsi fermé sous toutes les transitions autorisées. Tous ses éléments sont accessibles par leurs mots, dont les préfixes ne peuvent être de rang inférieur au résultat final. Il est donc exactement le graphe normalisé des transformations de rang ≥K−3 pour tout m≥64.

Le programme vérifie séparément tous les modules pairs 12≤K<128. Ceci ferme le domaine entier ; il ne s'agit pas d'une extrapolation à partir d'une série numérique.

## 5. Dénombrement global et noyau-image (DA)

Pour les transformations de rang K−3, les trois coupures manquantes comprennent les deux coupures voisines de la fibre triple du premier générateur. Deux débuts de mots distincts ne peuvent produire le même noyau que si leurs centres sont voisins : il faut alors trois coupures manquantes consécutives. Il ne peut y avoir plus de deux débuts possibles.

Dans la liste normalisée de 52 applications, le certificat trouve 20 applications qui appartiennent aussi à la liste normalisée translatée de +1 ou −1 ; chacune appartient à exactement une de ces deux listes. Cette propriété est stable par le lemme, qui s'applique aussi aux mots translatés. Après rotation du premier générateur en chacun des K centres, exactement 20K incidences sont donc comptées deux fois. Il reste 52K−20K/2=42K applications distinctes.

Pour les images, chaque ensemble de trois trous contient une paire à distance 2, car il est contenu dans le complément de l'image finale de T_b au sens suivant : il contient les deux trous obligatoires b+m−1 et b+m+1. Une orbite de tels ensembles sous rotation a exactement K éléments : une symétrie non triviale d'un ensemble de trois points imposerait trois points équidistants, avec écart K/3≥4, incompatible avec cette paire à distance 2.

Deux ensembles de trous normalisés peuvent être équivalents par rotation seulement si un trou du premier est envoyé sur un trou du second. Les translations à tester sont alors de la forme αm+β, |β|≤6 (différences de trous). Comme les trous sont locaux, la coïncidence après ces translations est indépendante de m. Le contrôle au module 128 compte 7 orbites, soit 7K images pour tout m≥64.

Enfin, deux transformations quelconques de même noyau et de même image peuvent être ramenées par rotation à deux mots normalisés, dont l'un est éventuellement translaté de ±1. Le certificat compare tous ces couples au module 128 : égalité des coupures manquantes et des trous implique égalité des transformations. Ces trois tests sont invariants par le lemme. Chaque couple atteint porte donc une seule application.

Les contrôles directs pour 12≤K<128 vérifient les trois conclusions sans recours au lemme. □

## 6. Corollaire : nouvelle borne sur les groupes locaux (D à partir du théorème DA)

Les groupes locaux de rang K−3 sont triviaux pour tout K pair≥12 : leurs éléments ont même noyau et même image (relations avec le neutre idempotent), et le théorème n'autorise qu'une seule transformation pour ce couple.

Les groupes de rang K−2 sont déjà triviaux par le chapitre 17. Le rang K−1 n'est pas atteint et le seul élément de rang K est l'identité. Tous les groupes locaux agissent fidèlement par rotations sur leur image. Par conséquent :

**max |G| ≤ K−4 pour K pair≥12.**

Cette borne améliore le théorème 17.3. Elle n'affirme pas que K−4 est atteint pour chaque K. Pour K=12 et K=18, les ordres 8 et 14 rapportés et vérifiés dans la PR #7 atteignent la nouvelle borne ; les autres modules doivent être examinés séparément.

## 7. Portée et limites

La PR #12 rapporte |M_14|=257 430 944 ; sa distribution par rang, complétée par 14 constantes et l'identité, somme bien à ce cardinal. Le présent contrôle ne réénumère pas l'intégralité de M_14. Il vérifie indépendamment son rang K−3 et les résultats universels ci-dessus.

L'augmentation des proportions observées jusqu'à K=14 réfute l'idée d'un plafond uniforme de 60 %. Elle ne démontre ni une limite égale à 1 ni l'équivalence asymptotique à OP_K. Les estimations jusqu'à K=22 sont conditionnelles à P ; même une preuve de P nécessiterait un contrôle asymptotique des images atteintes.

La conjecture P (rectangle noyau-image plein aux rangs ≤K−5), la classification de K−4 et celle des images aux rangs inférieurs restent ouvertes. Le certificat est spécifique aux rangs supérieurs : il ne prouve pas une stabilisation générale du monoïde.

Reproduction : `python3 verification/FEP_6.0_monoides/verify_even_rank3.py` (bibliothèque standard, assertions activées). Sortie : `results/FEP_6.0_monoides/verify_even_rank3.txt`. 59 modules pairs de 12 à 128, tous contrôlés. Les preuves et le certificat constituent le résultat DA ; le code seul ne suffit pas à justifier l'universalité.

Source : [PR #12](https://github.com/Memorithm/FEP/pull/12), [note de Claude](FEP_niveau1_monoides_pairs.md), chapitres 17 et 18. Ce texte est une source destinée au manuel scientifique unique. Le PDF cumulatif n'est pas modifié dans cette PR.
