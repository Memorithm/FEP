# FEP — Conducteur minimal d'une collision réelle et séparation sur les puissances premières

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, prolongeant PR78–79. D : démonstration ; V : vérification finie exhaustive ; C : question ouverte. Noyau normatif inchangé.

## 1. Minimum ciblé et comptage des extensions (D/V)

On fixe les deux restrictions A=(-1,+1,+1) et B=(+1,-1,-1) sur 2,3,5 et la parité paire (valeur +1 sur -1). On cherche le plus petit conducteur m admettant les deux restrictions par des caractères primitifs. Nécessairement pgcd(m,30)=1. Ce minimum ciblé ne concerne ni les autres supports ni toutes les restrictions complexes.

Pour tout m premier à 30, soit H_m le sous-groupe de U_m engendré par 2,3,5,-1. Pour un choix A ou B, propager les signes prescrits depuis l'identité le long des arêtes de multiplication par ces quatre générateurs. Si une même unité reçoit deux signes différents, aucune extension n'est possible. Sinon la propagation définit un homomorphisme H_m→{±1}. En effet le graphe orienté atteint tout H_m (les inverses sont des puissances positives), et l'identité de concaténation des mots donne la multiplicativité. Le nombre E_A(m) ou E_B(m) de caractères de U_m satisfaisant la prescription est alors |U_m|/|H_m|, et zéro en cas d'incompatibilité. Preuve d'extension : adjoindre successivement un générateur x au sous-groupe courant H. Si k est le plus petit entier positif tel que x^k∈H, choisir une des k racines complexes de la valeur prescrite sur x^k, puis étendre sur les classes x^jH, 0≤j<k. Il existe exactement k extensions à cette étape, donc le produit des indices vaut l'indice total.

Tout caractère modulo m possède un conducteur unique d|m et provient d'un caractère primitif modulo d. Cela résulte de la décomposition CRT en groupes d'unités de puissances premières : dans chaque chaîne de réductions, prendre le plus petit exposant auquel le caractère descend ; la réduction est surjective. Comme m est premier à 30, les restrictions sont conservées sous ces réductions, y compris au conducteur 1 (où seule la prescription triviale est compatible). Ainsi
    E_X(m)=Σ_(d|m) P_X(d),
    P_X(m)=Σ_(d|m) μ(m/d) E_X(d), X=A,B,
où P_X compte les extensions primitives.

Le certificat exhaustif parcourt les 1093 entiers m≤4097 premiers à 30, y compris m=1, par ordre croissant. Il utilise la propagation sur H_m pour les deux prescriptions, puis l'inversion de Möbius. Aucun m<4097 n'a simultanément P_A(m)>0 et P_B(m)>0 ; à m=4097, P_A=2 et P_B=1. Les 2 050 251 sommets visités et 3325 contributions de Möbius sont calculés en entiers exacts. La minimalité dans ce domaine est donc un résultat de recherche finie exhaustive, appuyé sur le théorème de comptage, non une extrapolation.

## 2. Certificat CRT explicite (D/V)

4097=17·241, deux premiers, avec racines primitives 3 et 7 respectivement. Les logarithmes discrets de 2,3,5 dans ces bases sont respectivement (14,1,5) et (190,182,138). L'ordre des deux groupes est 16 et 240. Les caractères sont
    χ_(a,b)(v)=exp(2πi[a log_3(v mod 17)/16+b log_7(v mod 241)/240]),
sur les unités, zéro ailleurs. Les deux caractères A ont exposants (8,60) et (8,180) ; le caractère B a (8,120). Les trois sont primitifs (composantes non principales) et pairs (a+b pair). L'énumération indépendante des 1793 paires d'exposants non nuls de parité paire confirme exactement ces trois solutions. Les restrictions calculées sur 2,3,5 sont les prescriptions ci-dessus. Donc les signatures normalisées à p=30 sont celles de PR79, notamment S_1=-24 pour les trois caractères, et S_3=-29016 pour les deux A contre -24696 pour B. Les deux A sont localement équivalents, donc restent indiscernables à cette taille même à tous les ordres. La réduction du conducteur de 34081 à 4097 conserve le contre-exemple de PR79.

## 3. Séparation sur un seul premier unitaire, même complexe (D)

Fixer r≥1 entier, p=gu non bloqué au sens de PR78, g sans carré porté par les premiers du conducteur m, u=ℓ^e avec ℓ premier ne divisant pas m et e≥1. La signature, à facteur commun μ(g)g^r près, est
    f(z)=z^(e-1)(z-L), z=χ(ℓ), L=ℓ^r≥2.
