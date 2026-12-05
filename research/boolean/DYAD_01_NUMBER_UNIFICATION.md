# FEP × nombres — DYAD-01 : unification dyadique exacte

Nouvel axe non normatif, indépendant de l'exploration finie des ordres cycliques. Par « dyadique », on entend ici une décomposition ou une échelle en puissances entières de deux, et non une identification de FEP avec les entiers 2-adiques. Le Manuel de référence FEP (six pages, chapitres 1, 3, 4, 7 et 8) fixe les états, la cohérence entière, l'écriture sous 1, les échelles et la polarité des nombres premiers/composés. On développe quatre modèles articulés. La notion de polarité numérique est celle du chapitre 8, distincte de celle de l'encodage symbolique du chapitre 4.

## DY1 — Forme normale numérique et polarité sans factorisation (D)

Tout entier N>0 s'écrit de façon unique N=2^e*u avec e=v_2(N)>=0 et u impair positif. Étendre à 1 la polarité du chapitre 8 par le produit vide, égal à +1. Alors

    sigma(N)=(-1)^((u-1)/2).

Preuve : sigma(2)=+1 ; pour chaque premier impair p, le signe défini dans le manuel est le caractère multiplicatif modulo 4 : +1 sur 1, -1 sur 3. Ce caractère est multiplicatif sur les résidus impairs, car 3*3=1 modulo 4. Appliquer à la partie impaire u. Aucun calcul de factorisation n'est requis pour évaluer ce signe.

La paire exacte (e,u) est injective. La multiplication devient (e+f,uv), la multiplication par deux incrémente e et la division exacte par deux le décrémente si e>=1. La même forme normale avec e entier signé représente les rationnels dyadiques strictement positifs Z[1/2]_{>0}. La polarité se prolonge multiplicativement à ceux-ci par le même caractère de u. Ceci ne prolonge pas automatiquement la phase modulo un module pair : deux n'y est pas inversible. Pour un module impair, la phase de 2^e*u est définie par les puissances modulaires inversibles de deux, y compris les exposants négatifs.

Le couple exact (e,u) est un modèle numérique proposé, pas un remplacement de l'état canonique FEP (motif, résilience, phase, polarité). En particulier la multiplication numérique n'est pas le produit d'écho du manuel.

## DY2 — Observateur numérique minimal de phase et polarité (D)

Pour K>=2 fixé, poser M=lcm(K,4). Pour N=2^e*u, définir

    C_K(N)=(e,r), r=u mod M.

Alors

    theta(N)=2^e*r mod K,
    sigma(N)=(-1)^((r-1)/2).

Le modèle est une compression des observables numériques du chapitre 8, pas un encodage injectif de N. Il est exact pour la multiplication, la multiplication/division par deux et l'addition de valuations distinctes :

    C_K(N*N')=(e+f,r*r' mod M).
    C_K(2N)=(e+1,r).
    C_K(N/2)=(e-1,r) si e>=1.
    C_K(N+N')=(e, r+2^(f-e)*r' mod M) si e<f.

La dernière identité vient de la parité impaire de u+2^(f-e)*u'. Les formules se démontrent par arithmétique modulaire entière.

Minimalité dans la classe des codes (e,u mod d) avec d entier fixe : si d est impair, les deux unités 1 et 1+2d ont même résidu modulo d mais des polarités opposées. Si d est pair, 1 et 1+d sont impairs, et l'observation simultanée de leur phase à e=0 et de leur polarité exige K|d et 4|d. Ainsi tout d suffisant est multiple de M. M suffit par les formules. Cela ne prétend pas minimiser la taille d'un encodage quelconque non résiduel.

Obstruction additive : pour v=v_2(M), prendre k>v, u=2^k-1, u'=u+M. Ces deux unités positives impaires ont le même code. Après addition de 1, leurs valuations respectives sont k et v, car 2^k+M=2^v(2^(k-v)+M/2^v), avec une partie entre parenthèses impaire. Aucun opérateur d'addition totale sur ce code ne restitue donc toujours la valuation exacte. L'addition de valuations égales nécessite une information supplémentaire sur la partie impaire. Ce résultat empêche de confondre l'observateur compact avec une arithmétique complète.

