# FEP — Dynamique exacte de l'écho à entrée fixe

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1. Source normative : manuel 6.0, chapitres 1, 3 et 8.1, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Coefficients du profil de référence, paramètres entiers admissibles B,L,K,S. Aucune modification de loi, aucune hypothèse de saturation. Suite du laboratoire des états complets (PR51).

## Théorème (D, à relire indépendamment)

Fixer b=(v,r_b,theta_b,sigma_b,h_b) et T(x)=x⊗b. Noter

d = lcm(K/gcd(K,theta_b), ord(sigma_b)),

où ord(+1)=1, ord(-1)=2 et gcd(K,0)=K.

Toute trajectoire de T atteint un cycle de période minimale exactement d après au plus 1+Sd applications. Lorsque le mot décoré initial est déjà fixé par l'écho droit, la borne est Sd. Les périodes réalisées lorsque b varie sont exactement les diviseurs de lcm(K,2).

### Démonstration

Le théorème 8.1 du manuel établit que la composante décorée de l'écho est une bande régulière à gauche. Ainsi (w⋆v)⋆v=w⋆v. Après une application de T, le motif et toutes ses forces sont stationnaires. Cela résulte aussi directement de la règle des occurrences ordinales : chaque multiplicité est tronquée au minimum, chaque force est tronquée au minimum correspondant, et l'ordre du mot résident est conservé. Ne pas confondre ce mot commun avec une sous-suite du mot entrant : l'ordre peut différer.

La phase et la polarité évoluent par translation dans le groupe Z/K × {+1,-1}. Leur période minimale est exactement d, indépendamment de l'état initial. Pour le motif stationnaire w, le nombre de couples appariés c=|w| et la LCS ell=LCS(w,v) sont constants ; Q=(c+ell)/(|w|+|v|) si le dénominateur est positif, zéro sinon. Il faut conserver ell, qui peut être strictement inférieure à |w|.

Pour une position j du cycle de phase/polarité, définir lambda_j=(r_b/S) A_j, avec A_j calculé exactement par le chapitre 3. La résilience suit f_j(r)=min(S,floor(lambda_j r)), une application croissante au sens large de la chaîne {0,...,S}. Après d pas, la résilience revient par G=f_(d-1)∘...∘f_0, également croissante au sens large. Si G(r)≥r, les itérés sont non décroissants ; si G(r)≤r, ils sont non croissants. Chaque pas strict change l'entier d'au moins une unité, donc un point fixe de G est atteint en au plus S itérations. Une fois G(r)=r, l'état entier revient après d pas. Aucune période plus petite n'est possible car la projection phase/polarité exige un multiple de d. Toute trajectoire atteint donc un cycle de période minimale d. Aucun cycle supplémentaire de résilience n'est possible sur une chaîne finie par une application monotone.

Le groupe est de période maximale lcm(K,2) et tous ses diviseurs sont des ordres d'éléments (le groupe contient un élément d'ordre maximal). Chaque entrée de phase/polarité donnée possède au moins un cycle, par exemple avec motif vide et résilience nulle ; la totalité du spectre annoncé est réalisée. □

## Critère exact d'appartenance à un cycle (D)

Un état est périodique si et seulement si son mot décoré est fixé par l'écho droit et si G(r)=r, où G est calculé à partir de sa phase et de sa polarité. La première condition est nécessaire car la composante décorée est idempotente après un pas ; la seconde est nécessaire par le théorème et suffisante avec la première. Pour une entrée b fixée, le nombre de cycles est le nombre d'états satisfaisant ces deux conditions divisé par d. Ce critère ramène le calcul de cycles à une réduction scalaire entière, sans exploration de toutes les trajectoires.

## Régimes de résilience (D)

Poser Lambda=produit_j lambda_j, calculé sur un tour. Comme chaque arrondi et chaque saturation ne peuvent qu'abaisser la valeur par rapport au produit non arrondi, G(r)≤Lambda r. Si Lambda<1, alors G(r)<r pour tout r>0 ; le seul point fixe du retour est 0, atteint en au plus S tours. Lambda≥1 est une condition nécessaire, non suffisante, à une résilience positive périodique : les planchers et saturations peuvent empêcher le retour positif.

Une condition uniforme simple : si r_b<10S/11, alors chaque lambda_j<1 (A≤11/10, manuel §3), donc la résilience atteint zéro en au plus S applications, sans attendre un tour. À égalité, la conclusion stricte n'est pas garantie. La phase/polarité peut rester périodique lorsque la résilience est nulle : distinguer cycle d'état et maintien d'information positive.

Au profil de référence, prendre a=("0",1000,0,+1,(1000)).
- Avec b=("0",1000,0,-1,(1000)), la polarité alterne et la résilience passe 1000→900→990. Sur tout tour, les multiplicateurs sont 0.9 puis 1.1 ; Lambda=0.99<1. Il n'existe pas de cycle de résilience positive pour ce motif et cette orbite.
- Avec b=("0",1000,4,+1,(1000)), le tour alterne phases 0 et 4, les gains sont 1 puis 1.1, et la résilience reste 1000 par saturation. Le cycle minimal est 2, avec résilience positive. L'interférence antipodale est zéro, non négative.

Ces deux exemples séparent clairement périodicité et persistance de la résilience.

## Qualification V

Le vérificateur compare les graphes fonctionnels produits par le noyau du laboratoire à un calcul indépendant du mot décoré par rang ordinal, de la LCS par énumération de sous-suites et du retour de résilience par entiers BigInt. Il couvre intégralement quatre profils du laboratoire : 788616 couples, 222656 tests de retour, 214598 contrôles du régime strictement sous-critique. Le nombre de cycles prédit coïncide avec celui des graphes pour chaque entrée. Il recense 5652 couples (état, entrée) périodiques à résilience positive, et non 5652 cycles. Deux exemples du profil de référence sont vérifiés en plus.

Les deux premières tentatives ont révélé des erreurs du vérificateur, non des lois : confusion du mot commun avec une sous-suite ordonnée du mot entrant, puis choix d'un exemple antipodal supposé contractant. Les corrections ont été appliquées avant l'exécution finale PASS. La démonstration ci-dessus conserve la LCS exacte et le signe correct de l'interférence. Aucun changement dans le noyau existant ni dans les checkpoints. Aucune nouveauté bibliographique revendiquée ; la démonstration doit être relue indépendamment.

Reproduction : `node research/full_state/verify_echo_return.cjs`. Résultat archivé dans `results/full_state/echo_return.json`.

## Suite utile

Le retour scalaire réduit considérablement le problème de dynamique de l'écho à entrée fixe. Prochaine question : décrire les points fixes positifs de G à partir des multiplicateurs rationnels et des arrondis, puis étudier les fibres d'information des opérations individuelles. Ne pas généraliser à des entrées variables ni aux interactions entre opérations. Le manuel PDF n'est pas modifié dans ce lot.
