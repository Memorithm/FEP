# FEP × Boole A20 — Borne générale par occupation des demi-cercles

Note de recherche non normative. Base f0f2c262694f33535250e120fca842029c782be1. Prolonge A3, A12 §2 et A13 §2 ; les bornes précédentes à ordre cinq restent applicables. A20 abandonne la progression K par K au profit d'une borne symbolique valable pour tout ordre.

## Théorème (D)

Pour K>=5, q>=2, soit c(K,q) le minimum cyclique et g(K,q) le minimum local au sens A3, avec +infini pour les cas impossibles. Poser m=floor(q/4). Alors

    g(K,q) >= c(K,q) >= B(K,q),
    B(K,q) = max(A(K,q), floor(K/(2*(m+1)))+1),
    A(K,q) = ceil(K/(q-2*m)) si m>=1, et 0 sinon.

Ce n'est pas une formule exacte de g ni de c. En particulier, à q=5 elle ne dépasse pas A13.

## Preuve

Le générateur entier relevé est T_b(x)=x+v_b(x), où v_b vaut +1 sur le demi-cercle ouvert précédant b, -1 sur celui suivant b, 0 au centre et à l'antipode entier éventuel. Le relèvement est croissant au sens large et de degré un. Un mot possédant un cycle de q points reste injectif sur ces points à chaque préfixe. Écrivons leurs relèvements dans l'ordre p_j(t), prolongés par p_(j+q)(t)=p_j(t)+K.

Soit L la longueur du mot. Si L>K/2, la première branche de la disjonction ci-dessous est automatique. Sinon, le relèvement terminal envoie p_j(0) sur p_(j+a)(0), avec a entier non nul premier avec q, puisque la restriction est une rotation circulaire d'ordre q. Par réflexion on peut supposer a>0. La somme des déplacements des q points est aK. Chaque lettre déplace chaque point d'au plus une unité. À tout préfixe t,

    p_(j+a)(t) <= p_(j+a)(0)+t,
    p_j(t) >= p_j(L)-(L-t) = p_(j+a)(0)-(L-t).

D'où p_(j+a)(t)-p_j(t)<=L. En sommant m' de ces inégalités :

    p_(j+m'*a)(t)-p_j(t) <= m'*L.

Lemme d'occupation : si un ensemble périodiquement relevé de q points distincts vérifie p_(j+k)-p_j<=K/2 pour tout j, son déficit directionnel à toute lettre est au moins 2k. En effet, pour le demi-cercle négatif ouvert (b,b+K/2), choisir le dernier p_j<=b. Les k successeurs sont >b et <=p_j+K/2<=b+K/2. Si le dernier est strictement inférieur à la borne droite, les k points ont vitesse -1. Sinon les deux extrémités b et b+K/2 sont des points marqués (égalité dans les deux majorations), avec k-1 points strictement intérieurs. Les extrémités sont immobiles et apportent une unité de déficit chacune ; les k-1 autres en apportent deux. Dans les deux cas sum_j(1-v_b(p_j))>=2k. Le traitement de l'égalité couvre explicitement le cas pair et ne suppose pas l'absence d'immobilités.

Pour tout entier m'>=1 tel que 2m'L<=K, appliquer le lemme à k=m'a. La somme des a-gaps sur q indices vaut aK, donc m'a<=q/2<q et les successeurs utilisés sont distincts. La somme des vitesses est au plus q-2m'a à chaque lettre. En sommant sur L lettres :

    aK <= (q-2m'a)L.

Ainsi, pour tout m'>=1, tout témoin satisfait la disjonction

    2m'L > K  OU  (q-2m'a)L >= aK.

Pour L>K/2 la première branche est déjà vraie, sans hypothèse sur l'enroulement. En utilisant a>=1 dans la seconde branche on obtient la disjonction universelle indépendante de a :

    2m'L > K  OU  (q-2m')L >= K.

Si 4m'<=q, elle impose L>=ceil(K/(q-2m')). Si 4m'>q, la seconde branche est impossible avec 2m'L<=K (y compris q-2m'<=0) et L>=floor(K/(2m'))+1. La première borne croît avec m' dans son domaine, la seconde décroît. Il suffit donc de prendre m'=floor(q/4) lorsque non nul, puis m'=floor(q/4)+1. Cela prouve B. Enfin g>=c par A3. □

## Portée

q=2,3 : B=floor(K/2)+1. q=5 : B ne renforce pas la borne stricte A13. q=6,7 : B>=floor(K/4)+1, ce qui améliore la seule borne A13 floor(K/(q-2))+1 pour q=7 et certains K. q=8 : B>=ceil(K/4). Pour q>=4, écrire q=4m+r, 0<=r<4 ; le coefficient asymptotique de B est 1/(2m+min(r,2)). Il tend vers 2/q au sens du rapport lorsque q grandit. Aucune affirmation d'optimalité du coefficient pour c ou g, aucune séparation asymptotique g-c, aucune résolution de g(34,5).

## Validation (V)

Le vérificateur teste le lemme d'occupation sur toutes les parties d'au moins deux points pour K=5..12 (centre zéro par covariance), y compris les égalités, les cas impairs et les contre-exemples hors hypothèse. Il rejoue les témoins cycliques et locaux déjà conservés par A3, sans chercher de nouveaux minima, et vérifie les a-spans, déficits, disjonctions et la borne. Source A3 : blob e8e2cb897b45aa87afcf18fb6ea2953a2d6bacfb. Résultat de l'exécution isolée JS (moteur V8, sans accès matériel) : {"status":"PASS_EXACT","subsets":8084,"occupancyChecks":12487,"equalityChecks":2716,"oddChecks":3393,"negativeCases":16504,"pairs":79,"witnesses":158,"shortWitnesses":58,"prefixChecks":360,"spanChecks":360,"deficitChecks":360,"disjunctionChecks":415}. Rejeu Node : node verification/boolean/verify_semicircle_occupancy_bound.js. Le certificat déterministe ne contient ni temps ni mémoire.

La preuve porte sur tous K>=5, q>=2 ; les contrôles finis ne remplacent pas la preuve. L'antériorité bibliographique et la relecture indépendante ne sont pas établies. FEP 6.0 inchangé. Le prochain objectif est une borne spécifiquement locale et une construction paramétrique supérieure, non une nouvelle série de minima finis.
