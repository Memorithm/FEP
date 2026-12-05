# FEP-DYAD 11 — Minoration affinée et dimensions exactes d'une infinité de produits rigides

Note non normative prolongeant DYAD-08 à DYAD-10. On conserve les dimensions affines à fonctions booléennes libres, constante additive gratuite, sur des spectres dyadiques finis. On améliore l'argument de réduction d'états de DYAD-10 sans hypothèse d'additivité des dimensions. Les bases de construction peuvent aussi être réduites par le lemme des déterminants augmentés de DYAD-09.

## 1. Théorème principal (D)

Pour la famille V_t de DYAD-10, de dimension réelle r=7t et de cardinal 43^t, on a désormais

    ceil(log2(t+3))-1 <= r_D(V_t)-7t <= floor(log2(t))+1.

En particulier, pour tout entier j>=2 et t=2^j-2 ou t=2^j-1,

    r_D(V_t)=7t+j.

Le cas t=1 reste exact (dimension 8). Cela donne des dimensions minimales exactes pour une infinité de produits. Pour les autres t, l'écart entre les deux bornes reste au plus un. Le théorème porte sur les spectres construits, pas sur tous les spectres de dimension réelle 7t.

## 2. Invariant d'obstruction sur chaque fibre (D)

Reprendre X=P^t, avec P={a dans {0,1}^7: |a|=0 mod3}. DYAD-08 démontre que P contient zéro, engendre R^7, et que ses formes linéaires booléennes sont zéro et les projections coordonnées. Une forme affine booléenne est donc constante, une projection ou son complément. Une forme affine ayant exactement deux valeurs se ramène, par translation et division par leur différence non nulle, à une telle forme booléenne.

Le spectre est F_t(X) où F_t(a)=sum_i B^i*a_i/3, B=1 mod3. Le verrouillage de DYAD-10 assure, pour toute représentation dyadique minimale à r+k colonnes C, que Im(A) est inclus dans Im(C), A étant la matrice des profils de X. En complétant les colonnes d'A par h<=k colonnes booléennes, on obtient un état g(a) dans {0,1}^h et des décompositions

    C_j(a)=ell_j(a)+u_j dot g(a),

avec ell_j additive linéaire sur les blocs. Les poids w_j de C sont dyadiques. Dans tout ce qui suit, le domaine résiduel est un produit complet obtenu en fixant certains blocs de X. Les ell_j peuvent alors comporter une constante.

**Invariant.** Sur toute fibre d'un bloc libre (tous les autres blocs fixés), les composantes de g ne peuvent pas être simultanément affines en les sept coordonnées du bloc.

Sinon toutes les restrictions C_j seraient affines booléennes sur P. Leurs coefficients linéaires seraient entiers (0 ou projections signées). La somme pondérée par les w_j aurait des coefficients dyadiques. Or sur cette fibre F_t possède les sept coefficients B^i/3, qui ne sont pas dyadiques. L'égalité des fonctions impose l'égalité des coefficients puisque P contient zéro et engendre R^7. Contradiction. □

En particulier, sur aucune fibre de bloc libre l'état g ne peut être constant. Si g ne prend que deux états sur un domaine résiduel, on peut écrire g=g_0+(g_1-g_0)*z avec z booléen ; la fonction z doit être non affine sur chaque fibre d'un bloc libre. On ne suppose pas que h vaut un dans ce dernier cas.

## 3. Théorème des deux états (D)

Sur un domaine résiduel, si g prend au plus deux états, il reste au plus un bloc libre. Un seul état exclut immédiatement tout bloc libre par l'invariant. Supposons donc deux états et m>=2 blocs libres.

Ecrire les colonnes sous la forme C_j=ell_j+c_j*z, en absorbant la contribution de g_0 dans la constante de ell_j, avec z dans {0,1}. Si c_j=0, C_j est affine booléenne sur chaque bloc, donc tous ses coefficients linéaires sont entiers. Si ell_j est constante, ses coefficients sont nuls. Il reste les colonnes mixtes, c_j non nul et ell_j non constante.

