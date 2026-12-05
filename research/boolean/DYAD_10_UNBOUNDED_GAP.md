# FEP-DYAD 10 — Surcoût dyadique non borné et optimalité logarithmique

Note non normative prolongeant DYAD-08 et [DYAD-09](DYAD_09_UNIVERSAL_OVERHEAD.md). On utilise la dimension affine à fonctions booléennes libres, constante additive gratuite, sur un spectre dyadique fini. D=Z[1/2]. Le résultat est une minoration des dimensions minimales, et non seulement du coût d'une correction particulière. Aucune additivité des dimensions n'est supposée.

## 1. Théorèmes (D)

Pour tout entier t>=1, il existe un spectre entier fini V_t de cardinal 43^t tel que, en posant r=7t,

    r_R(V_t)=7t,
    max(1,floor(log2(t))) <= r_D(V_t)-7t
                              <= ceil(log2(2t+1))-1.

Pour t>=2, les deux bornes de l'écart diffèrent exactement d'une unité : la borne supérieure vaut floor(log2(t))+1. Pour t=1, elles coïncident (DYAD-08). En particulier,

    sup_V (r_D(V)-r_R(V)) = +infini.

L'écart de cette famille est log2(r_R(V_t))+O(1), au sens d'une borne additive uniforme. La majoration universelle logarithmique de DYAD-09 est donc optimale en ordre de grandeur, et même à une constante additive près le long de cette famille. Cela ne détermine pas l'écart exact pour chaque t, ni le maximum exact parmi tous les spectres d'une dimension fixée.

## 2. Produit de tranches rigides et verrouillage élargi (D)

Noter P={a dans {0,1}^7: |a|=0 mod3}. Par DYAD-08, P contient 43 profils, contient zéro, engendre R^7, et toute forme linéaire réelle prenant uniquement les valeurs 0 ou 1 sur P est nulle ou une projection coordonnée. Ces propriétés sont également contrôlées directement par le certificat du présent lot. Une forme affine booléenne sur P est donc constante, une projection, ou son complément : soustraire la valeur au profil zéro, et changer le signe si cette valeur vaut 1.

Soit X=P^t, produit cartésien complet de t blocs. Ecrire a=(a_0,...,a_(r-1)) avec r=7t. Poser

    b=ceil(log2(2t+1)), R=r-1+b,
    B=(R+1)!+1, N_i=B^i,
    F_t(a)=sum_(i=0..r-1) N_i*a_i/3,
    V_t=F_t(X).

B est congru à 1 modulo trois ; chaque bloc a un poids de Hamming multiple de trois. Ainsi toutes les valeurs de F_t sont entières. Elles sont distinctes par unicité de l'écriture en base B à chiffres 0 ou 1. Le profil nul donne zéro, et |V_t|=43^t. Les r poids rationnels N_i/3 donnent une représentation réelle. Pour la représentation entière, écrire H=|a|/3, dont les valeurs sont les entiers de 0 à 2t. Alors

    F_t(a)=H(a)+sum_(i=1..r-1) ((N_i-1)/3)*a_i.

Les b bits de H et les r-1 coordonnées restantes fournissent un témoin entier à R fonctions. Ce majorant ne suppose pas de concaténer une correction indépendante par bloc.

Soit A la matrice binaire des profils de X, une ligne par valeur distincte. Elle a rang colonne r, car en fixant tous les blocs sauf un à zéro on retrouve une base de sept lignes de P. Toute représentation affine de V_t par au plus R fonctions peut être normalisée en complémentant les fonctions qui valent 1 sur la valeur zéro afin de rendre son profil nul et la constante nulle. Elle donne une matrice binaire C avec d=C*w où d=A*N/3.

**Lemme de verrouillage élargi.** Pour toute telle C, Im_R(A) est inclus dans Im_R(C). La preuve est celle du verrouillage de DYAD-08, mais ne requiert pas que le rang de C soit au plus r. Noter q son rang, q<=R. Si q=0, d non nul est impossible. Choisir q lignes et q colonnes formant un mineur inversible. Pour chaque ligne supplémentaire, une relation de Cramer entière lambda de support au plus q+1, à coefficients bornés par q!, annule C. Ces relations forment une base de son noyau à gauche (les coordonnées de lignes supplémentaires sont indépendantes). Puisque lambda*d=0, les coefficients z_i=(lambda*A)_i, entiers et de valeur absolue <=(q+1)!<B, satisfont sum_i z_i B^i=0. Réduction modulo B puis divisions successives donnent z_i=0 pour tout i. Ainsi chaque relation annule A, ce qui donne l'inclusion. □

Il en résulte immédiatement r_R(V_t)=r. Une représentation dyadique minimale existe avec au plus R colonnes par le témoin ci-dessus, donc elle est également soumise au verrouillage. Le choix de B garantit cette propriété même lorsque le nombre de colonnes dépasse r.

## 3. Etat correctif de faible dimension (D)

