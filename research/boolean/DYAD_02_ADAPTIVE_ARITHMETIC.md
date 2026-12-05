# FEP-DYAD 02 — Arithmétique adaptative et raffinement exact de résolution

Note de recherche non normative prolongeant [DYAD-01](DYAD_01_NUMBER_UNIFICATION.md). Source de départ : Manuel de référence FEP, chapitres 1, 2, 3 et 8. DY5 traite l'addition numérique des entiers ; DY6 traite le raffinement dyadique des quotients et de la racine carrée entière. Les applications DY6a–d concernent la friction, l'écho, la cohérence et l'intrication. Les lois numériques proposées ne remplacent pas l'assemblage symbolique du manuel. La valuation dyadique n'est pas assimilée au niveau hiérarchique e du chapitre 7.

## 1. DY5 — Observateur numérique à précision adaptative (D)

Écrire K=2^s*m, m impair positif, et N=2^e*u avec u impair positif. Pour p>=2, définir le code

    A_(m,p)(N)=(e, u mod 2^p, u mod m).

Les deux résidus déterminent u modulo 2^p*m par le théorème chinois des restes. Le facteur m=1 ne demande aucune information. La polarité du chapitre 8 est le caractère de la partie impaire modulo 4 (DY1). La phase N mod K est déterminée par les deux résidus N mod 2^s et N mod m. Pour une valuation e donnée, la précision suffisante pour ces deux observables est

    p_e=max(2,s-e).

En effet, si e>=s, la composante modulo 2^s est nulle ; sinon il suffit de connaître u modulo 2^(s-e). Le seuil 2 préserve la polarité. Dans cette classe de codes, le seuil est minimal : si p<s-e, modifier u par 2^p*m (pour p>=1) change la composante de phase modulo 2^s ; si p<2, deux parties impaires congrues modulo m et modulo 2 mais de polarités opposées existent (écart 2m). L'exposant e est supposé connu exactement, et la partie impaire modulo m est disponible séparément.

Cette représentation ne suppose pas de disposer d'emblée de tous les bits de u. On considère un oracle de préfixes binaires de poids faible : une consultation de précision p révèle u modulo 2^p. La parité impaire est connue a priori. Le coût étudié est la précision nécessaire, non le temps CPU ni le nombre de consultations. Le certificat utilise des entiers BigInt explicites comme oracle simulé et comme référence ; il ne s'agit pas encore d'une bibliothèque de stockage ou d'une implémentation d'oracle externe.

### 1.1. Addition de valuations différentes (D)

Pour N=2^e*u et N'=2^f*v, e<f, poser d=f-e>=1. Alors

    N+N'=2^e*(u+2^d*v),

et la partie entre parenthèses est impaire. À précision de sortie p>=2, il suffit donc de connaître

    u mod 2^p,
    v mod 2^max(1,p-d).

La deuxième précision peut se ramener à la seule parité déjà connue si p-d<=1. Le résidu impair du résultat modulo m vaut (u+2^d*v) mod m, obtenu par exponentiation modulaire sans développer 2^d. Pour la composante binaire, le terme de v est nul modulo 2^p si d>=p. La valuation du résultat vaut exactement e.

Ces précisions sont minimales dans le modèle des préfixes de poids faible : modifier u de 2^(p-1)*m conserve sa partie impaire modulo m et son préfixe de p-1 bits, mais change le bit p-1 du résultat, sans modifier la valuation. Si p-d>=2, modifier v de 2^(p-d-1)*m a exactement le même effet. Lorsque p-d<=1, aucune information supplémentaire sur v au-delà de sa parité connue n'est nécessaire. Cette minimalité ne présuppose pas de borne supérieure connue sur les valeurs des opérandes.

### 1.2. Addition de valuations égales : loi de propagation des retenues (D)

Si e=f, poser

    t=v_2(u+v)>=1,
    w=(u+v)/2^t, impair.

Alors N+N'=2^(e+t)*w. Noter u_i,v_i les bits de poids 2^i des deux parties impaires. Comme u_0=v_0=1, une retenue de un est produite au bit zéro. Tant que les bits suivants sont opposés, la somme de ces deux bits et de la retenue vaut deux : le bit de sortie est zéro et la retenue persiste. Au premier indice i>=1 où les deux bits sont égaux, cette somme est un ou trois, donc le bit de sortie est un. Il en résulte l'identité

    t=min{i>=1 : u_i=v_i}.

