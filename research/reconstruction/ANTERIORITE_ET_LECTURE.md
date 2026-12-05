# Retrouver un parenthésage par interrogations de phase

**Question proposée pour l’article.** Une formule binaire inconnue, dont l’ordre des feuilles est fixé, peut être évaluée plusieurs fois. Combien d’entrées choisies faut-il pour retrouver son parenthésage dans le pire cas ? Distinguer une famille commune de tests fixés à l’avance (minimum $\nu_n$) et un arbre de décision adaptatif (minimum $q_{\rm ad}$). Préciser le domaine des entrées dans chaque énoncé.

## Lecture visuelle de la source primaire

B. Csákány et T. Waldhauser, *Associative spectra of binary operations*, 2000, §5. La troisième table de la première rangée, sous le code en gras **33**, se lit dans le PDF des auteurs comme suit. La première coordonnée sélectionne la ligne. Le code est celui de l’article (numéro 267 dans le catalogue de Sienne). [Table, p. 8 du PDF](https://www.math.u-szeged.hu/~twaldha/cikkek/2000_2.pdf#page=8)

| x | 33(x,0) | 33(x,1) | 33(x,2) | L renommée (x,0) | L renommée (x,1) | L renommée (x,2) |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 | 1 | 2 |
| 1 | 1 | 1 | 0 | 0 | 1 | 0 |
| 2 | 2 | 0 | 2 | 0 | 0 | 2 |

Ici $L(a,b)=a+\operatorname{sgn}(b-a)$ sur $\{0,1,2\}$ et $\pi=(0\,1)$. Les neuf cases donnent $\pi(L(a,b))=33(\pi(b),\pi(a))$. La table renommée a pour code 405, sa transposée pour code 33. Une permutation seule ne peut réaliser un isomorphisme direct : la table 33 a une ligne constante et L n’en a aucune.

Le §5.2 établit le spectre catalan de 33. Les §§2.4–2.5 donnent l’invariance par anti-isomorphisme et la minoration par un sous-groupoïde. Dès **tout entier K ≥ 5**, les trois phases contiguës sont closes et portent L. On obtient donc directement $s_n(f_K)=C_{n-1}$. Pour le ternaire, l’anti-isomorphisme transporte aussi les coûts de lecture : réfléchir l’arbre à chaque nœud, renverser la liste des entrées et appliquer $\pi$ à ses valeurs et à la réponse. Cette bijection transporte séparément chaque test fixé et chaque branche d’une stratégie adaptative. [Csákány et Waldhauser, §§2.4–2.5 et 5.2, pp. 3 et 9 du PDF](https://www.math.u-szeged.hu/~twaldha/cikkek/2000_2.pdf#page=9)

À K=4, les deux phases antipodales se départagent autrement. Pour la restriction à trois phases, les six codes obtenus à renommage et opposition près sont 52, 200, 208, 260, 268, 416. Aucun n’est parmi les douze représentants à clone minimal listés au §5. Cette vérification détermine la portée de la comparaison avec cette liste ; la priorité de l’énoncé sur K=4 reste à examiner.

## Corollaire géodésique

Soit G un graphe simple non orienté, connexe, dans lequel chaque paire de sommets possède un unique plus court chemin. La loi fixe $x*x=x$ et prend pour $x*y$, si $x\ne y$, le premier voisin de x vers y sur ce chemin. C’est le *proper groupoid* de G chez L. Nebeský, *Travel groupoids*, 2006, §1. Pour le cycle impair, c’est $f_K$ (y compris le triangle, dont la loi est la projection droite). [Définition, article primaire](https://dml.cz/bitstream/handle/10338.dmlcz/128095/CzechMathJ_56-2006-2_30.pdf)

**Dichotomie.** Si G est complet, $x*y=y$ et $s_n=1$. Sinon, choisir les trois premiers sommets $a,b,c$ d’une géodésique de longueur au moins deux. Alors $d(a,c)=2$ et b est l’unique intermédiaire. Les trois sommets sont fermés pour la loi et portent exactement L dans l’ordre $a,b,c$. Les §§2.4, 2.5 et 5.2 de Csákány et Waldhauser donnent donc $s_n=C_{n-1}$ pour toute arité. Il s’agit d’un corollaire des sources combinées. Les bornes supérieures obtenues en interrogeant uniquement ces trois sommets se transportent également ; une borne inférieure sur ce petit alphabet ne s’étend pas automatiquement aux interrogations sur tous les sommets.

## Coût de lecture et comparaisons

* Avec les quatre phases à K=4, la note FEP obtient $\nu_n(4)=\binom{n-1}{2}$ et $q_{\rm ad}(n,4)\le 2n-5$ pour $n\ge3$. Le maintien d’une branche par empilements et dépilements est apparenté à la construction classique d’un arbre cartésien. L’étape propre au modèle est la réalisation du test d’ascendance par une interrogation de phase. [Note FEP, §§3–5](../../docs/source/FEP_niveau1_separation_exacte_K4.md) · [J. Vuillemin, 1980](https://doi.org/10.1145/358841.358852) · [H. N. Gabow, J. L. Bentley et R. E. Tarjan, 1984](https://doi.org/10.1145/800057.808675)
* FPRev reconstruit un ordre d’accumulation flottante au moyen d’entrées choisies. Pour son algorithme avancé, le §5.1.3 donne un coût allant de $\Theta(nt(n))$ à $\Theta(n^2t(n))$, où $t(n)$ désigne le coût d’une évaluation. L’article analyse les bornes de cet algorithme ; nous n’y avons pas trouvé de minoration applicable à tout algorithme dans le modèle FEP. Les observations et les arbres admissibles diffèrent. [P. Xie, Y. Gao, Y. Wang et J. Xue, USENIX ATC 2025, §5.1.3](https://www.usenix.org/system/files/atc25-xie.pdf#page=9)
* L’identification exacte de formules *read-once* par requêtes fournit un autre cadre de comparaison. Le résultat de Chistikov et Voronenko emploie, outre les évaluations, des interrogations sur l’identité d’une restriction booléenne. L’adaptation de la complexité à la famille ordonnée des parenthésages de 33 ou de sa loi opposée est une question spécifique. [D. Chistikov et A. Voronenko, 2010](https://arxiv.org/abs/1007.1073)

Pour $K\ge5$ avec le **seul alphabet ternaire**, les certificats FEP donnent la minoration de Catalan à égalité jusqu’à [douze feuilles](TAMARI_LECTURE_DOUZE.md) et une majoration uniforme de $2{,}15n$. La cible est $q_{\rm ad}(n)=2n+o(n)$. Par Stirling, la minoration vaut $2n-\tfrac32\log_2 n+O(1)$. Une construction dont le surcoût maximal sur le logarithme du nombre d’arbres est sous-linéaire suffirait. L’antériorité des coûts exacts pour cet oracle reste ouverte. [Preuve et certificats FEP](QUESTIONS_TERNAIRES_43_20.md)

## Obstacle à la transposition de la pile du module 4

Numéroter en postordre de 1 à n les sommets de l’arbre ordonné associé au parenthésage. Dire que $j$ est ancêtre de $i$ signifie ici ancêtre strict. Pour $1\le i<j<n$, une **unique** interrogation ternaire, choisie indépendamment de toute réponse antérieure, décide cette relation sur tous les arbres si et seulement si $j=n-1$.

**Cas possible.** Soumettre les phases 1 avant i, puis 0 de i à $n-2$, puis 1 et 2 aux positions $n-1,n$. Le dernier enfant de la racine est $n-1$. Son sous-arbre finit par 1 et vaut donc 1. Les autres enfants n’utilisent que 0 et 1, où la loi est la projection droite : chaque enfant vaut sa dernière feuille. La racine vaut 2 exactement si aucun de ces enfants ne finit dans $[i,n-2]$. Comme leurs intervalles précèdent le dernier enfant, cela signifie que i appartient au sous-arbre de $n-1$.

**Cas impossible.** À quatre feuilles, prendre dans l’ordre $a(b(cd)),a((bc)d),(ab)(cd),(a(bc))d,((ab)c)d$. Le bit « 2 ancêtre de 1 » est 00101. Sur les 81 entrées, normaliser chaque partition binaire en notant 0 la sortie du premier arbre et 1 toute autre sortie. Les seules signatures sont 00000, 00010, 00011, 00111, 01011 et 01111. Aucune ne décide ce bit. Pour $i<j<n-1$, fixer quatre blocs consécutifs non vides finissant en $i,j,j+1,n$. Parenthéser chaque bloc une fois pour toutes, puis varier les cinq squelettes binaires à quatre blocs. Les racines des blocs sont leurs dernières feuilles ; les arêtes entre ces racines sont celles du squelette. Le prédicat demandé se réduit donc au bit précédent. Toute entrée du grand arbre se réduit aux quatre phases produites par les blocs, d’où l’impossibilité.

Ce lemme explique pourquoi la copie test par test de la pile échoue. Il laisse ouverte une stratégie qui exploite les réponses déjà reçues et choisit ses questions selon les arbres encore compatibles.
