# Lire douze feuilles en seize questions

5 décembre 2026. On fixe l'ordre des feuilles. Une question choisit un mot de phases dans $\{0,1,2\}^n$ et observe la valeur à la racine pour la loi $L(a,b)=a+\operatorname{sgn}(b-a)$. C'est la restriction aux trois phases contiguës du modèle FEP pour tout module entier $K\ge5$.

## Coût adaptatif exact

**Proposition.** Dans ce modèle ternaire, $q_{\rm ad}(12)=16$.

La table donne $L(a,b)\in\{1,b\}$. Par induction, à mot fixé, toute racine appartient à $\{1,x_{12}\}$. Chaque interrogation fournit donc au plus deux issues, même si sa formulation dépend des réponses précédentes. Quinze interrogations distinguent au plus $2^{15}=32\,768$ arbres. Il y a $C_{11}=58\,786$ candidats.

Pour la borne supérieure, le [certificat en préordre](../../results/reconstruction/ternary_policy_12.txt) contient 58 785 questions internes. Le rejeu part de tous les rangs, applique la question à chaque arbre encore possible et descend d'abord dans la classe de réponse 1, puis dans celle de réponse 2. Il exige deux classes non vides et s'arrête aux singletons. Le vérificateur Rust refait ensuite le parcours individuel de chacun des 58 786 arbres et contrôle le rang terminal. Le [second rejeu](../../verification/reconstruction/verify_ternary_hybrid.py) utilise l'énumérateur récursif et la loi scalaire Python du dépôt.

| Questions sur le chemin | Arbres retrouvés |
|---:|---:|
| 15 | 6 750 |
| 16 | 52 036 |

Les longueurs des 58 786 chemins totalisent 933 826 interrogations. Avec un arbre tiré uniformément, la moyenne $16-6750/58786\simeq15{,}88518$ est également optimale. En effet, dans un arbre binaire plein de longueur externe totale minimale, les profondeurs diffèrent d'au plus un. Si une feuille à profondeur $d$ et deux feuilles sœurs à profondeur maximale $D\ge d+2$ existaient, scinder la première et réunir les deux autres réduirait la somme de $D-d-1$. Les effectifs aux profondeurs 15 et 16 sont alors imposés par la somme de Kraft.

L'égalité avec la minoration de Catalan est ainsi établie jusqu'à douze feuilles en combinant ce certificat avec le [résultat aux tailles précédentes](QUESTIONS_TERNAIRES_43_20.md). La question asymptotique $q_{\rm ad}(n)=2n+o(n)$ reste ouverte. La restriction des entrées à trois phases intervient dans la minoration.

## Rang Catalan et recherche par masques

Le rang est indexé à partir de zéro, séparément pour chaque nombre de feuilles. Posons $c_m=C_{m-1}$, avec $c_1=1$. Pour un arbre à $n$ feuilles dont la racine sépare $k$ feuilles à gauche, de rang $i$, et $n-k$ à droite, de rang $j$, son rang vaut

$$
\sum_{a=1}^{k-1}c_a c_{n-a} + i c_{n-k} + j.
$$

La taille de chaque bloc est $c_kc_{n-k}$. Ces blocs consécutifs partitionnent les rangs. La division euclidienne dans le bloc restitue les deux rangs fils, d'où la bijection par induction. Le test énumère aussi les formes dans l'ordre inverse des coupures et vérifie l'aller-retour et l'unicité sur les 82 500 arbres de une à douze feuilles. La syntaxe du vérificateur est `x` pour une feuille et `(LR)` pour un nœud. À cinq feuilles, le rang 8 désigne `(((xx)x)(xx))`.

L'entier de chaque ligne du certificat encode en base 3 les onze premières phases, chiffre le plus significatif à gauche et zéros initiaux conservés. La douzième phase vaut 2. Dans la recherche, un bit représente un rang candidat. Pour chaque branche on intersecte avec le masque de réponse, compacte les rangs survivants et élimine les partitions constantes ou identiques à permutation des étiquettes près. La polarité du mot témoin est conservée. Le choix privilégie les deux classes de tailles les plus proches. Les plafonds de branchement et de visites bornent la recherche. L'empreinte SHA-256 du certificat en ASCII avec fins de ligne LF est `a59e4227801bce31db78c6321d97a9ecb50ccdda416af80c7cc1dc063b2e8d8e`.

| Mots essayés | Partitions propres distinctes à la racine | Choix max. par nœud | Plafond de visites | Nœuds de recherche visités | Issue |
|---:|---:|---:|---:|---:|---|
| 18 000 | 6 074 | 48 | 1 100 000 | 1 100 000 | Budget épuisé |
| 177 147 | 44 289 | 96 | 3 000 000 | 2 542 850 | Certificat de profondeur 16 |

La première recherche est conservée comme essai négatif. Elle ne démontre aucune impossibilité. La seconde a essayé tous les mots se terminant par 2 pour constituer la banque initiale. La preuve de la borne supérieure dépend seulement du rejeu du certificat.

## Poids exact d'une rotation de Tamari

Pour un arbre $T$, notons $m(T)=3^{|T|}$ le nombre de mots sur ses feuilles et $e(T)$ le nombre donnant 0. La réflexion des phases $a\mapsto2-a$ donne le même nombre pour la sortie 2. Pour une feuille $x$, $m(x)=3$ et $e(x)=1$. La condition $L(a,b)=0$ équivaut à $b=0$ et $a\ne2$. D'où

