# FEP — Groupe local cyclique d'ordre trois au module π

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Extension expérimentale à pas unitaire. Prolonge la PR90 sans modifier le noyau normatif ni ses fichiers. D : démonstration ; V : certificat fini exact.

## 1. Énoncé

Sur le registre minimal irrationnel I=Z, alpha=1/pi, écrire T_b(x)=x+u(b-x), où u(d) vaut +1 si 0<frac(d alpha)<1/2, -1 si 1/2<frac(d alpha)<1, et 0 à l'égalité ou à l'antipode. Le mot W applique les translations dans l'ordre suivant (de gauche à droite dans la liste) :

    0, -33, 7, -12, 13, 37, -23, -36, 38, -40, 22, 33,
    -30, 17, -6, 20, 12, 22, -2, 6, 36, -32, -29, -17.

Le certificat exact établit simultanément :

    W^7 = W^4    comme applications sur Z,
    W(-21)=-20, W(-20)=-17, W(-17)=-21.

En conséquence e=W^6, g=W^7, h=W^8 sont distincts et vérifient e^2=e, eg=ge=g, eh=he=h, g^2=h, gh=hg=e, h^2=g. En effet, pour tout n>=4, W^(n+3)=W^n ; réduire les exposants des produits par cette relation. La distinction résulte du cycle explicite. Ainsi {e,g,h} est un groupe local C3 du monoïde. Son neutre e n'est pas l'identité globale : la première translation T_0 est non injective, donc W et toute puissance positive le sont également. Cela établit l'existence d'un groupe d'ordre trois, sans déterminer l'ordre maximal des groupes locaux.

## 2. Principe de certification universelle (D)

Pour une phase initiale t=frac(x alpha), après k lettres, la valeur de l'indice est x+s avec |s|<=k. La décision suivante à cible b dépend de frac((b-s)alpha-t). Ses seules frontières sont frac((b-s)alpha) et frac((b-s)alpha+1/2). Dans les sept répétitions de W il y a 168 lettres ; par conséquent il suffit de prendre toutes les frontières frac(j alpha+h/2), h=0,1, pour -207<=j<=205. Ce sur-ensemble couvre chaque décision possible. Entre deux frontières consécutives, chaque déplacement cumulé est constant par induction sur les lettres. Sur les frontières elles-mêmes il faut traiter les égalités ; les frontières h=1 ne sont pas dans le registre minimal pour alpha irrationnel, puisque (x-j)alpha ne peut être congru à 1/2 modulo 1.

Le calcul utilise l'encadrement strict

    3183098861837906 / 10^16 < 1/pi < 3183098861837907 / 10^16.

Celui-ci est prouvé dans le vérificateur par la formule de Machin pi=16 arctan(1/5)-4 arctan(1/239), avec séries alternées de vingt termes, bornes dirigées entières à l'échelle 10^30 et majoration du reste par le terme suivant. L'identité de Machin découle de la formule d'addition de la tangente et du choix des angles dans (0,pi/2).

Pour chaque frontière, vérifier que le quotient entier avant réduction modulo 1 est identique aux deux bornes de alpha, puis vérifier que l'ordre strict des frontières est identique aux deux extrémités. Puisque les coordonnées ainsi réduites sont affines en alpha, l'ordre reste strict sur tout l'intervalle. Les décisions de chaque lettre, pour les milieux des cellules et pour les frontières appartenant au registre, sont donc exactement celles calculées au représentant rationnel médian. Il ne s'agit pas de faire évoluer un registre rationnel fini : les déplacements s sont des entiers non réduits et les comparaisons portent sur les cellules du cercle continu.

Pour chacune des cellules ouvertes et frontières h=0, le vérificateur compare le déplacement cumulé après quatre et sept répétitions de W. L'égalité des deux entiers implique W^7=W^4 pour chaque x entier. Il vérifie séparément le cycle sur trois indices. Par la stabilité de l'ordre des frontières, le même témoin et la même identité valent pour tout alpha irrationnel dans l'encadrement strict ci-dessus. L'existence de C3 n'est donc pas propre à pi, et vaut aussi pour les modules signés et copies réciproques de pi sous l'unité.

## 3. Résultat exécuté (V)

24 lettres ; 826 frontières calculées et ordonnées ; 826 cellules ouvertes ; 413 frontières appartenant au registre. 1239 comparaisons universelles de W^4 et W^7 ; toutes réussies. Le cycle (-21,-20,-17) a été certifié. Aucun arrondi flottant n'intervient. Le premier candidat issu d'une exploration sur une grille rationnelle grossière n'a pas été retenu ; le présent témoin a été sélectionné puis certifié par la méthode indépendante ci-dessus.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_pi_local_cyclic_three.js

Sources internes : [PR90](https://github.com/Memorithm/FEP/pull/90), [PR89](https://github.com/Memorithm/FEP/pull/89), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md). Choix méthodologique : rechercher un témoin fini puis certifier une identité de transformations globale par partition exacte. La longueur 24 n'est pas revendiquée minimale. Le résultat ne classe pas tous les groupes locaux, ne démontre pas C_n pour n arbitraire et n'est pas une affirmation de priorité bibliographique. Relecture indépendante et qualification distante requises.