Supposons une représentation dyadique à r+k fonctions, avec r+k<=R. Noter q=rank(C), r<=q<=r+k. On complète les r colonnes indépendantes de A en une base de Im_R(C) par q-r colonnes de C, notées g_1,...,g_h, h=q-r<=k. Ces fonctions sont booléennes. Chaque colonne C_j, vue comme fonction sur X, s'écrit alors

    C_j(a)=ell_j(a)+u_j dot g(a),
    ell_j(a)=sum_(b=1..t) ell_(jb)(a_b),

avec ell_(jb) linéaire réelle dans les sept coordonnées du bloc b, et u_j réel de longueur h. On ne suppose pas que ces coefficients sont dyadiques ; seuls les poids w_j de la représentation d=C*w le sont. Le vecteur correctif g(a) prend au plus 2^h<=2^k valeurs distinctes.

Dans la suite, fixer les valeurs de certains blocs, mais laisser tous les autres varier indépendamment dans P. Le domaine résiduel demeure un produit complet. Les formes ell_j deviennent des sommes de formes linéaires sur les blocs libres, plus une constante. Noter S l'ensemble des états g effectivement réalisés sur ce domaine, s=|S|>=1. Fixer davantage de blocs ne peut qu'en diminuer la taille.

Pour deux ensembles finis non vides de réels E,F, on a |E+F|>=|E|+|F|-1 : en ordonnant leurs éléments, une chaîne strictement croissante est obtenue en parcourant les éléments de E avec le minimum de F, puis ceux de F avec le maximum de E. Par induction, une somme de m fonctions non constantes sur m facteurs indépendants a au moins m+1 valeurs. On emploie cette propriété même lorsque les valeurs sont réelles non entières.

## 4. Réduction des états par fixation de blocs (D)

Une colonne C_j est dite réductrice sur le domaine résiduel lorsque ell_j est non constante et u_j dot g prend plusieurs valeurs sur S. Soit v le nombre de valeurs distinctes de ell_j, alors 2<=v<=2s : comme C_j est booléenne, chaque état g autorise au plus deux valeurs de ell_j, à savoir -u_j dot g et 1-u_j dot g. Si ell_j dépend non trivialement de m blocs libres, le lemme de somme d'ensembles donne m<=v-1. Pour imposer une valeur réalisée de ell_j, on peut fixer les m blocs dont elle dépend à un profil qui la réalise, en laissant les autres blocs libres.

Si v=2, au moins une des deux valeurs de ell_j exclut au moins un état de S : sinon la somme des deux valeurs distinctes de ell_j et des valeurs distinctes de u_j dot g serait entièrement contenue dans {0,1}, contredisant la borne de somme d'ensembles. Choisir cette valeur et fixer au plus un bloc. Le nouveau nombre s' d'états réellement réalisés satisfait 1<=s'<=s-1.

Si v>=3, pour chaque état, au plus deux des v valeurs sont compatibles avec une sortie booléenne. Par double comptage, une des v valeurs est compatible avec au plus floor(2s/v) états. Choisir cette valeur (elle est réalisée par définition de v) et fixer les m<=v-1 blocs nécessaires. Le nouveau domaine est non vide, et

    1<=s'<=floor(2s/v)<s.

On obtient donc une diminution stricte du nombre d'états à chaque étape, en fixant un nombre de blocs borné.

### Budget de fixation

Pour v=2, le coût d'au plus un bloc est <=2(s-s'). Pour 3<=v<=2s-1, le coût satisfait

    v-1 <= 2(s-floor(2s/v)) <= 2(s-s').

Pour justifier la première inégalité, s>=(v+1)/2 et

    2(s-2s/v) >= (v+1)(v-2)/v = v-1-2/v > v-2.

Le membre 2(s-floor(2s/v)) est entier, donc au moins v-1. Dans le seul cas v=2s, le coût vaut au plus 2s-1=2(s-1)+1, et s'=1. Ce cas exceptionnel ne peut donc survenir qu'à la dernière réduction.

En partant de s_0 états et en terminant avec s_f états, on fixe au total au plus

    2(s_0-s_f)+1

blocs, par télescopage des diminutions. Le +1 est nécessaire seulement si une réduction exceptionnelle est utilisée. Le processus termine au plus en s_0-1 étapes ; il n'est pas nécessaire de construire effectivement ces colonnes ou de connaître leur représentation minimale pour appliquer l'argument d'existence.

## 5. Domaine terminal et minoration du surcoût (D)

Arrêter lorsque aucune colonne n'est réductrice. Soit m le nombre de blocs encore libres et s_f le nombre d'états résiduels.

Partitionner les colonnes C_j en deux catégories. Si ell_j est non constante sur le domaine, u_j dot g est constant par l'hypothèse d'arrêt. C_j est donc une fonction affine additive booléenne sur les blocs libres. En restreignant à un bloc avec les autres fixés et en appliquant la rigidité de P, ses coefficients linéaires dans ce bloc sont nuls ou ceux d'une projection signée. Puisqu'il s'agit de la partie linéaire additive, ils ne dépendent pas du contexte fixé. Ils sont donc entiers. La somme de ces colonnes pondérées par les poids dyadiques w_j a, dans chaque bloc, des coefficients dyadiques, et éventuellement une constante réelle (la constante n'importe pas dans la suite). Pour les colonnes restantes, ell_j est constante sur le domaine, et la colonne entière dépend exclusivement de l'état g.

