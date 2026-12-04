# FEP × Boole A10 — Filtrage rétrograde des candidats périodiques

Note non normative prolongeant [A9](FUSION_A9_ORDER_FOUR_EVEN_EXCLUSION.md) et [A7](FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md). On traite K=2m, L=m et l'ordre quatre lorsque c(K,4)=m. Le résultat nouveau est une compression exacte de la recherche locale, et cinq nouveaux minima finis.

## 1. Théorème de réduction (D)

Fixer un cycle marqué de quatre points P=(a_0,a_1,a_2,a_3), ordonnés sur le cercle, normalisé par translation et réflexion comme dans A9. Noter J_j l'arc ouvert entier entre a_j et a_(j+1), indices modulo quatre. L'automate acyclique des déficits E de A9, limité aux états coaccessibles au cycle prescrit, définit les continuations admissibles.

Pour tout mot terminal W de cet automate, toutes ses orbites périodiques ont longueur quatre : la restriction aux points périodiques est une permutation circulaire, donc une rotation, dont tous les cycles ont la même longueur. Son relèvement monotone envoie les a_j sur a_(j+1). Tout point périodique supplémentaire de J_j est envoyé dans J_(j+1) : la monotonie donne l'arc fermé correspondant, et la bijectivité sur l'ensemble périodique exclut ses deux extrémités. Par le théorème de rigidité A9 appliqué à chaque cycle de quatre points, aucun point périodique ne subit une immobilité lors d'une lettre du mot de longueur m. Ceci vaut pour les cycles supplémentaires quel que soit le rang de W.

### 1.1. Relations exactes de sorties possibles

