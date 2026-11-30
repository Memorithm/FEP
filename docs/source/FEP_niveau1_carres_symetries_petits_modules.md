# FEP — Automorphismes, dérivations et carrés dans les petits modules

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Recherche des briques élémentaires indépendamment des interactions du noyau consolidé. Suite des PR #26, #27, #28. D = démonstration ; V = contrôle fini. Aucune loi fondamentale modifiée.

## 1. Cadre

Soit A_M la linéarisation libre du magma de phase sur un corps F, e_i⋆e_j=e_(f_M(i,j)), M=|K|. L'augmentation epsilon est multiplicative, W=ker epsilon. On distingue les automorphismes F-linéaires de A_M des permutations du magma de phase. Une dérivation D est F-linéaire et satisfait D(x⋆y)=D(x)⋆y+x⋆D(y).

Un élément de carré nul vérifie x⋆x=0 ; un idempotent vérifie x⋆x=x. Le zéro est compté dans les deux ensembles. On ne confond pas carré nul avec l'ensemble de toutes les notions possibles de nilpotence individuelle en algèbre non associative.

## 2. Module 4 : symétries linéaires complètes (D)

Reprendre la base t=e_0, w=e_1−e_0, u=e_2−e_0, v=e_3−e_1 de la PR #28. L'idéal d'augmentation W possède deux idéaux minimaux U_E=Fu et U_O=Fv. Leur somme U est de carré nul.

### 2.1 Automorphismes sur tout corps

Tout automorphisme conserve W, l'unique idéal maximal propre (PR #28), et conserve epsilon, car il induit un automorphisme F-linéaire de F sur le quotient A_4/W ; le seul tel automorphisme est l'identité. Il permute les deux idéaux minimaux U_E,U_O. La réflexion i↦1−i modulo 4 échange les deux, est involutive et transporte la loi. Après composition éventuelle par cette réflexion, il suffit donc de classifier les automorphismes qui conservent séparément ces deux idéaux.

Écrire les images t'=t+bw+cu+dv, w'=Aw+Bu+Cv, u'=lambda u, v'=mu v avec lambda,mu non nuls. La relation t'⋆u'=0 impose b=0 ; w'⋆u'=u' impose A=1. La relation t'⋆w'=w' donne B=−c et d=0. Il reste exactement les formes

t'=t+cu,
w'=w−cu+Cv,
u'=lambda u,
v'=mu v,

où c,C sont arbitraires et lambda,mu sont non nuls. Réciproquement, la substitution dans les 16 relations de multiplication de la table adaptée de la PR #28 vérifie toutes les relations ; le déterminant est lambda mu non nul.

Les deux droites affines e_0+Fu et e_1+Fv sont transformées indépendamment par les applications de paramètres s↦c+lambda s et s↦C+mu s. La réflexion ci-dessus échange ces droites en conservant le paramètre s. Ainsi

Aut_F(A_4) ≅ (Aff_1(F) × Aff_1(F)) ⋊ C_2,

où Aff_1(F) désigne le groupe des applications s↦a s+b, a non nul, et C_2 échange les deux facteurs. Sur F_q :

|Aut_Fq(A_4)|=2 q²(q−1)².

Sur F_2, il y a exactement 8 automorphismes linéaires, tous issus des automorphismes du carré de phases : une droite affine n'a que deux points, qui sont ses deux vecteurs de base de phase. Sur F_q avec q>2, il existe des automorphismes linéaires qui ne permutent pas ces vecteurs. Cela ne contredit pas la classification des automorphismes du magma de phase.

### 2.2 Dérivations sur tout corps

Pour tout idempotent e_i, epsilon(D(e_i))=2epsilon(D(e_i)), donc epsilon D=0 dans toute caractéristique. Ainsi D(A_4)⊆W et D(U)⊆U puisque U=W⋆W. Écrire D(t)=bw+cu+dv, D(w)=Aw+Bu+Cv, D(u)=alpha u+beta v, D(v)=gamma u+delta v. En appliquant la règle de Leibniz à t⋆u=0, on obtient b=beta=0. La relation v⋆t=0 donne gamma=0. La relation t⋆w=w donne B=−c et d=0. La relation w⋆u=u donne A=0. Toutes les autres relations sont alors satisfaites, par substitution dans la table.

Les dérivations sont donc exactement