Soustraire la contribution de la première catégorie de la valeur F_t. Le reste est une constante plus une somme de formes linéaires sur les m blocs. Chaque forme est non constante : ses coefficients sont N_i/3 moins des dyadiques ; aucun N_i/3 n'est dyadique, puisque N_i est congru à 1 modulo trois. Une forme linéaire à coefficients non nuls ne peut être constante sur P, qui contient zéro et engendre R^7. Le reste a ainsi au moins m+1 valeurs distinctes. Mais il est exactement la contribution de la deuxième catégorie, fonction de g seul, donc possède au plus s_f valeurs. Par conséquent m<=s_f-1.

En combinant le nombre de blocs fixés et le nombre encore libres,

    t <= 2(s_0-s_f)+1+(s_f-1)
      = 2*s_0-s_f <= 2*s_0-1 <= 2^(k+1)-1.

Si s_0=1, aucune réduction n'est possible et l'argument terminal donne directement t<=0, impossible pour t>=1. Ainsi k>=1 dans tous les cas, et

    k >= ceil(log2(t+1))-1 = floor(log2(t)).

Le résultat porte sur toute représentation dyadique à au plus R fonctions et, en particulier, sur celle de dimension minimale. Avec le témoin entier à R fonctions, on obtient les bornes du §1. □

Cette preuve ne suppose ni que les corrections sont attachées à des blocs particuliers, ni qu'elles sont additives, ni que leur rang est égal à leur nombre. Elle autorise toute fonction booléenne sur le produit complet, y compris les fonctions qui mélangent arbitrairement plusieurs blocs. La seule restriction est le nombre de fonctions de la représentation totale. L'inclusion des espaces colonnes, l'argument de réduction et l'intégralité des coefficients des formes rigides sont indispensables ; une simple addition des écarts de blocs serait incorrecte.

## 6. Qualification et reproductibilité (V)

Rejeu : node verification/boolean/verify_dyadic_unbounded_gap.js.
Certificat : results/boolean/dyadic_unbounded_gap.json.

Le banc vérifie les 128 formes candidates sur la base de sept triples de P, et retrouve exactement les huit formes linéaires booléennes (zéro et sept projections). Il contrôle le budget de réduction pour tous les s=2..1024 et v=2..2s, ainsi que le budget terminal pour s=1..1024. Un exemple de prédicat partagé par deux blocs est évalué sur l'intégralité du produit ; ce test n'est pas une simulation exhaustive de toutes les corrections possibles. Le verrouillage et la minoration sont analytiques.

Les témoins entiers du produit sont vérifiés exhaustivement pour t=1,2. Pour t=3,4,8,16, le banc contrôle 514 profils par famille (profil nul, profil de poids maximal dans chaque bloc, et 512 profils déterministes). Les grands spectres ne sont pas matérialisés. Leur cardinal et les bornes dimensionnelles sont des conséquences de la preuve. Les bases factorielles, poids et valeurs sont calculés en BigInt. Aucune recherche bornée des représentations alternatives n'est présentée comme une minoration.

| Blocs | Dimension réelle | Cardinal | Ecart prouvé |
|---:|---:|---:|---:|
| 1 | 7 | 43 | 1 |
| 2 | 14 | 1849 | 1..2 |
| 3 | 21 | 79507 | 1..2 |
| 4 | 28 | 3418801 | 2..3 |
| 8 | 56 | 11688200277601 | 3..4 |
| 16 | 112 | 136614025729312093462315201 | 4..5 |

Résultat PASS_EXACT : 128 contrôles d'inverse de base, 1905 évaluations de formes, 8 formes survivantes, 1048575 contrôles du budget de réduction, 1024 du budget terminal, 1849 contrôles de prédicats partagés, 238 contrôles de lignes de base intégrales, 3948 profils et témoins entiers, 1892 valeurs distinctes vérifiées exhaustivement, zéro assertion échouée.

## 7. Portée

Les théorèmes de ce lot sont D ; les tests sont V. Le choix de produits complets de tranches P et de bases factorielles est méthodologique. Les spectres ont un cardinal exponentiel et peuvent avoir une amplitude très grande ; il ne s'agit pas de distributions observées dans un modèle IA. Le surcoût mesure des fonctions libres et non des portes, du temps CPU ou une consommation de mémoire. La borne logarithmique universelle est optimalement ordonnée, sans prétendre à une constante additive optimale pour tous les spectres. Les dimensions exactes des produits pour t>=2 restent ouvertes (intervalle de deux entiers consécutifs). Aucun transfert logiciel externe, aucun changement normatif FEP. L'originalité bibliographique et la relecture indépendante restent à établir.

Intégration : branche créée à partir de main après fusion de #104 (e1dca2359e5690f73730cd1ed0cc7f55ea167426) et de #105 (302e6b17e4843ae3adbf1eba7322cd464e322fea), toutes deux avec contrôles réussis. La nouvelle note et son certificat sont enregistrés pour rejeu obligatoire.
