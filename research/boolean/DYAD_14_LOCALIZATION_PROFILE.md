# FEP-DYAD 14 — Profil exact de dimension sur les anneaux de coefficients

Prolongement non normatif de DYAD-08, DYAD-10, DYAD-11 et DYAD-13. Les dimensions sont affines, à fonctions booléennes libres, constante additive gratuite appartenant à l'anneau de coefficients. Les spectres construits sont entiers. Ce lot généralise la construction à des modules distincts et ne résout pas la famille initiale de produits de P_7 modulo trois dans les cas encore ouverts.

## 1. Théorème de localisation (D)

Soient t>=1 et q_1,...,q_t des entiers >=3, éventuellement composites ou répétés. Poser n_b=2q_b+2, r=sum_b n_b. Il existe un même spectre entier fini V, de dimension réelle minimale r, tel que pour tout sous-anneau unitaire K de R,

    u_K = nombre de blocs b tels que 1/q_b n'appartient pas à K,
    r_K(V) = r + ceil(log2(u_K+1)).

Ici r_K est le nombre minimal de fonctions booléennes dans une représentation affine dont tous les coefficients, y compris la constante, appartiennent à K. Le spectre ne dépend pas de K. L'anneau contient les entiers ; aucune hypothèse de rationalité de ses autres éléments n'est nécessaire. L'affirmation porte sur des anneaux de réels, pas sur les semi-anneaux, les anneaux de caractéristique finie ni les arithmétiques à précision bornée.

## 2. Rigidité uniforme des tranches modulaires (D)

Noter P(q,n)={a dans {0,1}^n : |a|=0 mod q}. Pour q>=3 et n>=2q+1, cette tranche contient zéro, engendre R^n, et toute forme linéaire qui ne prend que les valeurs 0 et 1 sur P(q,n) est nulle ou une projection coordonnée.

Pleine dimension : les q+1 lignes de poids q parmi les q+1 premières coordonnées forment la matrice J-I, inversible (valeurs propres q et -1). Pour chaque coordonnée supplémentaire i, ajouter la ligne de poids q contenant i et les q-1 premières coordonnées. Les lignes ajoutées ont chacune leur pivot propre.

Rigidité : si L(a)=sum_i c_i*a_i est booléenne sur P(q,n), comparer deux profils de poids q différant par l'échange de i et j. Cela impose c_i-c_j dans {-1,0,1}, pour tous i,j. Si tous les coefficients valent alpha, les valeurs q*alpha et 2q*alpha sont booléennes et imposent alpha=0. Sinon les coefficients valent alpha ou alpha+1. Soit k le nombre de coefficients hauts. Sur les profils de poids q, leur nombre sélectionné varie de max(0,q-(n-k)) à min(q,k), en réalisant tous les entiers intermédiaires. Pour 2<=k<=n-2, l'amplitude est au moins deux, ce qui contredit la booléanité. Pour k=1, les valeurs q*alpha et q*alpha+1 imposent alpha=0, donc L est une projection. Pour k=n-1, les valeurs q*alpha+q-1 et q*alpha+q imposent alpha+1=1/q. Or il existe un profil de poids 2q ne sélectionnant que des coefficients hauts, puisque n-1>=2q. Il donne L=2, contradiction.

Une forme affine booléenne sur cette tranche est constante, coordonnée ou complément de coordonnée : sa valeur en zéro permet de ramener au lemme linéaire. Une forme affine à exactement deux valeurs est donc une constante plus un multiple non nul d'une coordonnée.

Pour n=2q+2 et q>=3, le poids de Hamming prend exactement les valeurs 0,q,2q. La face de coordonnée zéro, après suppression de cette coordonnée, est P(q,2q+1), encore de pleine dimension et rigide. C'est l'hypothèse structurelle qui permet de généraliser DYAD-13. Le cardinal du bloc est 1+C(2q+2,q)+C(2q+2,2q). Les modules n'ont pas besoin d'être premiers ni premiers entre eux.

## 3. Spectre unique et verrouillage simultané (D)

