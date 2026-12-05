# FEP-DYAD 13 — Produits de tranches à huit coordonnées : dimension exacte pour tout nombre de blocs

Note non normative prolongeant DYAD-08 à DYAD-11. La famille W_t construite ici est différente de la famille V_t de DYAD-10 (sept coordonnées par bloc). Le résultat ne résout pas les cas encore ouverts de V_t. La dimension affine autorise des fonctions booléennes libres, des poids signés, une constante gratuite.

## 1. Théorème (D)

Pour tout entier t>=1, il existe un spectre entier W_t de cardinal 85^t tel que

    r_R(W_t)=8t,
    r_D(W_t)=8t+ceil(log2(t+1)).

Le surcoût exact est donc floor(log2(t))+1 pour chaque t. La construction est analytique ; les grands spectres ne sont pas matérialisés.

## 2. Tranches locales et construction

Poser P_n={a dans {0,1}^n : |a|=0 mod3}. DYAD-08 établit, pour tout n>=7, que P_n contient zéro, engendre R^n, et que toute forme linéaire booléenne sur P_n est nulle ou une projection. Par soustraction de la valeur au point zéro et changement éventuel de signe, toute forme affine booléenne est constante, coordonnée ou complément de coordonnée. Une forme affine à exactement deux valeurs est donc une constante plus un multiple non nul d'une coordonnée.

Poser X=P_8^t, r=8t, b=ceil(log2(2t+1)), R=r-1+b, B=(R+1)!+1, N_i=B^i, i=0..r-1. Le spectre W_t est l'image de

    F(a)=sum_i N_i*a_i/3, a dans X.

Il est entier car B=1 modulo3 et le poids de chaque bloc est multiple de trois. L'unicité en base B des chiffres binaires donne l'injectivité ; |P_8|=1+C(8,3)+C(8,6)=85. La matrice A des profils a rang colonne r, en utilisant les bases de triples de DYAD-08, une pour chaque bloc. Le verrouillage élargi de DYAD-10 s'applique inchangé à toutes les représentations par au plus R fonctions, et donne Im(A) inclus dans Im(C), C matrice des profils de toute représentation alternative normalisée (profil nul pour zéro). Il impose r_R>=r, avec égalité par le témoin rationnel de départ.

Comme le poids de Hamming d'un bloc P_8 vaut 0,3 ou 6, H=|a|/3 prend des valeurs dans [0,2t]. L'identité

    F(a)=H(a)+sum_(i=1..r-1) ((N_i-1)/3)*a_i

donne une représentation entière par r-1+b fonctions, en utilisant les b bits de H. Ainsi r_D<=R. On utilise le verrouillage pour toute représentation dyadique minimale, et complète A par h<=k colonnes booléennes g, où k=r_D-r. Les colonnes C_j s'écrivent ell_j+u_j dot g, avec ell_j additive en les blocs et g dans {0,1}^h. On cherche à minorer k.

## 3. Propriété supplémentaire du bloc P_8

Pour tout indice i, la face a_i=0 de P_8, après suppression de la coordonnée fixée, est exactement P_7. Elle est donc encore de pleine dimension dans ses sept coordonnées libres et rigide. C'est la propriété supplémentaire absente de la preuve sur P_7, dont la face analogue est P_6.

Considérons un domaine résiduel obtenu en fixant des blocs entiers, ou éventuellement une coordonnée à zéro dans un bloc P_8. Les blocs libres de ce dernier type sont des P_7. Sur toute fibre d'un bloc libre P_7 ou P_8, g ne peut être simultanément affine dans toutes ses composantes : sinon chaque C_j serait une forme affine booléenne, dont les coefficients linéaires sont entiers. La somme pondérée par les poids dyadiques de C_j aurait alors des coefficients dyadiques, contrairement aux coefficients N_i/3 de F sur les coordonnées encore libres. L'égalité des coefficients est imposée par la pleine dimension de la tranche. En particulier, g ne peut être constant sur une telle fibre.

Pour un bloc P_8 encore entier, on dispose également de l'invariant de non-constance sur toute fibre restreinte à la face d'une coordonnée égale à zéro, puisque cette face est P_7. Tous les coefficients N_i/3 encore libres restent non dyadiques, même si d'autres blocs ou une coordonnée sont fixés.

### 3.1. Lemme des deux états pour un mélange de P_7 et P_8