L'indice existe puisque les deux entiers positifs ont des développements binaires finis et des bits de poids élevé nuls. Une lecture successive des bits détermine t, sans calculer d'abord la somme entière. En présence de zéros initiaux de l'autre représentation, c'est bien la partie impaire qui est lue, pas les bits du nombre avant normalisation.

### 1.3. Théorème de précision minimale (D)

Pour produire le résultat normalisé à précision p>=2, la quantité exacte nécessaire de chaque partie impaire, dans le pire cas compatible avec la lecture, est

    p+t bits de poids faible.

Suffisance : les préfixes modulo 2^(p+t) déterminent la somme modulo 2^(p+t), puis la division exacte par 2^t donne

    w mod 2^p
      = (( (u mod 2^(p+t)) + (v mod 2^(p+t)) ) mod 2^(p+t)) / 2^t.

Le résidu modulo m s'obtient indépendamment :

    w mod m = (u+v) * (2^(-1) mod m)^t mod m.

Deux est inversible modulo m impair ; m=1 est trivial. La valuation de la somme est e+t. L'algorithme lit d'abord jusqu'au premier bit égal, puis complète les préfixes jusqu'à p+t. Aucune borne fixe sur t n'est nécessaire pour l'addition de deux entiers positifs.

Nécessité : si le préfixe de u est connu seulement modulo 2^(p+t-1), remplacer u par

    u'=u+2^(p+t-1)*m.

Le préfixe connu et u mod m sont inchangés, ainsi que l'imparité de u. Puisque p>=2, le terme ajouté est divisible par 2^(t+1) ; la valuation t de u'+v reste la même. La partie impaire de la somme normalisée diffère cependant de w de 2^(p-1)*m, donc son bit p-1 est inversé modulo 2^p. Le même argument s'applique à v. Ainsi aucun algorithme exact fondé uniquement sur ces préfixes et les résidus modulo m ne peut certifier le résultat normalisé sans atteindre la précision p+t des deux parties impaires. Cela vaut même si t est fourni à l'avance. La preuve porte sur l'absence de borne supérieure connue sur les entrées ; un oracle qui révèle aussi leur longueur ou leur valeur peut apporter d'autres informations. □

Pour ne restituer que les observables phase et polarité au module K, choisir après détermination de t

    p=max(2,s-e-t).

La précision totale nécessaire dans le cas de valuations égales est donc

    t+max(2,s-e-t) = max(t+2,s-e).

Le nombre de bits additionnels dû à la normalisation peut croître sans borne. Par exemple u=2^t-1 et v=1 produisent une remontée de valuation exactement t.

