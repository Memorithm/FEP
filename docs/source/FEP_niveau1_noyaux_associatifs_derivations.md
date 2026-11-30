# FEP — Rigidité infinitésimale, noyaux associatifs et unités unilatérales

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Recherche des briques élémentaires. Suite des PR #27, #28 et #30. D = démonstration ; V = contrôle fini. Le produit étudié est la linéarisation libre du magma de phase, non le noyau consolidé. Aucune loi fondamentale modifiée.

## 1. Cadre

Soit F un corps quelconque, M=|K|≥5, A_M l'espace libre sur C_M=Z/MZ, de produit e_a⋆e_b=e_(f_M(a,b)). Sur la droite entière A_0 désigne les vecteurs à support fini. epsilon(e_a)=1 ; W=ker epsilon. L_a(x)=e_a⋆x et R_a(x)=x⋆e_a. On note m=floor(M/2).

Les entiers dans les équations sur F sont interprétés comme multiples de 1_F. Ainsi « m=0 dans F » signifie que la caractéristique divise m, et est impossible en caractéristique zéro pour m>0.

## 2. Rigidité infinitésimale universelle (D)

**Théorème.** Der_F(A_M)=0 pour tout M≥5 et tout corps F. Der_F(A_0)=0 également.

### 2.1 Équation locale au voisinage d'un idempotent

Une dérivation D vérifie D(e_a)=D(e_a)⋆e_a+e_a⋆D(e_a), puisque e_a est idempotent. En appliquant epsilon, on trouve epsilon(D(e_a))=0 dans toute caractéristique.

Écrivons z=D(e_a). Les termes L_a z sont supportés sur {a−1,a,a+1}. Pour tout point b de distance au moins 2 de a, non antipodal, le coefficient de e_b dans R_a z provient uniquement, s'il existe, du point situé un cran plus loin sur le même demi-arc. Au bout de chaque demi-arc ouvert, il n'y a pas de tel prédécesseur : l'antipode éventuel est fixe. Par récurrence descendante sur la distance, les coefficients de z en ces points sont nuls. Sur Z on part du bord du support fini.

On obtient donc les formes nécessaires

D(e_a)=p_a(e_(a−1)−e_a)+q_a(e_(a+1)−e_a)

pour M impair ou la droite, et pour M=2m pair il faut ajouter r_a(e_(a+m)−e_a).

Il s'agit de la restriction de l'équation linéaire de tangence à l'ensemble des idempotents, sans division par 2.

### 2.2 Les relations adjacentes annulent les paramètres

Appliquons Leibniz à e_a⋆e_(a+1)=e_(a+1). Dans le cas pair, le coefficient de e_(a+m+1) à gauche vaut r_(a+1). Le premier terme du membre droit, R_(a+1)D(e_a), est supporté sur {a,a+1,a+m−1} ; le second, L_a D(e_(a+1)), sur {a−1,a,a+1}. Pour m≥3, aucun de ces points n'est a+m+1 modulo M. Ainsi r_(a+1)=0 pour tout a.

Dans les trois domaines (impair, pair après annulation de r, droite), la relation devient

p_(a+1)(e_a−e_(a+1))+q_(a+1)(e_(a+2)−e_(a+1))
= (p_a+p_(a+1))(e_a−e_(a+1)).

En comparant les deux contrastes indépendants, on obtient q_(a+1)=0 et p_a=0. Toutes les valeurs de D sur la base sont nulles. □