Le théorème des deux états de DYAD-11 vaut aussi lorsque les blocs libres sont un mélange de P_7 et P_8. Pour expliciter cette extension : avec deux états, écrire g=g_0+(g_1-g_0)z, z booléen. L'invariant de non-affinité impose que z ne soit affine sur aucune fibre de bloc libre. Pour une colonne mixte ell+c*z, c non nul, ell non constante, les valeurs admissibles de ell sont {0,1} union {-c,1-c}. Il existe une valeur unique en état parmi celles effectivement réalisées, car les deux ensembles ont au plus une intersection et ell prend au moins deux valeurs. Aucun bloc ne peut donc être inactif pour ell, par l'invariant de non-constance. Si c n'est ni +1 ni -1, la valeur ell détermine z. Une forme locale à deux valeurs rendrait alors z affine sur la fibre, donc chaque bloc contribue au moins trois valeurs ; avec m>=2 blocs, ell prend au moins 2m+1>=5 valeurs, impossible. Si c=+1 ou -1, ell prend au plus trois valeurs consécutives, et m>=2 impose exactement deux blocs à deux valeurs locales d'amplitude 1 chacune. La rigidité affine impose des coefficients entiers. Les colonnes non mixtes ont aussi une partie additive à coefficients entiers (ou nuls). Soustraire toutes ces parties additives pondérées de F : le résidu possède des coefficients non dyadiques sur chaque bloc, donc est non constant sur chacun. Il a au moins m+1>=3 valeurs par indépendance, mais il dépend seulement de z, contradiction. Un état seul exclut tout bloc libre. Ce raisonnement utilise uniquement la pleine dimension, la rigidité affine et les coefficients non dyadiques, valables pour P_7 comme pour P_8, y compris pour les faces restreintes ci-dessus. Il ne suppose pas que h=1.

## 4. Budget optimal pour les blocs P_8 (D)

Soit s le nombre d'états g réalisés sur un produit résiduel de m blocs P_8 entiers, les autres blocs ayant été fixés. On démontre par induction m<=s-1. Pour s=1,2, appliquer le §3.1. En l'absence de colonne réductrice (ell non constante et u dot g non constant), le résidu obtenu comme dans DYAD-11 dépend seulement de g et possède au moins m+1 valeurs ; donc m<=s-1.

Sinon prendre une colonne réductrice C=ell+u dot g. Noter E=Im(ell), v=|E|, et A_amb les valeurs compatibles avec plusieurs états au sens e+u dot z dans {0,1}. Chaque état autorise au plus deux valeurs, donc 2<=v<=2s et |A_amb|<=2s-v. La compatibilité est nécessaire, pas supposée réalisée.

### 4.1. Forte densité v>s

Il existe une valeur compatible avec un seul état, donc tous les blocs sont actifs pour ell : un bloc inactif produirait une fibre constante en état en fixant les autres blocs à un contexte réalisant cette valeur. Les images des formes locales ont chacune au moins deux valeurs. Par le lemme des sommes d'ensembles indépendants, m<=v-1.

Si chaque forme locale possède au moins trois valeurs, alors 2m+1<=v<=2s et m<=s-1. Sinon prendre un bloc dont la forme locale possède exactement deux valeurs. La rigidité affine de P_8 implique que cette forme est une constante plus un multiple non nul d'une coordonnée. Noter e_0 sa valeur quand cette coordonnée vaut zéro. Les autres blocs produisent un ensemble de décalages D de cardinal au moins m, par indépendance (également vrai pour m=1). Pour chaque d dans D, la valeur e_0+d doit être ambiguë : sinon g serait constant sur la fibre du bloc restreinte à la face coordonnée zéro, qui est P_7. Cette contradiction utilise le §3, et non l'hypothèse plus faible de DYAD-12 sur les deux valeurs prises ensemble. L'application d->e_0+d est injective. Ainsi

    m<=|D|<=|A_amb|<=2s-v<=s-1.

La nouvelle propriété de face permet de remplacer le facteur deux de DYAD-12 par un dans ce cas.

### 4.2. Faible densité 2<=v<s