Construire X=produit_b P(q_b,n_b). Numéroter toutes les coordonnées i de 0 à r-1 et noter d_i=q_b dans le bloc b. Soit Q=ppcm_b q_b, R=r+ceil(log2(t+1)). Choisir

    B=1+Q*(R+1)!,
    N_i=B^i,
    F(a)=sum_i N_i*a_i/d_i,
    V=F(X).

B est congru à 1 modulo chaque d_i, donc N_i est congru à 1 modulo d_i. Chaque contribution de bloc est entière : son numérateur est congru au poids de Hamming du bloc, nul modulo q_b. F est entier, non négatif, et prend la valeur zéro au profil nul.

Injectivité : pour deux profils a,a', l'égalité F(a)=F(a') implique sum_i (a_i-a'_i)*(Q/d_i)*B^i=0. Les coefficients sont des entiers de valeur absolue <=Q, strictement inférieure à B. La réduction modulo B, puis la division par B et la répétition de l'argument, imposent successivement leur nullité. Les profils sont donc identiques. Ainsi |V|=produit_b |P(q_b,n_b)|.

La matrice A des profils de X, une ligne par valeur distincte, a rang colonne r grâce aux bases locales et au fait que chaque bloc contient zéro. Soit une représentation affine alternative par au plus R fonctions, normalisée au profil nul pour la valeur zéro par complémentation éventuelle des fonctions. La nouvelle constante est zéro. Sa matrice de profils binaires C vérifie d=C*w, où d est le vecteur des valeurs de F.

Si q'=rang(C)>0, choisir q' lignes et colonnes donnant un mineur non singulier. Les relations de Cramer associées aux lignes hors de ce mineur engendrent le noyau à gauche de C. Chacune peut être choisie à coefficients entiers bornés en valeur absolue par q'!, support de cardinal au plus q'+1. Pour toute telle relation lambda, lambda*d=0 implique

    sum_i (lambda*A)_i*(Q/d_i)*B^i=0.