Pour chaque valeur E de ell_j, les états autorisés par C_j booléen sont ceux tels que E+c_j*z appartient à {0,1}. Pour z=0 les valeurs possibles sont {0,1}, et pour z=1 elles sont {-c_j,1-c_j}. Ces deux ensembles ont au plus une valeur commune si c_j!=0. Comme ell_j a au moins deux valeurs réalisées, il en existe une n'autorisant qu'un seul état. Si ell_j ne dépendait pas d'un bloc libre, on pourrait fixer les autres blocs à un profil réalisant cette valeur, ce qui rendrait z constant sur la fibre du bloc omis. L'invariant l'exclut. Toute colonne mixte dépend donc non trivialement de chacun des m blocs libres.

### 3.1. Coefficient c_j différent de +1 et -1

Les deux ensembles de valeurs autorisées sont disjoints. La valeur de ell_j détermine alors z de manière unique. Si la forme locale de ell_j sur l'un des blocs prenait seulement deux valeurs, sur chaque fibre de ce bloc z serait une fonction de ces deux valeurs, donc affine (toute fonction définie sur deux réels distincts est affine sur ces deux points). La forme locale non constante a donc au moins trois valeurs sur P. Par l'indépendance des blocs et la borne |E+F|>=|E|+|F|-1, ell_j a au moins 2m+1>=5 valeurs. Mais deux états autorisent au plus quatre valeurs. Contradiction.

### 3.2. Coefficient c_j égal à +1 ou -1

Les valeurs possibles de ell_j sont trois entiers consécutifs (respectivement -1,0,1 ou 0,1,2). Puisque tous les blocs sont actifs, la borne de somme d'ensembles impose m=2 et chaque forme locale possède exactement deux valeurs. Soient d_1,d_2>0 leurs amplitudes. L'ensemble des sommes, à translation près, est {0,d_1,d_2,d_1+d_2}. Il a exactement trois valeurs, donc d_1=d_2, et comme les trois valeurs de ell_j sont consécutives, d_1=d_2=1. Les deux formes locales sont alors, à constante près, booléennes. La rigidité de P donne des coefficients entiers.

Ainsi, sous l'hypothèse m>=2, toutes les colonnes ont une partie additive ell_j à coefficients entiers. Soustraire sum_j w_j*ell_j de F_t : le résidu est une forme additive dont chaque coefficient linéaire est B^i/3 moins un dyadique. Chaque forme locale est non constante. Il possède au moins m+1>=3 valeurs par indépendance des blocs, tandis que sum_j w_j*c_j*z a au plus deux valeurs. Contradiction. □

Cette preuve autorise des coefficients c_j réels arbitraires et des états correctifs de dimension quelconque prenant seulement deux valeurs sur le domaine résiduel.

## 4. Réduction affinée à haute densité d'états (D)

Soit s>=3 le nombre d'états g réalisés. Comme dans DYAD-10, une colonne réductrice est une colonne C_j dont ell_j n'est pas constante et dont u_j dot g prend plusieurs valeurs. Noter v=|Im(ell_j)|, 2<=v<=2s. Un état donné autorise au plus deux valeurs E de ell_j, celles vérifiant E+u_j dot g dans {0,1}. Chaque valeur réalisée a au moins un état compatible.

Le procédé de DYAD-10 choisit une valeur E et fixe les blocs dont ell_j dépend, avec un coût d'au plus v-1 blocs ; il reste au plus floor(2s/v) états si v>=3, ou s-1 si v=2. On améliore le coût lorsque v est proche de 2s.

**Cas v=2s.** Par double comptage, chaque valeur E a exactement un état compatible. Sur un bloc inactif pour ell_j, fixer tous les autres blocs rendrait g constant ; c'est impossible. Sur un bloc dont la forme locale prend deux valeurs, fixer les autres blocs rendrait g fonction de ces deux valeurs, et toutes ses composantes seraient affines sur cette fibre. C'est également impossible. Par conséquent chaque bloc libre contribue au moins trois valeurs, et s'il reste m blocs, v>=2m+1. On a donc m<=s-1. Fixer les blocs coûte au plus s-1 et laisse un seul état.

