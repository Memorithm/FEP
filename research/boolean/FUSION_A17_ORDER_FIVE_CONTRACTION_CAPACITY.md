# FEP × Boole A17 — Capacité sectorielle exacte, défaut de périodicité et frontière K=33,34

Note de recherche non normative. Base scientifique vérifiée : `dbba916c507f1a67532a7afc5e7c132e47bd9f7b` (A16 fusionnée, PR #125, sept contrôles réussis). Base d'intégration : `e5ef641a22b8f1ecf599c8d11ac862a92893444e` (PR #126, reconstruction/Tamari, fusionnée après sept contrôles et âge minimal). Les fichiers scientifiques A12–A16 sont inchangés entre les deux bases. Aucun changement de la loi FEP.

## 1. Capacité exacte des secteurs (D)

Soit K>=5, et T_b le générateur élémentaire de relèvement croissant (au sens large), de degré un. Écrire v_b(x)=T_b(x)-x. Les différences T_b(x+1)-T_b(x) valent zéro exactement aux deux arêtes b-1,b modulo K. Une arête d'expansion est une arête de différence supérieure à un. Pour K=2m+1, elle est à b+m et a différence trois ; pour K=2m, les deux sont à b+m-1,b+m et ont différence deux. La somme des excès d'expansion est donc deux.

Un intervalle entier de largeur strictement inférieure à K/2 ne contient pas à la fois une arête contractée et une arête d'expansion : la distance minimale entre leurs indices est m pour K impair, m-1 pour K pair, et contenir les deux arêtes exige une largeur supérieure d'une unité à cette distance. Les arêtes sont comptées dans [p,z), p<z. Ainsi le nombre C_b(p,z) d'arêtes contractées dans ce secteur vaut exactement

    C_b(p,z) = max(0, v_b(p)-v_b(z))
             = max(0, (z-p)-(T_b(z)-T_b(p))).

Pour toute partie A de [p,z] contenant ses extrémités, |A|-|T_b(A)|<=C_b(p,z). En effet, chaque fibre du relèvement est un intervalle, et la perte d'une partie de cette fibre ne peut dépasser le nombre d'arêtes nulles qu'elle contient dans [p,z]. Lorsque les images des deux extrémités sont distinctes, la même borne vaut pour les points strictement intérieurs. Le résultat est plus précis que le seul majorant directionnel A12.

La restriction stricte est indispensable : au demi-module pair, une contraction et une expansion peuvent coexister, sans variation nette de largeur.

## 2. Défaut de périodicité et localité (D)

Considérer un mot de longueur L<K/2 possédant un cycle de longueur cinq, normalisé par translation et réflexion à enroulement +1 (A12). Soient d_j ses cinq écarts initiaux, D_j(i) les écarts des cinq trajectoires au temps i, j modulo 5. A12 donne 0<D_j(i)<=L. Poser

    H_path = min_(j,i) D_j(i),
    C_j = sum_(i=0..L-1) max(0,D_j(i)-D_j(i+1)).

Tous les points périodiques de F appartiennent à des cycles de période cinq : leur permutation circulaire monotone est une rotation, et elle possède un cycle de cette période. Il y a donc 5h points périodiques ; la rotation avance de h indices en vertu de l'enroulement +1. Chaque secteur marqué initial contient exactement h-1 points périodiques strictement intérieurs. Chaque préfixe est injectif sur l'ensemble périodique initial, puisque F l'est. Il conserve l'ordre, et les h-1 trajectoires intérieures imposent D_j(i)>=h. En particulier h<=H_path.

L'image finale contient tous les points périodiques. Les images du secteur initial j contiennent au moins d_j-1-C_j points strictement intérieurs au secteur final j, dont au plus h-1 sont périodiques. Les cinq secteurs ouverts finaux sont disjoints. En posant (x)_+=max(0,x), on obtient

    D(F) = rank(F)-|Per(F)|
         >= sum_j (d_j-C_j-h)_+
         >= sum_j (d_j-C_j-H_path)_+.

Il s'agit d'une minoration valable pour tout mot sous les hypothèses, sans imposer de préfixe particulier. La localité impose donc max_j(d_j-C_j)<=h<=H_path, conjointement à A12 et A16. Cette condition n'est pas suffisante.

### Application à A15 (D+V)

Pour la famille raccourcie d'A15, K=27n, n/2<a<=n, L=10n+a, les gaps initiaux sont (4n,4n,4n,4n+a,11n-a). On a H_path<=4n. Dans le tableau affine d'A15, le quatrième secteur (j=3) passe de 4n+a à 5n-a au premier bloc, reste constant jusqu'au huitième bloc, puis croît à 7n-a,9n-a,11n-a. Pendant un bloc de centre fixé, chaque trajectoire avance à vitesse constante jusqu'à absorption, ou est immobile. La différence de deux trajectoires est monotone sur le bloc : pour des vitesses initiales opposées, le signe de leur différence de vitesses ne change pas avant les arrêts ; pour des vitesses égales, la différence reste constante jusqu'au premier arrêt puis varie dans un seul sens jusqu'au second arrêt. Les valeurs aux frontières de bloc suffisent donc à compter les contractions. Le budget C_3 est 2a-n. On déduit universellement

    D(F_(n,a)) >= (4n+a)-(2a-n)-4n = n-a.

Pour a=floor(n/2)+1, ce défaut est non borné. Les 76 rejeux finis (tous les a admissibles pour n=1..16, deux choix pour n=32,64) confirment la relation et H_path=4n. Au cas n=64,a=33, rank=674, |Per|=5, défaut=669, borne=31. La borne est volontairement non optimale. Le résultat ne minore pas Delta(K,5) : les minima peuvent être atteints par d'autres mots. Pour a=n, la borne ne donne aucune obstruction, et les exemples finis restent non locaux.

## 3. Automate à capacité de suffixe (D)

Pour une racine canonique de gaps, reprendre les déficits E_j(i) d'A12. Fixer lo comme maximum des planchers A12, A16 (et 1), hi=min(min_j d_j,floor((K-2)/5)). Les continuations marquées compatibles avec D_j(i)>=lo forment un DAG de profondeur i. La coaccessibilité est exacte pour ces contraintes marquées, sans supposer la localité. Calculer à rebours deux quantités :
* cap_j(s), maximum de la somme des contractions du secteur j sur un suffixe admissible ;
* pack(s), maximum, sur un suffixe admissible, du plus petit gap rencontré, état courant compris.

À la feuille cap_j=0 et pack=min_j D_j(L). Sur un arc vers t, cap_j est maximisé sur C_j(arc)+cap_j(t), et pack sur min(min_j D_j(s),pack(t)). Les maxima des cinq capacités peuvent venir de suffixes différents ; ce sont des majorants, jamais des témoins conjoints.

Pour un préfixe dont l'image S contient s_j points strictement intérieurs au secteur j, toute continuation locale vérifie

    h >= s_j+1-min(cap_j(s), L-d_(j+1)-E_(j+1)(i)).
    h <= pack(s).

L'intersection avec les planchers de rang et les bornes par candidats périodiques d'A12–A16 est nécessaire. Le mode relax conserve les budgets déjà consommés et le minimum des bornes de packing rencontrées, et ne déclare qu'une faisabilité de ces contraintes. Le mode local conserve en plus S, les candidats périodiques N et la restriction du préfixe à N. La relation rétrograde de sorties possibles, les chemins fermés de longueur cinq et le test de toute sortie de S vers N reprennent A12/A16. Un vrai mot local ne peut être écarté par ces filtres. Pour la déduplication, la clé contient (E,i,S,N,restriction à N,borne supérieure héritée) ; le DAG, les mises à jour de S et de la restriction, et les bornes futures ne dépendent que de ces données. À la feuille, la relation est la fonction identité sur les sorties individuelles, les chemins fermés sont ceux du mot réel sur N, et toutes les sorties de S doivent appartenir aux candidats périodiques. Toute feuille acceptée est en outre rejouée sur la transformation entière.

Les racines énumèrent tous les quintuplets positifs de somme K et gaps<=L, modulo rotation cyclique de leurs indices (A13). Chaque générateur de centre b est testé, et les arcs coaccessibles sont conservés. Une exclusion est déclarée seulement quand le parcours complet se termine sans témoin. En mode cycle, un premier chemin suffit pour un témoin, et sinon tous les états accessibles sont traités. Les modes relax et local ne sont pas confondus : K=27,L=11 admet un chemin relaxé avec h=4, mais son rejeu a rang 11, cinq points périodiques et défaut 6, donc n'est pas local. Ceci est un cas négatif explicite contre la suffisance de la relaxation.

## 4. Résultats finis (V)

| K | c(K,5) | g(K,5) | Delta |
|---:|---:|---:|---:|
|33|13|15|2|
|34|14|>=15|>=1 si g existe|

À K=33, A13 exclut L<=11, le banc exclut le cycle à L=12, puis la localité à L=13,14. Les témoins à 13 et 15 sont intégralement rejoués. Le témoin local a rang 15. À K=34, A12 exclut L<12 ; le banc exclut les cycles à 12,13 et la localité à 14, avec cycle vérifié à 14. La tentative exploratoire de localité à 15 a expiré et ne fournit aucun résultat ; ni exclusion ni témoin local ne sont déclarés à K=34.

| K | L | mode | états marqués | racines exclues par capacité | visites locales | résultat |
|---:|---:|---|---:|---:|---:|---|
|33|12|cycle|31300|0|0|exclu|
|33|13|cycle|391932|0|0|témoin|
|33|13|local|90993|0|7|exclu|
|33|14|local|1504564|94|741|exclu|
|33|15|local|1721133|11|7887|témoin|
|34|12|cycle|15872|0|0|exclu|
|34|13|cycle|297936|0|0|exclu|
|34|14|cycle|2788843|0|0|témoin|
|34|14|local|850445|0|22|exclu|

Les compteurs des modes avec témoin s'arrêtent au premier témoin ; seuls les résultats exclus ont parcouru toutes leurs racines. Aucune accélération chiffrée face à A16 n'est revendiquée.

## 5. Qualification et rejeu

```sh
node --max-old-space-size=1536 verification/boolean/verify_order_five_contraction_capacity.js > /tmp/fep-a17.json
cmp /tmp/fep-a17.json results/boolean/order_five_contraction_capacity.json
```

La version finale a été exécutée en CPU isolé avec Node.js 22.16.0, code de sortie zéro, stderr vide, PASS_EXACT. Le banc contrôle 347417 intervalles stricts (K=5..128, centre zéro par covariance) et rencontre 124 exceptions de mélange au demi-module pair. Il compare 24 horizons stricts de K=7..12 à l'énumération de 225109 transformations distinctes, comptées avec multiplicité entre horizons ; ces horizons sont tous négatifs. Pour contrôler aussi les cas positifs, un énumérateur de mots indépendant des filtres marqués, normalisant seulement le premier centre à zéro, exclut les deux métriques à K=15,L=6 (759375 mots chacun) et trouve les témoins cyclique et local à L=7 (220871 et 984540 feuilles visitées). Aucun échec d'assertion. Les masques BigInt ne sont pas limités à 32 bits ; le banc ne prétend pas résoudre des tailles arbitraires. Pas de rustc dans l'environnement isolé, choix JavaScript pour le rejeu CI.

SHA-256 du vérificateur : `6c15899990f7c64b0ed2b6878b8846b335b53ff1f338eb45c9b83dd21cc45a34`.
SHA-256 du certificat JSON : `317475741c221ad3a4276869079f21d420c877b0349b26b8b62376e5ebbc35e0`.

Pas de matériel partagé, aucun entraînement, aucune modification normative. Relecture indépendante et antériorité bibliographique non établies. La cible de séparation asymptotique de g et c sur K=27n reste ouverte : aucune minoration universelle de g dépassant le coefficient 7/18 d'A15 n'est démontrée. La prochaine étape est de déterminer g(34,5) à horizon 15 puis, si nécessaire, 16, avec un moteur borné en ressources ; évaluer séparément le gain de la capacité sectorielle et du packing.
