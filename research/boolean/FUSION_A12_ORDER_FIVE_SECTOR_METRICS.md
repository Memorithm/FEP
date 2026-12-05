# FEP × Boole A12 — Budgets sectoriels généraux et premières métriques exactes d'ordre cinq

Note non normative prolongeant [A3](FUSION_A3_MARKED_SUBSET_METRICS.md), [A10](FUSION_A10_PERIODIC_CANDIDATE_FILTER.md) et [A11](FUSION_A11_ORDER_FOUR_UNIVERSAL_LOCALITY.md). Les longueurs c(K,q), g(K,q) comptent les générateurs élémentaires. Le présent travail généralise le budget sectoriel à des trajectoires qui peuvent s'immobiliser, puis calcule les deux métriques d'ordre cinq pour huit nouveaux modules.

## 1. Lemme sectoriel avec immobilités (D)

Soit K>=5, m=floor(K/2), et T_b le générateur élémentaire, de relèvement monotone entier de degré un. Pour des extrémités relevées p<z, avec z-p<=m et T_b(p)<T_b(z), prendre une partie A de l'intervalle entier [p,z] contenant p et z. En notant v_b(z)=T_b(z)-z dans {-1,0,1}, on a

    |A|-|T_b(A)| <= 1-v_b(z).

En effet, la seule fibre non singleton par période est la fibre triple du centre b, composée de b-1,b,b+1. Une collision dans [p,z] impose qu'un représentant du centre appartienne à cet intervalle. Si v_b(z)=+1, cela est impossible : tout point strictement après un centre dans un intervalle de largeur <=m se déplace vers ce centre ou, au seul antipode pair, reste immobile. Si v_b(z)=0, le point z est le centre ou son antipode pair. Dans le premier cas la fibre triple ne rencontre l'intervalle qu'en b-1,b. Dans le second cas, la largeur <=m impose que le centre éventuel soit l'extrémité gauche p, et la fibre ne rencontre l'intervalle qu'en b,b+1. Dans les deux cas, la perte vaut au plus un. Enfin, si v_b(z)=-1, la fibre triple implique une perte d'au plus deux. Le résultat vaut pour une partie quelconque, non seulement pour l'intervalle entier. Par monotonie, les extrémités restent les extrémités de l'image, donc la même borne vaut pour le nombre de points strictement intérieurs. □

Le budget 1-v_b(z) est exactement l'incrément du déficit directionnel de la trajectoire droite. Le lemme A11, qui ne traitait que des extrémités non immobiles, est un cas particulier. La restriction de largeur <=floor(K/2) est indispensable à cette preuve ; elle n'est pas extrapolée aux horizons supérieurs.

### 1.1. Inégalité locale générale (D)

Supposer qu'un mot local d'ordre q>=2, de longueur L<=m, a un enroulement +1 sur chacun de ses cycles. Son image I comporte qh points, pour un entier h>=1, et sa permutation sur I est la rotation de h indices. Choisir un de ces cycles marqué par a_j, j modulo q, et noter d_j=a_(j+1)-a_j dans le relèvement périodique. Les positions courantes x_j(i) et leurs déficits E_j(i)=i-(x_j(i)-a_j) satisfont

    0<=E_j(i)<=L-d_j,
    0<D_j(i)=d_j+E_j(i)-E_(j+1)(i)<=L.

Le dernier majorant résulte de E_j(i)<=L-d_j et E_(j+1)(i)>=0. Les trajectoires restent distinctes, puisque leur image finale est un cycle. Le lemme sectoriel s'applique donc à chaque étape sur les images de l'intervalle initial [a_j,a_(j+1)]. Le nombre initial de points strictement intérieurs est d_j-1 et la perte totale est <=L-d_(j+1), budget final de la trajectoire droite. Toutes les images finales appartiennent à I, qui contient exactement h-1 points strictement entre a_(j+1) et a_(j+2). Ainsi

    d_j - 1 - (L-d_(j+1)) <= h-1,

d'où, pour tout j,

    d_j+d_(j+1) <= L+h.

De plus chaque secteur initial contient h-1 points intérieurs de I, donc d_j>=h. Le rang maximal d'un mot non vide est K-2. Ces conditions imposent la fenêtre nécessaire

    max(1, max_j(d_j+d_(j+1)-L)) <= h
        <= min(min_j d_j, floor((K-2)/q)).