D(t)=cu, D(w)=−cu+Cv, D(u)=alpha u, D(v)=delta v,

avec quatre paramètres indépendants. D'où dim_F Der(A_4)=4, sur tout corps. Sur F_q, il y a q^4 dérivations.

Le crochet des dérivations est leur commutateur de composition. Sur la base e_0,u,e_1,v, chaque facteur de dimension 2 agit par D(e_0)=cu, D(u)=alpha u (ou D(e_1)=Cv,D(v)=delta v). Les deux facteurs commutent entre eux. Dans le premier facteur, la dérivation de dilatation H (H(u)=u,H(e_0)=0) et la dérivation de translation P (P(e_0)=u,P(u)=0) vérifient [H,P]=P ; idem dans le second. Der(A_4) est donc somme directe de deux algèbres de Lie affines de dimension 2. Cette identification concerne les dérivations linéaires, pas le commutateur interne de A_4 de la PR #27.

### 2.3 Tous les carrés au module 4

La table adaptée fournit, sur tout corps, x⋆x=epsilon(x)x. En effet, les carrés de w,u,v sont nuls, leurs produits croisés s'annulent par paires, et t⋆z+z⋆t=z pour z=w,u,v.

Les éléments de carré nul sont exactement W. Les idempotents sont zéro et l'hyperplan affine epsilon(x)=1. Sur F_q, leurs nombres respectifs sont q³ et q³+1. Tout élément non nul d'augmentation non nulle est un multiple scalaire d'un idempotent. Aucun changement de caractéristique ne modifie ces descriptions.

## 3. Caractéristique 2 : réduction des carrés à des graphes (D)

Pour M=5 ou 6 et F de caractéristique 2, écrire x=sum_i x_i e_i. Dans le développement de x⋆x, les paires de phases à distance 2 donnent le même milieu dans les deux ordres, donc leurs contributions s'annulent. Les phases voisines se sélectionnent mutuellement dans les deux ordres ; au module 6, les paires antipodales se conservent chacune dans leur ordre. Ainsi

(x⋆x)_i=x_i (x_i+sum_{j voisin de i dans G_M} x_j),

où G_5 est le cycle à cinq sommets et G_6 le graphe biparti complet entre les trois phases paires et les trois impaires (voisins circulaires et antipodes). Ce résultat n'est pas revendiqué pour M≥7, où les paires à d'autres distances apportent des termes différents.

Pour un support S={i:x_i≠0}, carré nul équivaut aux équations x_i+sum_{j∈S, j voisin de i} x_j=0 pour i∈S ; idempotence équivaut aux mêmes équations avec second membre 1. Sur un support fixé, ce sont donc des systèmes linéaires sur le corps, avec la condition supplémentaire que toutes les coordonnées du support soient non nulles. En particulier, les comptages suivants valent sur tous les corps finis de caractéristique 2, et pas seulement sur F_2.

## 4. Module 5 (D)

Pour un support propre non vide du cycle C_5, ses composantes connexes sont des chemins. Sur un chemin de longueur en sommets l, les équations s'écrivent x_(j−1)+x_j+x_(j+1)=b, avec x_0=x_(l+1)=0, b=0 ou 1. Si l≥2, la première équation donne x_2=b+x_1 ; si l≥3 la seconde impose x_3=0. Donc aucune composante de longueur au moins trois n'est compatible avec un support sans coordonnées nulles. Sur le cycle entier la récurrence x_(j+1)=b+x_j+x_(j−1) donne une période divisant 3. Puisque gcd(3,5)=1, toutes les coordonnées sont égales, et l'équation impose x_i=b.

Carré nul (b=0) : une composante isolée est impossible (x_1=0). Chaque composante doit être une arête, de deux coordonnées égales et non nulles. C_5 ne peut contenir deux arêtes induites disjointes sans adjacence entre elles ; le support complet est impossible. Il reste zéro et les multiples non nuls des cinq contrastes adjacents e_i+e_(i+1). Donc pour q=2^s :

N_0(5,q)=1+5(q−1).

Idempotence (b=1) : chaque singleton vaut 1, chaque arête porte deux valeurs non nulles de somme 1 (q−2 choix ordonnés). Le support peut être vide, un singleton (5 possibilités), deux singletons non adjacents (5), une arête (5), une arête et un singleton non adjacent (5), ou le cycle entier (1). Il n'y a pas d'autres supports. Le cycle entier porte uniquement le vecteur constant 1.