Exemple K=8, M=8 : N=12 donne (2,3), phase 4 et polarité -1 ; N'=20 donne (2,5), phase 4 et polarité +1. Leur produit donne (4,7), phase 0, polarité -1. Les nombres 7 et 15 ont le même code mais v_2(7+1)=3, v_2(15+1)=4.

## DY3 — Décomposition des modules et cohérence d'échelle (D)

Écrire K=2^s*m, m impair. La phase de N=2^e*u est déterminée par les deux résidus

    theta_2=2^e*u mod 2^s,
    theta_impair=2^e*u mod m.

La reconstruction est unique modulo K par le théorème chinois des restes (les modules sont premiers entre eux ; le facteur 1 est trivial). La composante dyadique s'annule dès e>=s, alors que la composante impaire conserve la dynamique de multiplication par deux, une permutation modulo m. Le signe est obtenu séparément par u mod 4, y compris lorsque la phase dyadique est nulle. Ceci sépare rigoureusement le niveau de divisibilité et l'orientation impaire, sans supposer la primalité de m. Ce découplage concerne les résidus numériques ; il ne rend pas le générateur de rapprochement circulaire indépendant sur les deux facteurs CRT.

Pour les phases a,b du chapitre 3, l'immersion à échelle n est a->na, b->nb, K->nK. Alors d_(nK)(na,nb)=n*d_K(a,b), et la cohérence entière C_S à résolution S fixe est exactement préservée :

    S-floor(2*S*d_(nK)(na,nb)/(nK))
      = S-floor(2*S*d_K(a,b)/K).

L'interférence signée l'est aussi lorsque les polarités sont conservées. En particulier les immersions successives n=2 forment une hiérarchie dyadique exacte de cohérence. L'immersion est une injection des phases et non une projection par réduction de résidus. Cette identité ne démontre pas la compatibilité des autres composantes du manuel avec une dilatation de S ou des motifs.

## DY4 — Signature dyadique universelle des transformations de phase (D)

Pour K>=3, reprendre le générateur de phase utilisé dans les notes FEP × Boole :

    T_b(x)=x+v_K((b-x) mod K) mod K,
    v_K(d)=+1 si 0<2d<K,
           -1 si K<2d<2K,
            0 si d=0 ou 2d=K.

Un mot W=(b_1,...,b_L) agit par composition dans l'ordre des lettres. Noter F_n(W) la transformation sur C_(nK) obtenue en répétant n fois chaque centre n*b_j, pour tout entier n>=1. Cette construction reprend le changement d'échelle d'A14 (PR #100, non intégrée lors de la création de cette note), avec une preuve autonome ci-dessous.

**Théorème.** Poser D(K)=2 si K pair, 4 si K impair. Une seule table F_D(W), de D*K entrées, détermine exactement F_n(W) pour tout n>=1. Pour deux mots W,V, F_D(W)=F_D(V) si et seulement si F_n(W)=F_n(V) pour tout n>=1. L'échelle D est minimale parmi les facteurs dyadiques 1,2,4,..., pour chaque K>=3.

### Reconstruction

Une lettre dilatée produit un déplacement saturé de longueur un dans les coordonnées normalisées u=x/n, vers un centre entier b : d=(b-u) mod K ; déplacement zéro si d=0 ou 2d=K, +min(1,d) si 0<2d<K, -min(1,K-d) sinon. La distance est un multiple de 1/n, de sorte que cette formule correspond exactement aux n pas unitaires. Chaque point de coordonnée a+r/n garde sa fraction r/n ou est absorbé sur la grille entière, qui demeure invariante. Les seuils de la règle sont entiers, à l'exception de K/2 si K est impair. À partie entière a fixée, la dynamique de la partie entière et le choix d'une absorption dépendent donc seulement du type de la fraction : zéro ; non nulle si K pair ; basse, médiane, haute si K impair. Cette assertion est préservée par composition, car une fraction non nulle ne change pas de type tant qu'elle subsiste.

