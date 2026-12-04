# FEP — Distance optimale de synchronisation irrationnelle et groupes locaux

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Extension expérimentale à pas unitaire, dans la continuité de la PR89 (encore ouverte à la rédaction). D = preuve ; V = vérification finie. Noyau normatif inchangé.

## 1. Distance minimale de fusion (D)

Pour alpha=frac(1/|K|) irrationnel, le registre minimal est Z. On note T_b(x)=x+u(b-x), u(j)=signe(sin(2 pi j alpha)), avec u(0)=0. L(d) est la longueur minimale d'un mot de translations envoyant 0 et d vers une même phase, d entier positif. La covariance et la réflexion rendent ce choix de représentants sans perte de généralité.

En régime attractif (alpha<1/2), poser N=1. En régime répulsif (alpha>1/2), poser

    delta=min(1-alpha, alpha-1/2),
    N=2 floor((1/(2 delta)+1)/2)+1.

Alors N est le premier indice impair positif j tel que u(j)=+1 et

    L(d)=ceil(d/2)+[d impair et d<N].

Preuve. Chaque translation modifie la distance absolue d'au plus 2. Pour d>=2, la densité de frac(b alpha) permet de réaliser un pas de contraction de deux indices : si v=frac(d alpha), choisir la phase de b dans (max(0,v-1/2),min(1/2,v)), intervalle ouvert non vide. Les deux directions sont +1 et -1. Pour d pair, itérer ce pas jusqu'à zéro, ce qui atteint la borne d/2.

Pour un d impair, une contraction d'une unité est possible exactement lorsque u(d)=+1 : puisque alpha est irrationnel, une seule direction nulle exige b=0 ou b=d, et ces deux choix produisent la différence d-u(d). Les autres cibles donnent un changement signé de 0 ou +/-2. A d=1, une contraction de deux indices ne fait qu'échanger les points (distance inchangée). Ainsi, si un indice impair j<=d a u(j)=+1, on peut réduire d par pas de deux jusqu'à j, effectuer une contraction d'une unité, puis des pas de deux jusqu'à zéro. Ce mot atteint ceil(d/2).

Inversement, un mot de longueur ceil(d/2) pour d impair doit, par le bilan de distance, contenir exactement une réduction d'une unité et toutes les autres de deux unités. Une telle réduction doit partir d'un indice impair <=d avec u positif. En son absence, u(d)=-1 : choisir b=0 pour accroître la distance d'une unité, puis réduire cette distance paire par pas de deux. On obtient ceil(d/2)+1, ce qui est optimal.

Pour déterminer N, dans le régime attractif u(1)=+1. Dans le régime répulsif, pour j impair, u(j)=-signe(sin(2 pi j delta)). En effet alpha=1-beta avec beta=1-alpha, et sin(2 pi j(1/2-beta))=sin(2 pi j beta) pour j impair. On a 0<delta<1/4 (irrationalité). Le premier j impair strictement supérieur à 1/(2 delta) vérifie 1/2<j delta<1/2+2 delta<1 ; les impairs précédents ont j delta<1/2. Les égalités sont exclues par irrationalité. Ce premier j est exactement N ci-dessus.

## 2. Conséquences (D)

A pi, alpha=1/pi<1/2, L(d)=ceil(d/2) pour chaque d, de même pour tous les modules irrationnels dans (3,4), leurs opposés et leurs copies réciproques. Le retard en régime répulsif ne concerne que les distances impaires strictement inférieures à N. Le seuil N diverge lorsque alpha tend vers 1/2 par valeurs supérieures ou vers 1 par valeurs inférieures. La borne porte sur le nombre de translations, sans borne sur la taille des indices des cibles.

Pour un pas optimal de contraction de deux indices, l'intervalle de cibles admissibles ci-dessus a longueur min(v,1-v), où v=frac(d alpha). Il donne la mesure exacte de ces cibles sur le cercle normalisé, pour d>=2. Cette mesure peut être arbitrairement faible pour d variable (densité), même si la longueur optimale du mot reste connue. La mesure n'est pas une distribution uniforme sur Z.

## 3. Existence d'un groupe local non trivial sur Z (D)

Fixer une cible b. La dynamique à cible fixe a exclusivement des cycles de période 1 ou 2, avec une borne uniforme de transitoire ceil(1/(2 min(alpha,1-alpha))) (note sur les modules non entiers à pas unité). Le voisinage ouvert du centre attractif de largeur min(alpha,1-alpha) contient une infinité de points du registre dense, dont des points de période exactement 2. Choisir un entier pair E supérieur ou égal à la borne uniforme. Alors

    e=T_b^E, g=T_b^(E+1),
    e^2=e, eg=ge=g, g^2=e, g!=e.

Ainsi {e,g} est un groupe local isomorphe à C2, avec un neutre idempotent e distinct de l'identité globale (T_b est non injective). Il agit sur une image infinie ; ce n'est pas un groupe de permutations du registre entier. Cette construction vaut pour tout module irrationnel, dont pi. Elle ne classe pas tous les groupes locaux.

## 4. Vérification indépendante (V)

Pour chacun des 1008 représentants rationnels q/1009, 1<=q<=1008, on construit le graphe de distances 0..132 associé à un paramètre irrationnel voisin. Aucune frontière d'égalité ou d'antipode n'est atteinte pour ces distances non nulles. Pour chaque distance, les quatre coupures 0,1/2,v,v+1/2 mod 1 divisent le cercle des cibles ; tester un milieu de chaque intervalle ouvert et les deux cibles réellement fixes 0,v donne exactement les transitions réalisables sur un registre irrationnel de même cellule locale. Le graphe inverse calcule les plus courtes distances à zéro sans la stratégie analytique. Le domaine élargi couvre tout chemin plus court que la borne ceil(d/2)+1 pour d<=64, par déplacement <=2 par étape.

Les représentants sont des échantillons de cellules locales, pas des simulations d'un registre rationnel fini, ni une couverture de tous les irrationnels. Résultat dans le moteur JavaScript : 1008 profils, 64512 distances optimales comparées, 795312 arêtes, 1008 seuils testés dans la fenêtre, 2220 retards supplémentaires, zéro échec. La proposition de groupe local est démontrée analytiquement ; elle n'est pas testée par ce banc.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_irrational_pair_delay.js

Sources internes : [PR89](https://github.com/Memorithm/FEP/pull/89), [dynamique à pas unité](FEP_niveau1_modules_non_entiers_pas_unite.md), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md). La densité et les groupes cycliques sont classiques. Antériorité bibliographique spécifique non établie. Relecture indépendante et qualification distante requises. Choix de méthode : optimisation de la fusion à deux phases avant classification générale des groupes locaux ; aucun changement du noyau ou du PDF.