N_idem(5,q)=1+5+5+5(q−2)+5(q−2)+1=10q−8.

## 5. Module 6 (D)

Dans G_6, chaque phase paire est voisine des trois impaires, et réciproquement. Si S contient e phases paires et o impaires, les coordonnées actives d'une même classe de parité sont toutes égales : notons a la valeur des paires et b celle des impaires quand elles sont présentes.

Carré nul : si une seule classe est présente, ses coordonnées doivent être nulles, contradiction. Si les deux classes sont présentes, les équations imposent a=(o mod 2)b et b=(e mod 2)a, donc e et o sont impairs et a=b non nul. Il existe quatre sous-ensembles impairs de chacune des classes à trois éléments. Ainsi

N_0(6,q)=1+16(q−1).

Idempotence : le support vide ou contenu dans une seule classe donne 2·2³−1=15 vecteurs, toutes les coordonnées actives valant 1. Si les deux classes sont présentes, les équations sont a=1+(o mod 2)b et b=1+(e mod 2)a.
- e,o pairs : a=b=1 ; trois choix de support de taille 2 pour chaque classe, donc 9.
- une cardinalité paire et l'autre impaire : une valeur est nulle, impossible.
- e,o impairs : a+b=1, avec a,b non nuls, soit q−2 possibilités pour chacun des 16 supports.

N_idem(6,q)=15+9+16(q−2)=16q−8.

## 6. Synthèse et portée

| Module | Carrés nuls, F_q, q=2^s | Idempotents, zéro inclus |
|---|---:|---:|
| 4 | q³ | q³+1 |
| 5 | 5q−4 | 10q−8 |
| 6 | 16q−15 | 16q−8 |

Au module 4, la formule vaut aussi en caractéristique impaire. Pour les deux autres modules, les formules ne concernent que la caractéristique 2. L'étude des autres caractéristiques, des éléments nilpotents de carré non nul et des automorphismes et dérivations des modules M≥5 reste ouverte. Ne pas tirer une conclusion sur les modules premiers en général à partir du cas M=5. La dépendance en q des dénombrements établis ici est exacte, pas une interpolation.

Le lien entre graphes et équations de carré est spécifique aux tables étudiées. L'objectif suivant est de comprendre les termes non locaux qui apparaissent aux modules supérieurs, puis les invariants de ces systèmes sur les extensions F_(2^s).

## 7. Contrôles indépendants (V)

Le vérificateur utilise la loi modulaire originale et la multiplication dans les corps de caractéristique 2 représentés par F_2[X]/(p(X)), pour p=X+1, X²+X+1, X³+X+1, X⁴+X+1. Ces polynômes sont irréductibles : en degrés 2 et 3 ils n'ont pas de racine binaire ; en degré 4, absence de racine binaire et reste non nul modulo l'unique quadratique irréductible X²+X+1. Il énumère tous les vecteurs aux modules 4,5,6 sur F_2,F_4,F_8, et au module 4 sur F_16. Il compare le carré bilinéaire aux formules, puis compte indépendamment les zéros et les idempotents.

370 032 carrés contrôlés. Pour les symétries, 80 automorphismes et 97 dérivations de la paramétrisation sur F_2,F_3 vérifiés directement ; 8192 applications candidates sur F_2, exhaustives après application de la contrainte nécessaire sur l'augmentation, examinées pour vérifier la réciproque. Sur F_3 les paramètres annoncés sont tous testés, sans énumération exhaustive des autres applications. Toutes les assertions du contrôle final ont réussi. Un premier essai incluant l'énumération F_16 aux modules 5 et 6 a dépassé le temps d'exécution ; il n'est pas compté dans ces résultats. Les preuves analytiques ne dépendent pas de cette limitation.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_small_module_squares_symmetries.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_small_module_squares_symmetries.txt`.

Source primaire : [table adaptée et idéaux](FEP_niveau1_ideaux_linearisation.md), [congruences et caractéristique 2](FEP_niveau1_congruences_caracteristique_2.md), [programme de représentations finies](FEP_niveau1_programme_representations_finies.md). Les groupes affines et le calcul sur corps finis sont classiques ; l'antériorité bibliographique des classifications spécifiques à FEP reste à établir. PDF cumulatif inchangé.