En sommant l'inégalité sectorielle, on obtient aussi 2K<=q(L+h). Ce sont des conditions nécessaires, non une classification des mots locaux. Elles sont valables à tout ordre sous les hypothèses indiquées (enroulement +1, ou -1 après réflexion, L<=m). □

### 1.2. Filtre de préfixe général (D)

Si un préfixe U a image S et s_j points de S strictement intérieurs à son secteur marqué courant j, toute continuation locale vérifie

    h-1 >= s_j - (L-d_(j+1)-E_(j+1)(i)).

Cette borne utilise le budget de déficit restant, sans supposer que les lettres de la continuation sont uniquement +1 ou -1. Avec N l'ensemble des candidats périodiques initiaux conservés, on a h-1<=|N inter J_j| pour chaque secteur initial ouvert J_j. La fenêtre de rang est donc mise à jour par les maxima/minima de ces bornes, et tout intervalle vide exclut le préfixe. L'état (E,i,S,N,U|N) et les relations rétrogrades R_E(x) d'A10 restent exacts en remplaçant les chemins fermés de longueur quatre par ceux de longueur q. **Ne pas utiliser Z_E** (relation sans immobilité d'A10), car la rigidité sans immobilité n'est pas démontrée à l'ordre cinq. Les trajectoires candidates ne sont pas éliminées au seul motif qu'elles s'immobilisent. Les relations R sont des unions de sorties individuelles de continuations éventuellement différentes : un chemin fermé dans la relaxation est nécessaire, pas suffisant avant l'état terminal.

## 2. Borne cyclique générale à horizon demi-module et spécialisation à q=5 (D)

Pour un cycle de q points et un mot de longueur L<=m, son relèvement induit une rotation d'index w premier avec q. Après réflexion éventuelle, prendre w>0. La sortie de la trajectoire j est a_(j+w), dans la suite prolongée périodiquement. Comme son déplacement prescrit est au moins d_j, le déficit E_j(i) est compris entre zéro et L-(a_(j+w)-a_j). Les écarts courants vérifient donc D_j(i)<=d_j+E_j(i)<=L. Ils sont strictement positifs.

Si tous les q points avançaient de +1 à une lettre, ils seraient contenus dans l'arc positif de largeur floor((K-1)/2)-1 ; un écart consécutif serait au moins K-floor((K-1)/2)+1>m. Si q-1 points avançaient et le dernier était immobile, tous tiendraient dans le même arc prolongé par une extrémité fixe (centre ou antipode pair), de largeur au plus floor((K-1)/2) ; un écart serait au moins K-floor((K-1)/2)>m. Les deux configurations sont impossibles. La somme des q déplacements est donc <=q-2, et la somme sur le mot entier donne

    |w|K <= (q-2)L.

Cette preuve est conditionnée par L<=m ; elle ne prétend pas donner une borne valable à des horizons quelconques sans examiner cette condition.

Pour q=5 et L<=m, on obtient |w|K<=3L<=3K/2, d'où |w|=1. En particulier tous les mots d'ordre cinq de longueur <=m sont couverts par la normalisation 0=a_0<a_1<...<a_4 et les sorties a_(j+1) après réflexion. On déduit également c(K,5)>=ceil(K/3) : si un mot était plus court que ce seuil, sa longueur serait <=m et la borne précédente le contredirait. □

## 3. Automate exact des cinq déficits (D+V)

Pour un horizon L<=m, énumérer tous les quintuplets de gaps d_j positifs, de somme K et <=L ; par translation et choix d'un point initial du cycle, imposer d_0=min d_j sans ordonner les autres gaps. Les valeurs finales des déficits sont L-d_j. Un état est (E,i), avec positions a_j+i-E_j modulo K. Une transition de centre b ajoute 1-v_b à chacun des cinq déficits. Elle doit conserver les gaps strictement positifs et respecter le budget restant de chaque trajectoire (de 0 à 2 unités par lettre). Le résultat du §2 impose en outre

    2i <= sum_j E_j(i) <= 5L-K-2(L-i).