Pour x=n*a+r, 0<=r<n, choisir t=0 si r=0 ; sinon t=1 pour K pair, et pour K impair choisir t=1,2,3 selon que 2r<n, 2r=n ou 2r>n. Lire

    y=F_D(W)(D*a+t)=D*b+k, avec 0<=k<D.

Alors k appartient à {0,t} et

    F_n(W)(x)=n*b+(r si k=t et t!=0, sinon 0).

Ainsi D=4 contient simultanément les fractions 1/4, 1/2, 3/4, et D=2 contient 1/2, qui représente l'unique type non nul pair. La lecture est un calcul entier et une seule consultation de la table. Le théorème d'égalité en découle, dans les deux sens. La signature est compositionnelle : F_D(WV)=F_D(V) o F_D(W) en convention d'application de W puis V. Elle définit un quotient fini exact du monoïde libre des mots pour toutes les dilatations ; elle n'est pas un code injectif des mots.

### Minimalité

Pour K=2m pair (m>=2), les mots de centre zéro répété m-1 et m fois sont égaux sur C_K : tous les points hors antipode ont une distance au centre <=m-1 et sont absorbés, l'antipode reste fixe. Sur C_(2K), le premier mot dilaté fait 2m-2 pas et ne peut absorber le point de distance 2m-1, tandis que le second l'absorbe. Ils ont donc même F_1 mais F_2 distincts.

Pour K=2m+1 impair (m>=1), les mots de centre zéro répété m et m+1 fois ont même F_2 : le module 4m+2 a une distance maximale non antipodale 2m et un antipode fixe. Sur C_(4K), la distance non antipodale 4m+1 exige plus que les 4m pas du premier mot, mais est absorbée par le second. Ils ont même F_2 mais F_4 distincts. L'égalité sur F_2 implique déjà l'égalité sur la sous-grille F_1. Aucun facteur dyadique plus petit ne suffit. Cela ne constitue pas une borne minimale sur le nombre de bits d'une compression arbitraire. □

Conséquence : toutes les observations de rang, de cycles, de profondeur et de localité des mots dilatés se ramènent à la table dyadique unique, aux multiplicités des types et à la grille absorbante. Il ne faut pas en déduire que les minima sur tous les mots à module nK sont obtenus par dilatation : cette affirmation n'est pas démontrée.

## Vérification et portée

Source de départ : Manuel de référence FEP, §1.2, §3.1, §7.1, §8.1. Les quatre modèles et leurs obstructions sont des prolongements de recherche (D), non des définitions normatives du manuel. Le certificat vérifie indépendamment la polarité par factorisation d'entiers 1..4096 ; les formules numériques sur K=2..80 et N=1..256 ; les obstructions additives pour chacun de ces modules ; la minimalité résiduelle pour tous les candidats inférieurs à M ; les reconstructions CRT et les cohérences à S=1000. Il vérifie la signature pour tous les mots de longueur 0..3, K=3..8, aux échelles 1..8, par rejeu direct sur le module dilaté, et les contre-exemples minimaux pour K=3..101.

Résultat PASS_EXACT : 4096 polarités, 20224 observations numériques, 202240 produits, 10112 divisions dyadiques, 123240 additions de valuations différentes, 79 obstructions additives, 8757 contrôles de minimalité du module résiduel, 20224 reconstructions CRT, 2108 cohérences, 1525 mots, 12200 dilatations, 369864 images individuelles comparées, 99 contrôles de minimalité dyadique. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_dyadic_number_unification.js. Certificat : results/boolean/dyadic_number_unification.json.

Prochain axe : concevoir des modèles complémentaires pour l'addition à valuation égale (flux de retenues / précision adaptative), l'écho et la friction entiers, l'intrication de deux phases, ainsi que l'extension aux modules non entiers. Ce sont des objectifs, pas des résultats acquis. La présente preuve n'unifie pas toutes les lois FEP, ne résout pas le déficit de localité à l'ordre cinq, et ne démontre aucune nouveauté bibliographique. Aucun changement de la spécification normative ni transfert logiciel externe. Branche indépendante de la PR #100/#102, créée au SHA de main 1bff178098e620ce4061ee6a35d8f4626607babe ; la PR #100 avait divergé de main (8 commits manquants) lors du contrôle, aucune fusion forcée.
