# FEP — Modules non entiers : dynamique de phase à pas unité

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Extension expérimentale, sans modification des lois officielles. D = démonstration ; V = contrôle fini.

## 1. Convention à qualifier

La note sur les modules signés laisse le domaine réel ouvert. Pour K réel non nul, choisir M=|K|, le cercle R/MZ, et conserver le déplacement physique d'une unité dans la direction du plus court arc, nul à l'égalité ou à l'antipode. Ce choix, plutôt qu'un pas écrêté par la distance, prolonge exactement f_K sur les phases entières des modules entiers. Il ne prétend pas prolonger à lui seul les forces entières, les seuils ou les autres lois FEP.

Pour une cible fixe b, écrire x=(a-b)/M modulo 1, dans [0,1), et alpha=frac(1/M). La translation droite est
T(x)=x si x=0 ou 1/2 ; T(x)=x-alpha mod 1 si 0<x<1/2 ; T(x)=x+alpha mod 1 si 1/2<x<1.

Le signe de K ne change pas cette convention. Pour M=p/q rationnel positif réduit, l'orbite additive issue de zéro par pas entier est le groupe de p phases j/p normalisées (j/q physiques), et les déplacements sont ±q modulo p. Cela comprend les modules 0<|K|<1. Deux dénominateurs congrus modulo p donnent exactement la même table normalisée. Un module irrationnel ne possède pas de groupe fini non trivial engendré par le pas : n/M entier pour n non nul impliquerait M rationnel.

## 2. Classification dynamique (D)

Si alpha=0, T est l'identité. Sinon ses seuls points fixes sur le cercle complet sont 0 et 1/2. Posons d=min(alpha,1-alpha)>0.

Tant qu'une trajectoire reste dans le même demi-cercle ouvert, sa coordonnée réelle évolue strictement monotonement par pas de magnitude d : dans un même demi-cercle de longueur 1/2, la seule différence possible entre deux points séparés par ±alpha modulo 1 est celle de magnitude d (sauf alpha=1/2, où aucun tel pas intérieur n'est possible). Le signe est constant tant que le demi-cercle ne change pas. Le nombre de transitions intérieures consécutives est strictement inférieur à 1/(2d). Dès que la trajectoire atteint un point fixe, elle y reste ; dès qu'elle change de demi-cercle ouvert, le signe du pas s'inverse et le pas suivant ramène au point précédent. Ainsi toute trajectoire est sur un cycle de période 1 ou 2 après au plus ceil(1/(2d)) transitions. Aucune hypothèse de rationalité ni de densité n'est nécessaire.

Si 0<alpha<1/2, les points de période exactement 2 sont x dans (0,alpha) ou (1-alpha,1). En effet, pour x dans le demi-cercle inférieur, seul x<alpha entraîne un passage strict dans le demi-cercle opposé ; la réflexion x↦1-x donne l'autre intervalle. Si 1/2<alpha<1, les intervalles sont (1/2-d,1/2) et (1/2,1/2+d), par le même raisonnement, le déplacement effectif étant inversé. Si alpha=1/2, tous les points hors des deux points fixes sont de période 2. Les extrémités exclues peuvent tomber sur un point fixe.

## 3. Dénombrement rationnel (D)

Sur les p phases normalisées, r=q mod p. Si r=0, tout est fixe (en fraction réduite, p=1). Sinon F=1+[p pair]. Chaque cycle non trivial contient exactement un point du demi-cercle inférieur. En comptant les entiers j dans les intervalles ouverts précédents, le nombre de cycles de longueur 2 est :
- 2r<p : r-1 ;
- 2r=p : (p-2)/2 (p=2 en fraction réduite) ;
- 2r>p : p-r-[p pair].

Cette classification n'est pas celle du nombre de parenthésages ou du monoïde entier ; elle porte uniquement sur une cible fixe.

## 4. Axes demandés : sous 1 et voisinage de pi

Pour M=1/n (n entier positif), alpha=0 ; le pas entier est invisible sur le cercle, même lorsque n>=2 et M non entier. Les seuils de changement de régime alpha=1/2 sont M=2/(2n+1), n>=0. Les deux familles s'accumulent en zéro. Le choix du pas unité introduit donc des dégénérescences dans 0<|K|<1 ; elles ne sont pas des propriétés du noyau officiel.

Pour tout M dans (3,4), en particulier pi, alpha=1/M est dans (1/4,1/3), et le temps transitoire est au plus deux transitions. Les cycles non triviaux sont à distance physique strictement inférieure à une unité de la cible. Sur le cercle complet il existe des cycles de période 2 pour pi malgré l'irrationalité ; une période de l'itération à cible fixe ne doit pas être confondue avec la période de la rotation additive. Les approximants 22/7, 333/106 et 355/113 permettent une qualification rationnelle exacte ; ils ne constituent pas une preuve d'une propriété propre à pi.

## 5. Contrôles et limites (V)

Le vérificateur indépendant utilise des entiers exacts et énumère 3044 représentants copremiers p,q avec 1<=q<=p<=100, soit 203085 états, plus neuf exemples. Il vérifie la borne transitoire, les deux-cycles, les points fixes et l'invariance de la table sous q↦q+3p. Résultats locaux : PASS ; 22/7 : 6 cycles de longueur 2, 333/106 : 105, 355/113 : 112. Reproduction : python3 verification/FEP_6.0_niveau1_voies/verify_rational_phase.py.

Limites : pas de qualification du noyau complet, pas de classification du spectre fonctionnel, pas de conclusion sur une singularité spécifique à pi, pas de relecture indépendante ni recherche d'antériorité. La convention de pas reste expérimentale et le PDF normatif est inchangé. Les prochaines comparaisons devront inclure le pas écrêté et les effets des arrondis entiers, sans les confondre avec ce modèle.

Source interne : [extension signée](FEP_niveau1_modules_signes_et_limite.md) ; [loi f_K](FEP_niveau1_antiassociativite_universelle.md).