Pour chaque état marqué E à profondeur i, et chaque position x du cercle, calculer deux ensembles de sorties possibles par les suffixes coaccessibles :

    R_E(x) = {V(x) : V complète le cycle marqué},
    Z_E(x) = {V(x) : V complète le cycle marqué,
                      et la trajectoire de x n'a aucune immobilité dans V}.

À la couche terminale, R_E(x)=Z_E(x)={x}. Pour une transition coaccessible E --b--> E', de centre b, les récurrences exactes sont

    R_E(x) = union_(b,E') R_E'(T_b(x)),
    Z_E(x) = union_(b,E' : T_b(x)!=x) Z_E'(T_b(x)).

La preuve est une induction décroissante sur la profondeur : chaque suffixe non vide se décompose exactement en une première lettre et un suffixe admissible au nouvel état. Les relations sont calculées séparément pour chaque position x. Elles ne supposent pas que des sorties possibles de plusieurs points soient simultanément réalisables par le même suffixe.

### 1.2. Candidats périodiques et graphe relaxé

Pour un préfixe U, conserver son image S=Im(U), un ensemble N de candidats initiaux et les valeurs U(x) seulement pour x dans N. Initialement S=N=C_K et U est l'identité. L'invariant est : pour toute continuation admissible V, les points périodiques de V∘U appartiennent à N. En particulier P est inclus dans N.

Construire sur N privé de P le graphe orienté G_E dont les successeurs d'un point x dans J_j sont

    Z_E(U(x)) inter J_(j+1) inter (N privé de P).

Tout cycle périodique non marqué d'une continuation W=V∘U doit suivre quatre arêtes de ce graphe et revenir à son point de départ. Conserver uniquement les sommets appartenant à un chemin fermé de longueur quatre, et rajouter P : on obtient N'. Cela préserve l'invariant pour toutes les continuations. La présence d'un tel chemin est une condition nécessaire seulement, car les arêtes de la relaxation peuvent correspondre à des suffixes différents. L'absence de chemin fermé est en revanche une exclusion sûre. Le calcul de quatre produits relationnels finis suffit ; aucune enumeration de toutes les transformations n'est nécessaire pour ce test.

### 1.3. Critère d'exclusion locale

Une transformation locale W a une image entièrement périodique. Si W=V∘U, chaque y dans S doit donc satisfaire V(y) dans N'. Or V(y) appartient à R_E(y). Par conséquent

    si existe y dans S tel que R_E(y) inter N' = vide,
    alors aucune continuation admissible ne produit un élément local.

Ce test ne requiert pas que S soit déjà périodique ni que N' soit une image. Il est valable pour tous les rangs multiples de quatre, pas seulement le rang quatre.

Lors d'une extension par une lettre T_b, mettre S'=T_b(S), mettre à jour les valeurs de U(x) pour les x encore candidats, et retirer de N' ceux dont la trajectoire subit une immobilité. L'invariant reste vrai par A9. Les valeurs de U sur les points initialement éliminés n'ont plus besoin d'être stockées, car leur effet sur l'image totale est déjà représenté par S. Les points éliminés ne sont jamais réintroduits, sauf P qui n'est jamais éliminé par une transition admissible.

Le nouvel état est exactement la donnée (E,S,N',U|N'). Les transitions et filtres futurs dépendent seulement de cette donnée ; deux états égaux peuvent donc être dédupliqués sans perdre l'existence d'une continuation locale. Le graphe marqué fixe la profondeur et le cycle initial. À la couche terminale, les relations R et Z sont des singletons ; les chemins fermés de longueur quatre correspondent aux véritables cycles sur les candidats conservés. Si l'image est incluse dans l'ensemble retenu, elle est entièrement périodique, et le critère local est satisfait. L'algorithme est donc une procédure exacte de décision pour l'existence locale à la longueur considérée. □

## 2. Certificat et nouveaux minima (V)

Le vérificateur utilise des masques BigInt pour S,N,R,Z (borne de représentation à 64 positions, banc limité à K<=34), une clé entière exacte des déficits et une table partielle des images des candidats. L'ordre des parcours et les compteurs sont déterministes. Les racines, transitions et normalisations sont les mêmes que dans A9 : seules les exclusions nécessaires et la représentation des états complets changent. Les transitions portant des centres différents restent distinctes, même lorsque leurs déficits coïncident.

Pour K=12 et 16, un oracle indépendant énumère directement toutes les continuations coaccessibles depuis chaque racine vivante, rejoue l'ensemble des entrées et leurs indicateurs d'immobilité, et compare les deux relations calculées aux unions du rejeu. Il effectue 472 comparaisons exactes. Pendant le parcours comprimé, chaque visite contrôle que les quatre points marqués sont conservés dans N et que leurs images sont cohérentes avec E et S. Aucun état terminal local n'est atteint dans les onze modules étudiés. Aucun plafond de nombre de chemins, d'états ou de temps n'est utilisé pour conclure à l'exclusion.

| K | c(K,4) | g(K,4) | Visites du parcours comprimé |
|---:|---:|---:|---:|
| 12 | 6 | 7 | 5 |
| 16 | 8 | 9 | 11 |
| 18 | 9 | 10 | 21 |
| 20 | 10 | 11 | 29 |
| 22 | 11 | 12 | 31 |
| 24 | 12 | 13 | 1056 |
| 26 | 13 | 14 | 67 |
| 28 | 14 | 15 | 14938 |
| 30 | 15 | 16 | 25760 |
| 32 | 16 | 17 | 297213 |
| 34 | 17 | 18 | 626676 |

Les cinq dernières lignes sont de nouveaux minima locaux exacts : l'exclusion de la longueur m et le témoin local de longueur m+1 certifié universellement par A7 suffisent. Les six premières recoupent A9. Pour K=24, A9 avait traité 1545826 états complets distincts par racine (dont 647708 terminaux), tandis que A10 effectue 1056 visites, doublons et exclusions compris. Cela correspond à une réduction d'au moins 99,93 % du nombre de visites du parcours sur la transformation, mais pas à une mesure du temps d'exécution ou du coût total : A10 ajoute le calcul des relations rétrogrades et les filtres à chaque visite. Les unités de comptage sont explicitées pour ne pas assimiler cette comparaison à un benchmark de performance.

Résultat exécuté : 642 racines, 424 coaccessibles ; 26334 états marqués et 86698 extensions marquées avant filtrage ; 965807 visites comprimées (dont 728415 exclusions par image inaccessible et 68777 doublons), 965383 extensions comprimées ; 4236152 suppressions de candidats comptées avec multiplicité ; 472 comparaisons aux oracles de relations et 965807 contrôles de cohérence marquée ; zéro terminal et zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_periodic_filter.js. Certificat : results/boolean/order_four_periodic_filter.json. Le théorème de compression est général dans le domaine de rigidité A9 ; les exclusions nouvelles sont finies, sans généralisation au-delà de K=34. Le filtre rétrograde pourrait être appliqué à d'autres ordres en adaptant les contraintes de trajectoires démontrées pour ces ordres, sans présumer leur rigidité. Le choix de remplacer les tables complètes par l'image et les candidats est méthodologique. Le coût augmente encore fortement avec K, et aucune preuve universelle du déficit pair n'est obtenue. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies. Aucun entraînement IA ni transfert externe.