**Cas v=2s-1.** Il existe au plus une valeur E ambiguë (compatible avec plusieurs états) : le nombre total de paires compatibles est au plus 2s. Toutes les autres valeurs déterminent g de façon unique. Il existe une valeur unique, puisque s>=3. Il ne peut donc y avoir de bloc inactif, par l'invariant. Si m>=3 et une forme locale de ell_j prenait deux valeurs distinctes E_1,E_2, les autres blocs produiraient au moins trois décalages distincts de cette paire, par la borne de somme d'ensembles. Une unique valeur ambiguë peut appartenir à au plus deux de ces paires : chaque égalité E_i+shift=ambiguïté fixe un seul décalage. On peut donc choisir un contexte tel que les deux valeurs soient non ambiguës. Sur la fibre correspondante, toutes les composantes de g sont affines en la forme locale à deux valeurs, contradiction. Ainsi, si m>=3, chaque forme locale a au moins trois valeurs, d'où m<=(v-1)/2=s-1. Si m<=2, la même borne m<=s-1 est immédiate. Fixer les blocs coûte de nouveau au plus s-1 et laisse un seul état en choisissant une valeur non ambiguë. □

Ces deux arguments utilisent la compatibilité avec les états effectivement réalisés, et pas seulement avec toutes les valeurs théoriques d'un vecteur binaire.

## 5. Nouveau budget global (D)

On arrête la réduction dès que s<=2 ou qu'aucune colonne n'est réductrice. Sur un domaine terminal avec s>=3, chaque colonne additive non constante a une contribution corrective constante ; ses coefficients linéaires sont entiers par rigidité. Les autres colonnes dépendent seulement de g. Soustraire les premières colonnes pondérées de F_t, comme dans DYAD-10. Le résidu est une somme additive dont chaque forme locale a sept coefficients non dyadiques, donc tous non nuls. Une telle forme ne peut pas avoir seulement deux valeurs sur P : une forme affine à deux valeurs est un multiple non nul d'une projection (à constante près). Elle possède donc au moins trois valeurs. S'il reste m blocs libres, le résidu possède au moins 2m+1 valeurs ; comme il dépend uniquement de g, m<=floor((s-1)/2).

Noter T(s) un majorant du nombre de blocs libres pour un domaine résiduel à s états. On démontre par induction :

    T(1)=0, T(2)<=1,
    T(s)<=2s-3 pour s>=3.