Ces conditions sont nécessaires à toute continuation, y compris les mots ayant des immobilités. Le parcours arrière mémorisé calcule exactement la coaccessibilité à la cible E_j=L-d_j ; chaque centre compatible est conservé. Pour l'exclusion cyclique, il suffit d'établir qu'aucune racine n'est coaccessible. Pour l'exclusion locale, on impose d'abord la fenêtre de rang du §1.1, puis on calcule R sur les continuations coaccessibles. Le parcours comprimé utilise les chemins fermés de longueur cinq, l'accessibilité de chaque point de S à N et le budget de secteur du §1.2. La déduplication inclut la profondeur, qui n'est plus déterminée par les déficits puisque le nombre de reculs et d'immobilités peut varier.

Un élément local d'ordre cinq a tous ses points périodiques sur des cycles de cinq points, car la restriction circulaire préserve l'ordre. Tout cycle supplémentaire envoie les points intérieurs de J_j dans J_(j+1), par monotonie et injectivité sur l'image. Le graphe relaxé conserve donc tous les points périodiques possibles ; un point d'image inaccessible à N suffit à exclure la localité. La preuve de sûreté de la compression A10 s'applique avec q=5 et sans suppression liée aux immobilités. Une exclusion est déclarée seulement après parcours complet de toutes les racines normalisées, sans limite de nombre de chemins. Si un terminal atteignait les filtres locaux, le certificat échouerait ; aucun terminal n'a été atteint dans les cinq exclusions ci-dessous.

## 4. Nouveaux minima exacts (V)

| K | c(K,5) | g(K,5) | Delta | Rang du témoin local |
|---:|---:|---:|---:|---:|
| 17 | 8 | 9 | 1 | 5 |
| 18 | 9 | 9 | 0 | 10 |
| 19 | 9 | 9 | 0 | 5 |
| 20 | 9 | 10 | 1 | 10 |
| 21 | 9 | 10 | 1 | 10 |
| 22 | 10 | 10 | 0 | 10 |
| 23 | 10 | 11 | 1 | 5 |
| 24 | 11 | 12 | 1 | 10 |

Pour chaque K, tous les horizons de ceil(K/3) jusqu'à c-1 sont exclus par l'automate. Un témoin cyclique de longueur c est rejoué sur le cercle entier. Lorsque g=c+1, on exclut la localité à c par le parcours comprimé ; les témoins locaux à g sont ensuite vérifiés directement, indépendamment de la fenêtre sectorielle. Tous les horizons d'exclusion sont <=floor(K/2). Le témoin local pour K=17 a longueur 9, au-delà de cette limite : sa validité résulte uniquement du rejeu direct, et non de l'application du lemme sectoriel à cet horizon.

Le résultat prolonge A3, qui avait déterminé les minima jusqu'à K=16. Il montre cinq nouveaux déficits stricts (K=17,20,21,23,24). L'existence de témoins de rang dix à longueur optimale ou quasi optimale rappelle que l'ordre du groupe ne fixe pas son rang. La conjecture Delta<=1 est compatible avec les huit nouveaux résultats, mais n'est pas démontrée universellement à l'ordre cinq. Aucune formule asymptotique de c(K,5) n'est déduite des seules valeurs finies.

## 5. Vérificateur et portée

Le vérificateur contrôle le lemme sectoriel avec immobilités sur 85899 intervalles (K=5..80, centre zéro par covariance) et 10302 sous-ensembles de ces intervalles contenant leurs extrémités (K<=16). Il rejoue les seize témoins cycliques et locaux, soit 155 lettres, et vérifie leurs rangs et cycles. Les recherches finies ont traité 15617 racines, dont 3310 exclues par fenêtre de rang ; 1544991 états de l'automate marqué comptés avec multiplicité ; 359 racines coaccessibles pour les exclusions locales, 5093 visites comprimées dont 4290 exclusions et 4734 extensions. Les 5093 états visités contrôlent la cohérence de la trajectoire marquée. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_five_sector_metrics.js. Certificat : results/boolean/order_five_sector_metrics.json. Le lemme et les inégalités des sections 1–2 sont analytiques (D), les huit minima sont des résultats finis (V). La décision de généraliser le budget sectoriel avant de rechercher des familles paramétriques est méthodologique. Le coût de l'automate demeure important : l'exploration préliminaire de modules jusqu'à 40 a été interrompue par une limite de temps après K=32, et n'est pas utilisée comme certificat. La prochaine étape est de construire des témoins universels et d'améliorer la borne cyclique. Aucun résultat de performance IA ni transfert externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