Le procédé de DYAD-10 fixe au plus v-1 blocs actifs pour atteindre une valeur choisie de ell. Si v=2, au moins une des valeurs exclut un état (la somme de deux ensembles d'au moins deux valeurs ne tient pas dans {0,1}) ; il reste au plus s-1 états et l'induction donne m<=1+s-2=s-1. Si 3<=v<s, le double comptage permet de choisir une valeur compatible avec au plus h=floor(2s/v) états. Le domaine reste un produit complet de blocs P_8. On a h<s et h<=s+1-v, puisque

    v*(s+2-v)-2s=(v-2)*(s-v)>0.

Ainsi m<=v-1+(h-1)<=s-1.

### 4.3. Densité frontière v=s

Si une valeur de ell n'autorise qu'un seul état, fixer les blocs actifs réalisant cette valeur (au plus v-1=s-1) ; il ne peut rester de bloc libre avec un seul état. Sinon chaque valeur autorise au moins deux états et le nombre total de paires compatibles vaut au plus 2s=2v : toutes les valeurs autorisent exactement deux états. Soit q le nombre de blocs actifs, q<=s-1. Si q<=s-2, fixer ces q blocs ; le théorème des deux états laisse au plus un autre bloc, d'où m<=s-1.

Si q=s-1, chaque forme locale active possède exactement deux valeurs, car v>=1+sum_(blocs actifs)(|E_i|-1). Par rigidité affine chaque telle forme dépend d'une seule coordonnée. Choisir un bloc actif, fixer entièrement les q-1 autres blocs actifs, puis fixer à zéro seulement la coordonnée pertinente dans le bloc choisi. La valeur de ell est constante sur le produit résiduel. Il reste au plus deux états, et les blocs libres comprennent la face P_7 du bloc choisi ainsi que tous les blocs inactifs P_8. Le lemme mixte des deux états du §3.1 impose qu'il ne reste qu'un bloc libre au plus. Donc aucun bloc inactif n'existait et m=q=s-1.

Tous les cas sont couverts. L'induction porte seulement sur les produits résiduels de P_8 entiers ; la face P_7 n'est utilisée que dans le cas frontière, où le lemme mixte à deux états suffit. On ne suppose pas que la propriété de face peut être itérée indéfiniment. □

## 5. Conclusion dimensionnelle

Au départ m=t, s<=2^h<=2^k. Le budget donne t<=2^k-1, donc k>=ceil(log2(t+1)). Le témoin entier du §2 donne k<=ceil(log2(2t+1))-1=ceil(log2(t+1)), pour tout entier t>=1. Par conséquent les dimensions du §1 sont exactes. La preuve autorise des fonctions correctives partagées entre tous les blocs et ne suppose aucune additivité des minima.

## 6. Certificat (V)

Rejeu : node verification/boolean/verify_dyadic_eight_coordinate_exact.js.
Certificat : results/boolean/dyadic_eight_coordinate_exact.json.

Le banc vérifie les formes candidates sur les bases de triples de P_7 et P_8, toutes les faces coordonnée zéro de P_8, les inégalités de faible et forte densité ainsi que le budget frontière pour s=3..2048. Il rejoue les témoins entiers sur tous les profils pour t=1,2, et sur 130 profils par famille pour t=3,4,8,16,32. Les bases factorielles et les valeurs sont en BigInt. Il ne recherche pas toutes les matrices alternatives : les minorations reposent sur le verrouillage et les preuves analytiques.

PASS_EXACT : 384 formes candidates et contrôles de base, 6145 évaluations de formes, 17 formes survivantes (8 sur P_7 et 9 sur P_8), 344 contrôles de faces, 2096127 contrôles de budget faible densité et frontière, 2098173 de forte densité, 528 lignes de base intégrales, 7960 témoins entiers, 7310 valeurs distinctes vérifiées exhaustivement, zéro assertion échouée.

## 7. Portée

Le choix d'une tranche à huit coordonnées plutôt qu'à sept est une décision méthodologique. Le résultat résout tous les nombres de blocs pour W_t, pas pour V_t. Les spectres sont de grande amplitude et cardinal exponentiel. Le budget s-1 est une borne démontrée pour les produits de P_8 dans le modèle étudié, pas pour tous les systèmes correctifs ni pour tous les spectres dyadiques. Aucun coût en portes, avantage IA ou nouveauté bibliographique revendiqué. Aucun transfert externe. Référentiel normatif FEP inchangé ; relecture indépendante requise. Branche indépendante de DYAD-12, fondée sur main après fusion de #107 au SHA 8d18f501c9e00771b6c82f0cb5ec95641e80442c.