Exemple : au module K=8, prendre N=2000=2^4*125 et N'=48=2^4*3. La somme des parties impaires vaut 128, donc t=7 et N+N'=2^11=2048. Pour restituer la polarité et la phase, p=2 suffit à la sortie ; la borne de lecture est p+t=9 bits de poids faible des parties impaires (en supposant seulement l'accès aux préfixes, sans borne de longueur). La phase du résultat est zéro et sa polarité est +1.

### 1.4. Théorème d'impossibilité d'un quotient additif fidèle à la polarité (D)

Il n'existe pas de compression non injective de tous les entiers positifs qui permette simultanément une addition totale exacte sur le code et la restitution de la polarité numérique FEP. Cette obstruction est plus forte que l'impossibilité à module résiduel fixe de DY2.

Soient x<y deux entiers positifs et d=y-x=2^v*u avec u impair. Choisir h=1 ou 3 tel que sigma(h)=-sigma(d). Choisir ensuite un entier n>=v+2 assez grand pour que a=h*2^n>=x. La translation z=a-x est non négative. On a

    sigma(x+z)=sigma(a)=sigma(h)=-sigma(d),
    y+z = 2^v*(u+h*2^(n-v)).

La partie entre parenthèses est impaire et congrue à u modulo 4. Donc sigma(y+z)=sigma(d), opposé au signe de x+z.

Ainsi deux entiers positifs distincts peuvent toujours être distingués par une même translation additive, observée seulement par la polarité. Si leurs codes étaient égaux, la compatibilité du code avec l'addition imposerait des codes égaux après addition de z (si z=0, les polarités initiales suffisent). Contradiction. □

Corollaire : aucun ensemble fini d'états ne peut représenter exactement cette polarité tout en étant un quotient additif de l'ensemble des entiers positifs. Le recours à une représentation injective, à une précision adaptative ou à une approximation explicitement qualifiée n'est donc pas un simple choix d'optimisation. Ce résultat ne contredit pas la finitude de l'espace canonique FEP : l'addition numérique et l'assemblage symbolique avec friction sont des opérations différentes.

## 2. DY6 — Moteur de raffinement dyadique exact (D)

Le manuel utilise des quotients entiers pour la friction (§2.1), l'écho (§2.2), la cohérence (§3.1) et la racine carrée entière pour l'intrication (§3.2). Ces opérations peuvent partager une représentation à reste, au lieu de perdre irréversiblement l'information au premier arrondi.

### 2.1. Quotient et reste

Soient N>=0, D>0 deux entiers. À la résolution j>=0, définir Q_j=floor(2^j*N/D) et R_j=2^j*N-D*Q_j. Alors 0<=R_j<D. Pour passer à la résolution suivante, calculer

    b_j=floor(2*R_j/D), dans {0,1},
    Q_(j+1)=2*Q_j+b_j,
    R_(j+1)=2*R_j-b_j*D.

L'identité résulte de la division euclidienne de 2^(j+1)*N. Le reste reste dans [0,D-1]. Par induction, pour n=2^j et Q_0=floor(N/D), R_0=N mod D,

    Q_j=n*Q_0+floor(n*R_0/D).

Chaque raffinement ajoute un bit exact. Les j bits additionnels représentent précisément l'information perdue par la troncature initiale. Conserver le reste permet de raffiner sans relire le numérateur original ; conserver seulement le quotient ne suffit pas en général.

### 2.2. Racine carrée entière

Pour un entier N>=0, poser Q_j=isqrt(4^j*N), R_j=4^j*N-Q_j^2. Alors 0<=R_j<2*Q_j+1. Puisque la racine réelle double à chaque niveau, Q_(j+1) est 2*Q_j ou 2*Q_j+1. Le test exact est

    b_j=1 si 4*R_j>=4*Q_j+1, sinon 0,
    Q_(j+1)=2*Q_j+b_j,
    R_(j+1)=4*R_j-b_j*(4*Q_j+1).

La première condition équivaut à (2*Q_j+1)^2<=4^(j+1)*N. La mise à jour du reste vient de l'identité b_j^2=b_j. L'invariant de reste est conservé par la définition de la racine entière. La récurrence ne demande ni flottant, ni approximation de racine à chaque niveau.

Les deux mécanismes s'expriment donc par un registre (Q,R), un test exact et l'ajout d'un bit au quotient. Ils ne constituent pas une identification du quotient et de la racine carrée : les invariants de reste et les tests diffèrent.

## 3. Applications aux lois du manuel (D, sous hypothèses de raffinement)

On fixe les motifs, L et les phases (ou l'on immerge simultanément les phases et K comme dans DY3). La résolution S est remplacée par nS, n=2^j ; les résiliences d'entrée sont remplacées par n*rho_a, n*rho_b. Les polarités sont inchangées. Ce choix de raffinement est une proposition de recherche. Le manuel ne définit pas toutes les règles de changement de résolution S. On distingue les résultats ci-dessous de l'invariance de cohérence à S fixe de DY3.

### DY6a — Friction et assemblage (§2.1)

Pour la friction linéaire par défaut, noter ell=|ma mb| (0<=ell<=2L), phi=floor(S*ell/(2L)), r=(S*ell) mod (2L). Le min avec S est redondant sur ce domaine. La friction à résolution nS vaut exactement

    phi_n=n*phi+floor(n*r/(2L)).

Noter F=clamp_(0,S)(rho_a+rho_b-phi) et F_n la résilience de l'assemblage raffiné. Alors

    F_n=clamp_(0,nS)(n*(rho_a+rho_b-phi)-floor(n*r/(2L))).

Comme clamp est croissante, 1-lipschitzienne et compatible avec la multiplication entière positive,

    0<=n*F-F_n<=n-1,
    ceil(F_n/n)=F.

Le raffinement de la friction peut donc réduire la résilience d'assemblage par rapport à la simple multiplication de l'état grossier. Il ne faut pas ignorer cette différence lorsque le premier arrondi était non exact. Le résultat ne généralise pas automatiquement à une friction arbitraire dépendante des motifs.

### DY6b — Écho (§2.2 et §8.2)

On suppose que le facteur d'accord alpha est multiplié par n, de sorte que alpha/S reste constant, avec motifs, phases et autres conditions de sélection inchangés. Cette hypothèse est explicite : elle n'est pas imposée par les valeurs par défaut du manuel, données notamment pour S=1000.

Poser Q=floor(rho_a*rho_b*alpha/S^2), R=(rho_a*rho_b*alpha) mod S^2, E=clamp_(0,S)(Q). Si E_n désigne la résilience à résolution nS,

    E_n=clamp_(0,nS)(n*Q+floor(n*R/S^2)),
    0<=E_n-n*E<=n-1,
    floor(E_n/n)=E.

La mise à l'échelle de alpha est nécessaire à cette formule : le produit des trois registres est multiplié par n^3 et le dénominateur par n^2. Cette application est conditionnelle à la règle de changement de résolution choisie ; elle ne prétend pas déterminer la totalité des facteurs d'accord, notamment les cas non spécifiés au chapitre 2.

### DY6c — Cohérence (§3.1)

Soit d la distance circulaire des deux phases et C=S-floor(2*S*d/K). Cette expression est déjà dans [0,S], donc le clamp est redondant. Noter R=(2*S*d) mod K. À résolution nS,

    C_n=n*C-floor(n*R/K),
    0<=n*C-C_n<=n-1,
    ceil(C_n/n)=C.

Si K et les phases sont aussi multipliés par n, la fraction d/K ne change pas ; la même identité s'applique. L'interférence signée multiplie C_n par la polarité couplée, inchangée. La direction de l'arrondi doit donc tenir compte du signe si l'on projette directement l'interférence signée.

### DY6d — Intrication (§3.2)

Poser P=rho_a*rho_b, J=isqrt(P). La résilience du couple intriqué à résolution nS est J_n=isqrt(n^2*P). La récurrence du §2.2 restitue exactement cette valeur et son reste. Puisque J<=sqrt(P)<J+1,

    0<=J_n-n*J<=n-1,
    floor(J_n/n)=J.

Les deux phases du couple ordonné ne sont pas écrasées par cette représentation. Les motifs et les polarités restent ceux de la loi du manuel.

### 3.1. Théorème de projection dirigée (D)

Pour chacune des quatre applications, l'erreur relative à la simple mise à l'échelle est strictement inférieure à une unité de l'ancienne résolution :

    |Raffine/n - Grossier| < 1.

La projection exacte vers la résilience ou l'indice grossier nécessite un arrondi dirigé : plafond pour assemblage avec friction et cohérence, plancher pour écho et intrication. Le signe et la source du reste expliquent cette différence. On dispose ainsi d'un noyau commun de raffinement entier sans imposer une loi d'assemblage unique aux quatre opérations.

La borne ne concerne qu'une application des lois aux entrées dilatées exactement ; elle ne constitue pas un contrôle d'accumulation des erreurs sous des compositions arbitraires de lois FEP. Ces compositions, les motifs, le registre d'échelle du chapitre 7, les modules non entiers et la résolution de l'effacement factoriel restent des axes distincts.

## 4. Vérification

Rejeu : node verification/boolean/verify_dyadic_adaptive_arithmetic.js. Certificat : results/boolean/dyadic_adaptive_arithmetic.json.

Le vérificateur utilise exclusivement l'arithmétique entière BigInt pour les valeurs numériques. Il compare le résultat de l'addition adaptative à la normalisation indépendante de la somme entière, pour x,y=1..128, p=2,3,5,8, m=1,3,5,9,15. Il construit les alternatives indistinguables prouvant la nécessité des préfixes et contrôle la séparation par translation pour chaque paire distincte de 1..128. Il rejoue des retenues allant jusqu'à 4096 bits. Les observations phase/polarité sont comparées aux résidus de la somme exacte sur onze modules. Le calcul de la racine carrée de référence utilise une recherche dichotomique indépendante de la récurrence.

Résultat PASS_EXACT :

* 327680 additions (109240 à valuation égale, 218440 distincte), 566010 contrôles de nécessité de précision, 180224 observations modulaires, 8128 séparations additives, 12 retenues longues jusqu'à 4096 bits ;
* 33024 raffinements de quotients, 8200 raffinements de racines, 18000 contrôles de friction, 2880 d'écho, 26088 de cohérence et 480 d'intrication.

Zéro assertion échouée. Les vérifications finies corroborent les preuves D ; elles ne sont pas leur justification universelle. Les tests de lois FEP sont réalisés dans les hypothèses de changement de résolution explicitées au §3. La méthode de préfixes adaptatifs et de raffinement à reste est proposée comme noyau réutilisable ; aucune intégration externe n'est réalisée ici. Aucun résultat de performance, aucun résultat sur l'originalité bibliographique, ni unification de toutes les lois FEP ne sont revendiqués. Le référentiel normatif est inchangé ; relecture indépendante requise.