$$
e((A B))=(m(A)-e(A))e(B).
$$

**Théorème.** Le nombre $H$ d'entrées ternaires sur lesquelles diffèrent les arbres reliés par une rotation $((A B) C)\to(A (B C))$ se calcule au site de rotation puis le long du chemin à la racine.

| Position de la différence | Nombre de désaccords |
|---|---:|
| Au site de rotation | $2e(A)m(B)e(C)$ |
| Dans le fils gauche, avec frère droit $S$ | multiplier par $e(S)$ |
| Dans le fils droit, avec frère gauche $S$ | multiplier par $m(S)-e(S)$ |

**Preuve.** Sur trois phases, les triplets de désaccord sont `012`, `020`, `022`, `200`, `202` et `210`. Pour chaque valeur fixée de la phase centrale, il y a deux couples de phases extrêmes pour $A,C$. Chacun se réalise de $e(A)e(C)$ façons sur leurs feuilles disjointes. La somme sur les affectations de $B$ donne la première ligne. À toute étape, deux sorties distinctes d'arbres sur un même mot sont $0,1$ ou $1,2$, car toutes deux appartiennent à $\{1,x_{\rm dernier}\}$. Quand ces sorties entrent à gauche, une seule phase du frère droit les distingue, 2 pour $0,1$, 0 pour $1,2$. Quand elles entrent à droite, une seule phase du frère gauche les confond. Les deux autres les distinguent. La symétrie des comptes de 0 et de 2 donne les multiplicateurs annoncés.

**Conséquence pour tout $n\ge3$.** Sur les arêtes de rotation à $n$ feuilles, le minimum vaut **6** et le maximum **$2\cdot3^{n-2}$**. Tous les poids sont divisibles par 6. En effet, $e(T)\ge1$ par l'entrée toute nulle et $e(T)/m(T)\le1/3$ car une sortie nulle exige une dernière feuille nulle. Le poids local est donc au moins 6 et sa proportion est au plus $2/9$. Tout facteur apporté par le contexte est un entier positif au plus égal à la masse du frère. Pour atteindre le minimum, partir de la rotation à trois feuilles et ajouter successivement une feuille comme frère droit, de facteur $e(x)=1$. Pour atteindre le maximum, effectuer la rotation à la racine avec $A=C=x$ et un arbre $B$ quelconque à $n-2$ feuilles.

Le contrôle exhaustif par tables de vérité couvre les 1 728 arêtes de trois à huit feuilles. Le banc calcule aussi la distance minimale dans le graphe non orienté par parcours en largeur pour toutes les paires jusqu'à six feuilles. À quatre feuilles, les deux distances de rotation donnent les distributions suivantes sur les 81 entrées. Entre parenthèses figure le nombre de paires non ordonnées.

| Distance minimale | Nombre de sorties différentes (multiplicité) |
|---:|---|
| 1 | 6 (1), 12 (3), 18 (1) |
| 2 | 12 (1), 16 (1), 18 (1), 24 (1), 30 (1) |

Une même distance de Hamming peut donc provenir de deux distances de rotation différentes.

## Intervalles et greffes

À cinq feuilles, le mot `02022` donne successivement 1, 2 et 1 sur les rangs 8, 7 et 2. Les deux pas sont des rotations croissantes. La classe de réponse 1 exclut le rang 7 situé entre deux de ses éléments. Sur les 243 mots, on a compté chaque couple (mot, réponse présente) une fois, y compris les réponses constantes. Parmi les 357 classes non vides, 293 sont convexes et 221 sont des intervalles. Les candidats sont représentés par leurs masques exacts.

Les greffes *over* $A/B$ et *under* de Loday remplacent respectivement la feuille la plus à gauche de $B$ par $A$, ou celle la plus à droite de $A$ par $B$. Elles servent à produire des arbres de banc. Appliquées aux 42 arbres à six feuilles à gauche et aux 132 arbres à sept feuilles à droite, elles donnent 11 088 rangs distincts à douze feuilles. Les rotations et les greffes suivent les définitions de Jean-Louis Loday, *Arithmetree*, §§1.4–1.5 (prépublication 2001, Journal of Algebra, 2002). Dendriform.jl de chakravala est la référence logicielle proposée. Le code Rust est une implémentation originale qui utilise la bibliothèque standard. [Loday, §§1.4–1.5](https://arxiv.org/pdf/math/0112034#page=5) · [Dendriform.jl](https://github.com/chakravala/Dendriform.jl)

## Reproduction

Depuis la racine du dépôt, avec Rust 1.89.0 et Python 3, compiler puis rejouer le certificat. La dernière commande lance le contrôle Python indépendant.

```sh
rustc --edition=2021 -O verification/reconstruction/verify_tamari.rs -o /tmp/fep-tamari
/tmp/fep-tamari replay 12 16 results/reconstruction/ternary_policy_12.txt
python3 -B verification/reconstruction/verify_ternary_hybrid.py
```

Le mode `geometry` imprime les distributions. Pour régénérer le certificat et comparer ses octets au témoin archivé, utiliser un chemin de sortie distinct.

```sh
/tmp/fep-tamari search 12 16 177147 96 3000000 /tmp/fep-policy-12.txt
cmp results/reconstruction/ternary_policy_12.txt /tmp/fep-policy-12.txt
```