Les coefficients entiers ont valeur absolue <=Q*(q'+1)!<=Q*(R+1)!<B. L'argument de réduction modulo B les annule. Ainsi lambda*A=0 pour toutes les relations et Im_R(A) est inclus dans Im_R(C). Le cas q'=0 ne peut représenter F non nul. Ceci verrouille simultanément toutes les représentations de taille <=R, quel que soit leur anneau de coefficients.

Le témoin initial à r poids est réel ; le verrouillage interdit toute représentation réelle plus courte. Donc r_R(V)=r.

## 4. Témoin à correction partagée dans K (D)

Pour un sous-anneau unitaire K de R, définir I comme l'ensemble des indices appartenant aux blocs obstructifs, c'est-à-dire ceux pour lesquels 1/d_i n'appartient pas à K. Si I est vide, les poids N_i/d_i appartiennent à K et r_K=r.

Sinon choisir un indice j quelconque dans I. Poser M=N_j et

    H(a)=sum_(b obstructif) |a_b|/q_b.

H est entier et appartient à [0,2u_K]. La congruence commune des N_i donne l'identité

    F(a)=M*H(a)
       +sum_(i dans I, i!=j) ((N_i-M)/d_i)*a_i
       +sum_(i hors de I) (N_i/d_i)*a_i.

Les coefficients (N_i-M)/d_i sont entiers, même lorsque d_i et d_j sont différents. Le coefficient de a_j a été éliminé. Les coefficients non obstructifs appartiennent à K. Représenter H par b=ceil(log2(2u_K+1)) bits, de poids M*2^k. On obtient une représentation par r-1+b fonctions, soit exactement r+ceil(log2(u_K+1)) termes au plus. Cela partage la correction entre modules différents, sans hypothèse de coprimalité. En particulier, R est une borne universelle du nombre de fonctions nécessaire, suffisante pour appliquer le verrouillage de la section 3.

## 5. Minoration du nombre d'états (D)

Pour u_K>=1, prendre une représentation minimale à r+k fonctions, avec k>=0 par la dimension réelle et r+k<=R par le témoin. Le verrouillage implique que l'on peut compléter les colonnes d'A par h<=k colonnes booléennes g de C pour obtenir une base de Im_R(C). Chaque colonne de C s'écrit ell_j+u_j dot g, avec ell_j affine additive en les blocs (une constante peut apparaître après fixation). Les coefficients de ces décompositions peuvent être des réels arbitraires. Seuls les poids du témoin de F appartiennent à K.

Fixer tous les blocs non obstructifs à zéro. Il reste u_K blocs, tous obstructifs. Dans un bloc obstructif, chaque coefficient N_i/d_i est hors de K : il diffère de 1/d_i d'un entier. Ce fait persiste lorsque d'autres blocs ou une coordonnée sont fixés. Il suffit de soustraire l'entier pour voir que N_i/d_i dans K impliquerait 1/d_i dans K.

L'argument de budget de DYAD-13 s'étend à ce produit hétérogène, car il ne dépend ni de la valeur du module ni de l'égalité des tailles des blocs. Pour rendre cette généralisation explicite, voici les hypothèses et tous les cas de réduction.

Invariant : sur aucune fibre d'un bloc libre rigide, les composantes de g ne peuvent être simultanément affines. Sinon toutes les colonnes C_j seraient affines booléennes sur ce bloc. Leurs coefficients linéaires seraient entiers par la rigidité de la section 2, et la somme pondérée par les poids dans K aurait des coefficients dans K. Par pleine dimension, cela contredit les coefficients de F hors de K. Cet invariant vaut aussi sur la face de coordonnée zéro d'un bloc entier, puisqu'elle est encore rigide et de pleine dimension. En particulier un état constant sur une telle fibre est impossible.

Lemme des deux états : avec un seul état, aucun bloc libre rigide ne subsiste. Avec deux états, écrire g=g_0+(g_1-g_0)*z, z booléen. Considérer une colonne mixte ell+c*z, c non nul et ell non constante. Au moins une valeur de ell ne permet qu'un état, car {0,1} et {-c,1-c} ont au plus une valeur commune. Tout bloc doit être actif pour ell, sinon cette valeur rendrait g constant sur la fibre du bloc omis. Si c n'est ni +1 ni -1, ell détermine z sans ambiguïté. Une forme locale à deux valeurs rendrait z affine sur la fibre, donc chaque bloc contribue au moins trois valeurs. Deux blocs donneraient au moins cinq valeurs d'ell, impossible avec deux états et une sortie booléenne. Si c=+1 ou -1, ell a au plus trois valeurs entières consécutives. Avec au moins deux blocs, il doit y en avoir exactement deux, et chaque forme locale possède exactement deux valeurs, de différence absolue 1 (les sommes de deux paires ont exactement trois valeurs consécutives). Leurs coefficients linéaires sont donc entiers par rigidité. Les colonnes non mixtes ont aussi une partie additive à coefficients entiers (ou nuls). Soustraire toutes ces parties additives pondérées de F : chaque bloc résiduel possède des coefficients hors de K, donc sa forme résiduelle est non constante. La somme a au moins trois valeurs sur deux blocs indépendants, mais dépend seulement de z. Contradiction. Ainsi deux états permettent au plus un bloc libre. Ce lemme vaut pour un mélange de tranches entières et de leurs faces rigides, de modules arbitraires.

Budget général : sur un produit résiduel de m blocs entiers, noter s le nombre d'états effectivement réalisés. Montrer par induction m<=s-1, avec les cas s=1,2 ci-dessus. En l'absence de colonne réductrice (ell non constante et u dot g non constant), soustraire les contributions additives à coefficients entiers pondérés par K. Le résidu est une somme de formes non constantes, une sur chaque bloc, et dépend uniquement de g. Il possède au moins m+1 valeurs (inégalité |E+F|>=|E|+|F|-1 pour ensembles finis non vides de réels). Donc m<=s-1.

Sinon prendre une colonne réductrice, v valeurs distinctes de ell. Un état autorise au plus deux valeurs, donc 2<=v<=2s. Au plus 2s-v valeurs sont compatibles avec plusieurs états. La compatibilité est une condition nécessaire de sortie booléenne.

* Forte densité v>s : il existe une valeur unique en état. Tous les blocs sont actifs, car un bloc inactif donnerait une fibre constante. Si toutes les formes locales ont au moins trois valeurs, v>=2m+1 et m<=s-1. Sinon une forme locale à deux valeurs est une constante plus un multiple de coordonnée. Fixer seulement cette coordonnée à zéro conserve une face rigide. Pour chacun des décalages provenant des autres blocs, la valeur ainsi fixée doit être ambiguë, sinon g serait constant sur la face. Les décalages sont au moins m par indépendance ; ils donnent des valeurs ambiguës distinctes. Ainsi m<=2s-v<=s-1.
* Faible densité v<s : fixer au plus v-1 blocs actifs pour atteindre une valeur choisie. Pour v=2, au moins une des deux valeurs exclut un état, car u dot g n'est pas constant. Il reste au plus s-1 états, donnant m<=1+s-2. Pour 3<=v<s, le double comptage choisit une valeur compatible avec au plus h=floor(2s/v) états. On a h<s et h<=s+1-v, puisque (v-2)(s-v)>0 implique 2s/v<s+2-v. L'induction donne m<=v-1+h-1<=s-1.
* Frontière v=s : si une valeur est unique en état, fixer les blocs actifs réalisant cette valeur, au plus s-1, et il ne reste aucun bloc libre. Sinon chaque valeur autorise exactement deux états. S'il y a au plus s-2 blocs actifs, les fixer entièrement laisse au plus un bloc par le lemme des deux états. S'il y en a s-1, toutes leurs formes locales ont exactement deux valeurs, par l'inégalité de sommes. Choisir un de ces blocs, fixer les autres, et fixer seulement sa coordonnée pertinente à zéro. Il reste sa face rigide ainsi que tous les blocs inactifs, avec au plus deux états. Le lemme des deux états impose qu'aucun bloc inactif n'existait. Donc m=s-1.

Cela prouve le budget pour les produits de blocs entiers par induction ; les faces ne sont utilisées que dans l'argument local ou le lemme des deux états. On ne suppose pas de stabilité héréditaire arbitrairement itérée.

Appliquer le budget au produit résiduel des u_K blocs obstructifs. Le nombre d'états s est au plus 2^h<=2^k. Donc u_K<=2^k-1, soit k>=ceil(log2(u_K+1)). Le témoin de la section 4 atteint cette borne. Le théorème est démontré pour chaque K sur le même spectre, sans supposer l'additivité des minima ni des corrections attachées séparément aux blocs.

## 6. Applications aux radices et aux anneaux localisés (D)

Pour un radix entier b>=2, K=Z[1/b] est l'anneau des rationnels à développement fini en base b (avec valeurs signées et échelle arbitraire). Un module q est autorisé si et seulement si chaque facteur premier de q divise b, autrement dit q divise une puissance de b. Pour b=1, utiliser Z, sans interprétation en base 1.

Exemple : q=(3,3,5,5,7). Le même spectre entier a r=56 et le profil exact suivant :

| Anneau | Blocs obstructifs | Dimension |
|---|---:|---:|
| Z | 5 | 59 |
| Z[1/2] | 5 | 59 |
| Z[1/3] | 3 | 58 |
| Z[1/5] | 3 | 58 |
| Z[1/7] | 4 | 59 |
| Z[1/10] | 3 | 58 |
| Z[1/15] | 1 | 57 |
| Z[1/21] | 2 | 58 |
| Z[1/35] | 2 | 58 |
| Z[1/105] | 0 | 56 |
| R | 0 | 56 |

La dimension ne diminue pas nécessairement à chaque obstruction éliminée, à cause du plafond logarithmique. Le passage de Z[1/2] à Z[1/10] peut réduire strictement la dimension même si aucun coefficient initial ne dépend du nombre premier 2. Les modules composites permettent d'exiger la présence simultanée de plusieurs premiers. Exemple q=(3,4,5,9,15) : r=82, dimensions 85 en dyadique (4 blocs obstructifs), 84 en décimal (3), 83 en base 15 (1), 82 en base 30 (0). Le module 9 ne nécessite pas d'inverser un premier différent de 3, et le module 15 nécessite 3 et 5 ensemble.

Un corollaire : pour un ensemble fini de premiers p>=3, avec répétitions arbitraires des blocs q=p, le profil dimensionnel dépend exactement de la somme des multiplicités des premiers non inversés, à travers ceil(log2(u+1)). Les choix de q composites enrichissent ce profil par des conditions de présence conjointe. On ne prétend pas classifier tous les profils possibles de dimension d'un spectre quelconque.

Le théorème porte sur l'algèbre des coefficients et non sur la longueur de leurs écritures. Une base décimale, ternaire ou mixte n'est pas déclarée plus rapide ou plus compacte en mémoire. Aucun modèle matériel ou de coût des fonctions n'est inclus.

## 7. Qualification (V)

Rejeu : node verification/boolean/verify_dyadic_localization_profile.js.
Certificat : results/boolean/dyadic_localization_profile.json.

Le banc énumère intégralement les formes booléennes linéaires candidates pour q=3,4,5,6 et n=2q+1 ou 2q+2, à partir des 2^n vecteurs booléens possibles sur une base explicite. Il vérifie la rigidité et les faces nulles. Il contrôle l'argument de variation du nombre de coefficients hauts pour q=3..128. Il construit ensuite huit familles de produits modulaires, homogènes ou hétérogènes, avec répétitions et modules composites. Les poids sont des BigInt et le verrouillage utilise une base congrue à 1 modulo le ppcm de tous les modules.

Le banc compare les critères d'appartenance 1/q à Z[1/b] par extraction de pgcd et par un oracle indépendant de factorisation par division d'essai, sur 19 radices dont b=1 pour Z. Il vérifie le témoin de correction partagée pour chaque sous-ensemble de blocs (même lorsque ce sous-ensemble n'est pas réalisable par un radix), et tous les profils des petits produits [3], [4], [3,3]. Les autres produits sont échantillonnés sur 34 profils déterministes chacun. Le banc ne recherche pas toutes les représentations alternatives : l'exactitude des dimensions repose sur la preuve de verrouillage et le budget analytique.

PASS_EXACT : 6678 profils locaux, 32640 formes candidates, 960984 évaluations, 92 formes survivantes, 84 contrôles de bases, 31612 contrôles de faces, 32634 inégalités de variation, 7736 profils de produits, 7566 valeurs distinctes vérifiées exhaustivement, 456 contrôles d'appartenance aux anneaux localisés, 4330 contrôles de coefficients, 33254 reconstructions exactes, 116 budgets de termes, 8 contrôles de base de verrouillage, zéro assertion échouée.

## 8. Portée et suites

Les théorèmes sont D, les vérifications finies V. Le choix n=2q+2 pour q>=3 et le verrouillage par grande base sont méthodologiques. Les spectres ont une grande amplitude et leur cardinal peut être très élevé. La construction ne démontre ni l'optimalité du nombre de coordonnées nécessaires pour chaque module, ni une classification des spectres quelconques, ni une équivalence de coût entre radices. Aucun transfert vers un projet logiciel externe et aucun gain d'inférence IA revendiqués. Le référentiel normatif FEP reste inchangé. L'antériorité bibliographique et la relecture indépendante restent à établir.

Suite recommandée : déterminer les plus petites tranches rigides et leurs faces pour différents modules ; traiter le module 2, non couvert par l'hypothèse 2q+2<3q ; étudier le coût logique et la précision des poids de ces profils exacts, sans confondre dimension et coût de calcul.

Intégration : branche empilée sur DYAD-13 (e3e82f8504df0ff5b9b022d29f8f1f93960ec873) pour préserver les contrôles de la PR #109.