Les deux premiers cas sont le théorème des deux états. Le domaine terminal sans colonne réductrice satisfait la borne précédente. Sinon, une réduction fixe c blocs et laisse 1<=s'<s états. Pour v=2, c<=1 et s'<=s-1. Pour 3<=v<=2s-2, c<=v-1, s'<=floor(2s/v), d'où c<=2(s-s') par l'inégalité de DYAD-10 ; si s'=1, c<=2s-3. Pour v=2s-1 ou 2s, la section 4 donne c<=s-1 et s'=1. Ainsi, si s'=1, le budget c+T(1)<=2s-3. Si s'>=2, le majorant inductif T(s')<=2s'-3 (valable aussi pour s'=2) donne c+T(s')<=2s-3. Cela achève l'induction. □

Au départ, t blocs sont libres et s_0<=2^k. Puisque t>=1, s_0>=2. Le résultat donne

    t<=2s_0-3<=2^(k+1)-3,
    k>=ceil(log2(t+3))-1.

La majoration de DYAD-10 vaut floor(log2(t))+1. Lorsque t=2^j-2 ou 2^j-1, j>=2, les deux expressions valent j. Pour t=1 elles valent 1. Pour les autres entiers t, les bornes diffèrent d'une unité. Le calcul détermine donc exactement les dimensions de V_2, V_3, V_6, V_7, V_14, V_15, etc., sans énumération des représentations alternatives.

## 6. Réduction des bases de verrouillage (D)

DYAD-10 utilise B=(R+1)!+1 avec R=7t-1+ceil(log2(2t+1)). On peut reprendre l'amélioration de DYAD-09 pour ce R : chaque coefficient d'une relation de verrouillage appliquée à une colonne binaire d'A est un déterminant augmenté binaire de taille au plus R+1. Noter H_n=(n+1)^((n+1)/2)/2^n et U=max_{1<=n<=R+1}(floor(H_n)+1). Choisir B comme le plus petit entier >=U congru à 1 modulo trois. Le coefficient de relation a valeur absolue strictement inférieure à B ; la preuve du verrouillage reste valable. Toutes les bornes du présent lot s'appliquent donc également à ces spectres à base réduite. On ne prétend pas minimiser la base. Pour t=1, la base 79 de DYAD-09, qui ne verrouille que les alternatives à au plus sept termes, est déjà suffisante pour l'écart exact ; le choix uniformisé du présent lot est plus conservateur (196).

| t | Dimension réelle | Ecart prouvé | Chiffres de l'ancienne base | Chiffres de la nouvelle base |
|---:|---:|---:|---:|---:|
| 2 | 14 | 2 | 15 | 7 |
| 3 | 21 | 2 | 24 | 11 |
| 6 | 42 | 3 | 58 | 26 |
| 7 | 49 | 3 | 70 | 31 |
| 14 | 98 | 4 | 164 | 74 |
| 15 | 105 | 4 | 179 | 81 |
| 30 | 210 | 5 | 413 | 189 |
| 31 | 217 | 5 | 429 | 197 |

Pour t=2, B=1513363 et |V_2|=1849 ; pour t=3, B=17763568396 et |V_3|=79507. Les amplitudes demeurent très grandes. On ne revendique pas de petits contre-exemples au sens pratique.

## 7. Certificat et qualification (V)

Rejeu : node verification/boolean/verify_dyadic_sharp_state_bound.js.
Certificat : results/boolean/dyadic_sharp_state_bound.json.

Le vérificateur contrôle à nouveau la rigidité de la tranche locale par les 128 vecteurs booléens de valeurs sur la base de sept triples. Il calcule ensuite un budget abstrait par programmation dynamique pour s=1..1024, avec coûts v-1, ou s-1 dans les deux cas de haute densité, et états résiduels bornés par floor(2s/v) (s-1 si v=2). Il vérifie que le budget calculé ne dépasse pas 2s-3 pour s>=2. Ce banc arithmétique ne remplace pas la preuve des invariants et des cas de réduction. Un test fini sur des paires et décalages entiers contrôle aussi la borne de deux décalages ambigus ; la preuve de cette borne vaut pour les réels.

Les spectres à base réduite sont testés pour t=1,2,3,4,5,6,7,8,14,15,16,30,31. Les témoins entiers sont rejoués exhaustivement pour t=1,2, puis sur 130 profils par famille (zéro, un profil maximal, 128 profils déterministes). Les grands spectres ne sont pas matérialisés. Leur cardinal, leur injectivité et leurs dimensions ou bornes proviennent des démonstrations. Tous les calculs des grandes valeurs, des bases et des bornes de Hadamard sont en BigInt.

Résultat PASS_EXACT : 128 formes candidates, 1905 évaluations de formes, 8 survivantes, 1048572 contrôles du budget de transition, 1022 contrôles terminaux, 2044 contrôles de cas de haute densité, 7500 contrôles de décalages ambigus, 1035 contrôles de bornes, 1064 contrôles de bases, 3322 témoins de profils, 1892 valeurs distinctes contrôlées exhaustivement, zéro assertion échouée.

## 8. Portée et intégration

La réduction de l'écart et les cas exacts sont des résultats analytiques D ; le banc est V. Les dimensions exactes pour les autres t restent ouvertes. Le choix du domaine produit complet, de l'invariant de non-affinité et du budget en états est méthodologique. Le modèle autorise toutes les fonctions booléennes libres, mais ne mesure ni leur nombre de portes ni la mémoire totale ou la latence. Aucune originalité bibliographique, aucun avantage d'inférence IA, aucun transfert externe n'est établi. Référentiel normatif FEP inchangé ; relecture indépendante requise. La branche est empilée sur le commit c77738ad0bb8296df89c0d5a4be06795d2b532e2 de #106, afin de préserver son contrôle obligatoire en cours lors de la création de cette note.