Ce résultat contraste avec dim Der(A_4)=4 sur tout corps (PR #30). Il ne signifie pas que les automorphismes sont triviaux : les rotations et réflexions restent des automorphismes, et la classification des automorphismes linéaires pour M≥5 n'est pas résolue ici.

## 3. Noyaux associatifs : définitions

L'associateur est A(x,y,z)=(x⋆y)⋆z−x⋆(y⋆z). Les noyaux associatifs gauche, médian et droit sont respectivement

N_g={x:A(x,y,z)=0 pour tous y,z},
N_m={x:A(y,x,z)=0 pour tous y,z},
N_d={x:A(y,z,x)=0 pour tous y,z}.

Ils sont des sous-espaces. Ils ne sont pas a priori des idéaux bilatères ; ne pas les confondre avec le noyau commun des multiplications gauches de la PR #28 ni les noyaux de transformations de phase.

## 4. Le noyau gauche est nul (D)

Si x∈N_g, poser y=z=e_b. Alors R_b² x=R_b x. Le vecteur R_b x est fixe sous R_b. Les itérations du générateur T_b convergent point par point vers b, ou vers l'antipode fixe en module pair. Sur un ensemble fini, une puissance suffisamment grande envoie tout vecteur sur le sous-espace engendré par les points fixes ; sur Z, une telle puissance existe pour chaque support fini. Un vecteur fixe est donc supporté sur ces seuls points.

Choisir b=i+2 pour une phase i quelconque. Puisque M≥5 (ou sur Z), le point b−1 n'est pas fixe, et son unique antécédent sous T_b est i=b−2. Le coefficient de e_(b−1) dans R_b x est donc x_i et doit être nul. Ceci vaut pour tout i. Ainsi N_g=0.

## 5. Noyau droit : caractérisation exacte (D)

Si x∈N_d, pour deux phases voisines a,b, f_M(a,b)=b ; par conséquent L_b x=L_a L_b x. Le membre droit est supporté sur {a−1,a,a+1}. Choisir a=b−1 : le coefficient de e_(b+1) dans L_b x est donc nul. Choisir a=b+1 : le coefficient de e_(b−1) est également nul. Il reste L_b x=epsilon(x)e_b, pour tout b.

Réciproquement, si L_b x=epsilon(x)e_b pour tout b, alors y⋆x=epsilon(x)y pour tout y, et A(y,z,x)=0. D'où la caractérisation :

N_d={x : R_x=epsilon(x) Id}.

Autrement dit, le noyau droit consiste exactement en les éléments dont la multiplication à droite est scalaire. Cette caractérisation vaut aussi sur la droite entière.

### 5.1 Résolution des équations circulaires

Le coefficient de e_(a+1) dans L_a x est la somme sur l'arc ouvert positif de longueur l, où l=m pour M=2m+1 impair, l=m−1 pour M=2m pair. Les sommes doivent être nulles pour tout a. Les différences de deux sommes consécutives imposent x_(i+l)=x_i. La contrainte négative est alors satisfaite elle aussi, puisque toute fenêtre de l coefficients a somme nulle. Le coefficient restant au centre vaut epsilon(x).

- M=2m+1 : gcd(l,M)=1 ; tous les coefficients sont égaux à c et mc=0. Ainsi N_d=F·sum_i e_i si m=0 dans F, et 0 sinon.
- M=2m avec m pair : gcd(m−1,2m)=1 ; même conclusion, avec (m−1)c=0.
- M=2m avec m impair : gcd(m−1,2m)=2 ; les coefficients alternent entre u et v. La condition exacte est ((m−1)/2)(u+v)=0. Le noyau droit est de dimension 2 si (m−1)/2=0 dans F, et de dimension 1 sinon, engendré dans ce dernier cas par h=sum_i (−1)^i e_i.

Ces équations sont sur F ; (m−1)/2 est d'abord un entier, pas une division dans le corps.

Sur Z, la somme de droite est la somme finie des x_i pour i>a ; les différences de ces sommes imposent x_i=0. Donc N_d(A_0)=0.

## 6. Noyau médian et centre (D)

Si x∈N_m, l'identité R_(a+2)L_a x=L_a R_(a+2)x force le coefficient de e_(a+2) à gauche à être nul (le membre droit est supporté sur {a−1,a,a+1}). Ce coefficient est exactement celui de e_(a+1) dans L_a x : parmi {a−1,a,a+1}, seul a+1 est envoyé sur a+2 par T_(a+2), pour M≥5 ou sur Z. Symétriquement le coefficient de e_(a−1) dans L_a x est nul. Donc L_a x=epsilon(x)e_a pour tout a.

L'associativité médiane implique alors, pour tout b, L_a(R_b x−epsilon(x)e_b)=0 pour tout a. Par la PR #28, le noyau commun des L_a est nul sauf en module fini M≡2 mod 4, où il vaut Fh. Dans ce dernier cas R_b x−epsilon(x)e_b est nul aux deux trous de l'image de T_b (b+m±1), car aucun n'est b. Or h ne possède aucune coordonnée nulle. Donc dans tous les cas R_b x=epsilon(x)e_b. En choisissant b=i+2 comme dans la preuve du noyau gauche, on déduit x_i=0. Ainsi N_m=0.

Le noyau associatif total, intersection des trois noyaux, est nul. Le centre au sens non associatif usuel (éléments commutant avec tous les autres et appartenant aux trois noyaux) est donc nul également. Aucun élément neutre bilatère ne peut exister, puisqu'il serait dans N_g. Cela n'exclut pas les unités à droite.

## 7. Unités à droite et arithmétique (D)

Un élément r est neutre à droite (y⋆r=y pour tout y) si et seulement si r∈N_d et epsilon(r)=1.

Pour M=2m+1 impair, il existe une unité à droite exactement lorsque m=0 dans F. Elle est alors unique et vaut sum_i e_i : epsilon de ce vecteur vaut 2m+1=1 dans F.

Pour M=2m avec m pair, il existe une unité à droite exactement lorsque m−1=0 dans F. La caractéristique est alors impaire puisque m−1 est impair. epsilon(sum_i e_i)=2, donc l'unique unité à droite vaut (1/2)sum_i e_i.

Pour M=2m avec m impair, si (m−1)/2≠0 dans F, le noyau droit est Fh, d'augmentation nulle ; aucune unité à droite. Si (m−1)/2=0 dans F, alors m=1 dans F, et epsilon(x)=m(u+v)=u+v. Les unités à droite sont exactement les vecteurs alternant u,v avec u+v=1. Elles forment une droite affine (q unités à droite sur F_q).

En caractéristique zéro, il n'y a aucune unité à droite pour M≥5, ni sur Z. En caractéristique 2, la classification se résume à :

| Module M≥5 | dim N_d | Unités à droite |
|---|---:|---|
| M≡1 mod 4 | 1 | unique, vecteur constant 1 |
| M≡3 mod 4 | 0 | aucune |
| M≡0 mod 4 | 0 | aucune |
| M≡2 mod 8 | 2 | famille affine u+v=1 |
| M≡6 mod 8 | 1 | aucune |

Pour toute caractéristique première p impaire, l'existence est équivalente à p divisant m si M est impair, et à p divisant m−1 si M est pair. En module pair, l'unité est unique pour M divisible par 4 et forme une famille affine pour M≡2 mod 4. Les cas de caractéristique zéro et de la droite restent exclus.

Exemples : A_5 sur F_2 possède une unité à droite unique (le vecteur de toutes les phases) ; A_7 sur F_3 aussi ; A_8 sur F_3 possède l'unité à droite 2 sum_i e_i ; A_10 sur F_2 possède deux unités à droite, sommes des phases paires et des phases impaires. Ces unités ne sont jamais des unités bilatères.

Il apparaît ainsi une relation entre l'existence d'unités unilatérales, les congruences du module effectif et la caractéristique des coefficients. Elle vaut aussi pour les modules composés. Elle ne constitue pas un invariant spécifique des nombres super-premiers. Les congruences sur M ne sont pas des invariants conservés par chaque transition d'état.

## 8. Vérifications indépendantes (V)

Le vérificateur construit les matrices de contraintes directement à partir de la table originale f_M. Il calcule les trois noyaux associatifs à partir de tous les couples de vecteurs de base, et les rangs par élimination exacte sur les corps premiers F_2,F_3,F_5,F_7,F_11 pour M=5..64 : 900 rangs. Il teste directement 4841 actions scalaires pour les générateurs prédits du noyau droit.

Pour les dérivations, le vérificateur construit les équations de Leibniz en M² inconnues et utilise les paires égales et voisines (dans les deux orientations) : 80 systèmes de rang plein, M=5..20 sur les cinq corps ; 42600 lignes de contraintes. Il compare en outre le rang du système complet pour M=5..10 (14625 lignes). Toutes les assertions ont réussi. Ces contrôles ne sont pas une preuve par extrapolation ; les résultats universels reposent sur les arguments des sections précédentes.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_nuclei_derivations.js`.
Résultats : `results/FEP_6.0_niveau1_voies/verify_nuclei_derivations.txt`.

Sources primaires : [Idéaux bilatères](FEP_niveau1_ideaux_linearisation.md), [Automorphismes et dérivations du module 4](FEP_niveau1_carres_symetries_petits_modules.md), [Modules signés et limite entière](FEP_niveau1_modules_signes_et_limite.md). Le vocabulaire de dérivation, noyau associatif et unité unilatérale est classique ; l'antériorité des résultats spécifiques à FEP reste à établir. La classification des automorphismes linéaires de M≥5, des idempotents à ces modules en caractéristique générale et des noyaux associatifs du module 4 demeure ouverte dans cette note. Aucune CI exécutée. Le PDF cumulatif demeure inchangé.