On démontre que f est injective sur l'ensemble de toutes les racines de l'unité, même sans fixer leur ordre commun.

Supposons f(z)=f(w). L'égalité des modules donne |z-L|²=|w-L|², donc Re(z)=Re(w). Sur le cercle unité, w=z ou w=z^(-1). Le seul cas à éliminer est w=z^(-1)≠z. Dans ce cas z²≠1 et l'égalité implique
    z^(2e)-1 = L z (z^(2e-2)-1).
Si le membre droit est nul, z^(2e)=z^(2e-2)=1, contradiction avec z²≠1. Sinon prendre les normes dans le corps cyclotomique Q(z), de degré N. La norme d'un entier algébrique non nul est un entier non nul (produit des conjugués, ou déterminant de la multiplication sur une base entière). La norme de z est de module 1 et chaque conjugué de z^(2e)-1 est de module ≤2. Il vient
    L^N ≤ |Norm(z^(2e)-1)| ≤ 2^N.
Ainsi L=2 et toutes les bornes sont des égalités. En particulier |z^(2e)-1|=2, donc z^(2e)=-1. L'équation initiale impose alors |z^(2e-2)-1|=1 ; cette racine de l'unité est exp(±iπ/3). Par quotient, z²=-exp(∓iπ/3) est une racine primitive cubique. Mais z^(2e)=(z²)^e ne peut être -1. Contradiction.

Une seule signature normalisée à n'importe quel ordre r≥1 sépare donc toutes les restrictions locales sur un seul premier unitaire, réelles ou complexes. En particulier r=1 suffit pour les caractères pairs, r=2 pour les impairs. Ce résultat ne distingue pas deux caractères ayant même valeur sur ℓ ; il ne prétend pas identifier le caractère global. Si u=1, il n'y a qu'une classe locale ; si p est bloqué, toutes les signatures s'annulent.

## 4. Renforcement du théorème des trois premiers réels (D)

Pour u porté par exactement trois premiers a<b<c et restrictions locales réelles, PR79 établit que toute collision de module non triviale exige
    (b^r-a^r)(c^r-a^r)=a^(2r)-1,
ou, de manière équivalente,
    (ab)^r+(ac)^r=(bc)^r+1.

Cette égalité peut être satisfaite pour au plus un réel r>0. En effet, si elle vaut à r0>0, les quatre nombres 1,(ab)^r0,(ac)^r0,(bc)^r0 sont strictement croissants et les sommes des deux extrêmes et des deux intérieurs sont égales. Pour r>r0, appliquer la stricte convexité de x↦x^(r/r0) : la somme des puissances des extrêmes est strictement supérieure à celle des intérieurs. Pour 0<r<r0, la stricte concavité inverse l'inégalité. Par conséquent deux ordres positifs distincts quelconques suffisent à séparer les restrictions réelles sur au plus trois premiers unitaires, à condition de respecter la parité du canal observable. Cela vaut aussi pour les caractères impairs, par exemple aux ordres 2 et 4. On ne démontre pas ici l'absence de collision au seul ordre 2 pour trois premiers.

## 5. Contrôles exacts (V)

Le banc certifie le minimum ciblé par 1093 modules, 2 050 251 visites de sommets, 3325 contributions de Möbius, et une énumération CRT indépendante de 1793 exposants pairs. Il vérifie également 11904 identités de non-collision pour des racines primitives d'ordre 3..64, e=1..16, ℓ=2,3,5,7 et r=1..3, par réduction cyclotomique exacte. Tester une racine primitive par ordre suffit pour toutes ses conjuguées. Enfin 18400 contrôles du critère réel sur les 2300 triplets de premiers ≤97 et r=1..8 trouvent 11 collisions à r=1 et aucune aux autres ordres de ce banc ; la non-répétition à deux ordres distincts est démontrée indépendamment au §4. Toutes les assertions ont réussi lors de l'exécution JavaScript. Le banc concerne les signatures normalisées et non tous les états complets FEP.

![Conducteur minimal ciblé et séparation](../figures/FEP_conducteur_minimal.svg)

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_minimal_real_collision.js.

Sources internes : [PR77](https://github.com/Memorithm/FEP/pull/77), [PR78](https://github.com/Memorithm/FEP/pull/78), [PR79](https://github.com/Memorithm/FEP/pull/79). L'extension de caractères, la norme cyclotomique et la convexité sont utilisées comme outils classiques, avec les arguments nécessaires détaillés. Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les axes sur K non entier et π restent inchangés.
