# FEP × Boole A3 — Métriques cyclique et locale par parties marquées

Note de recherche non normative. Prolonge [A1](FUSION_A1_CIRCUITS.md) (spectre des groupes) et [A2](FUSION_A2_WORD_LENGTH.md) (borne d'enroulement et métrique au rang maximal impair). On distingue ici deux minima, à module K et ordre q>=2 fixés :

- c(K,q) : longueur minimale d'un mot élémentaire dont la transformation possède un cycle de longueur q ;
- g(K,q) : longueur minimale d'un mot élémentaire représentant directement un élément d'un groupe local d'ordre q, sans prendre de puissance de stabilisation.

Les minima sont +infini si le cas est impossible. Dans le JSON du certificat, null désigne une absence du spectre pour c ; pour g, null peut aussi désigner une recherche non conclue (le champ localLower précise alors la borne). Dans le présent banc, tous les ordres du spectre ont leurs deux minima déterminés.

**Résultat (V)** : sur K=2..16, les deux minima sont égaux pour 70 couples (K,q) réalisables et différents pour neuf couples. Dans chacun des neuf cas, g=c+1. Le premier contre-exemple à l'égalité générale se trouve en K=12, q=4 : c=6 et g=7. Ce n'est pas une loi générale g<=c+1 au-delà du domaine certifié.

## 1. Théorème de réduction à un graphe de parties marquées (D)

Pour K>=3 et 2<=q<=K-2, former le graphe orienté G_(K,q) des q-parties I du cercle C_K. Pour chaque générateur T_b, conserver une arête I -> J=T_b(I) si |J|=q. Si I et J sont rangés dans l'ordre des représentants 0..K-1, la restriction T_b|I est une bijection circulaire ; il existe une unique étiquette t∈Z/qZ telle que le point d'index j de I soit envoyé sur le point d'index j+t de J.

Le graphe marqué possède des états (I,z) avec z∈Z/qZ, et les arêtes

    (I,z) -> (J,z+t).

Les arêtes ont coût un et gardent leur centre b. Le déplacement marqué z est l'index actuel du point initialement d'index zéro, quand le parcours part de (I,0). La rotation totale est la somme des étiquettes. Par conséquent

    c(K,q)=min_I min_(gcd(s,q)=1) dist((I,0),(I,s)).

Preuve. Si un mot possède un cycle de q points, ceux-ci ne peuvent fusionner à aucun préfixe, puisque les collisions sont irréversibles. Les images successives de ces q points donnent exactement un parcours du graphe marqué ; à la fin, il revient sur I et induit une rotation d'ordre q, donc de décalage premier avec q. Réciproquement tout tel parcours détermine un mot dont la restriction à I est cette rotation, et fournit un cycle de q points. Tous les coûts sont unitaires, donc le parcours en largeur calcule exactement la distance. Pour les ordres q>K-2, le rang de toute transformation non vide est insuffisant, comme dans A2. Pour K=2,3,4, le spectre non trivial est vide. □

Cette réduction est générale et ne demande ni la classification impaire ni la classification paire par rang. Elle ne stocke pas les transformations complètes pendant le calcul des distances cycliques. Pour un rang q, le nombre de sommets non marqués est binom(K,q), celui des états marqués q*binom(K,q), et il y a au plus K*binom(K,q) arêtes non marquées. L'espace de travail pour le parcours par racine, hors tables auxiliaires, est donc O((K+q)*binom(K,q)). Le nombre de parcours peut rester exponentiel ; on ne revendique pas un algorithme polynomial en K ni une accélération temporelle mesurée face à l'énumération complète.

### Réductions exactes

1. Covariance : T_(b+a)(x+a)=T_b(x)+a modulo K. Une rotation de la partie initiale conjugue les transformations finales et conserve les longueurs de cycles, l'appartenance à un groupe local et la longueur du mot. On ne garde qu'une racine par orbite de parties sous translation, le masque binaire minimal. Cette normalisation ne fixe pas le premier centre.
2. Un parcours fermé sur I reste dans sa composante fortement connexe (SCC) du graphe non marqué. On peut exclure toutes les arêtes qui en sortent.
3. Dans une SCC, choisir une racine et un potentiel p_I modulo q, obtenu par un chemin dirigé depuis cette racine. Pour chaque arête I->J de poids t, calculer p_I+t-p_J. Le PGCD d de q et de toutes ces différences divise tout poids de circuit, par télescopage. Si d>1, aucun circuit ne peut induire un décalage premier avec q. Ces composantes sont donc exclues. Réciproquement, les différences engendrent le sous-groupe des poids de circuits, en prolongeant les deux chemins comparés vers la racine ; les inverses de poids se réalisent par répétition dans le groupe fini. Ainsi d=1 garantit un circuit de poids premier avec q. Le certificat vérifie indépendamment la présence ou l'absence de tels circuits par les distances marquées.

Chaque parcours utilise une file FIFO ; dès qu'un témoin de longueur L a été trouvé, les expansions à profondeur >=L peuvent être arrêtées, mais les états terminaux à profondeur L sont encore examinés. On retient toutes les racines normalisées atteignant le minimum global. Pour une racine éligible, un chemin peut être dédupliqué à état marqué égal pendant le calcul de c : les continuations possibles dépendent seulement de (I,z), et non du mot ayant atteint cet état. Cette déduplication n'est en revanche pas suffisante pour rechercher un témoin local.

## 2. Critère exact d'appartenance à un groupe local (D)

Soit F la transformation complète d'un mot, A=Im(F). Elle appartient à un groupe local si et seulement si F|A est une permutation de A. La nécessité suit de la définition du neutre local. Pour la suffisance, l'ordre q de cette permutation est fini et F^q est un idempotent dont l'image est A ; les puissances positives de F forment alors le groupe cyclique de neutre F^q. Pour F circulaire monotone, la restriction aux points périodiques est une rotation, de sorte que toutes ses orbites périodiques ont la même longueur. Ainsi un mot local d'ordre q fournit nécessairement un cycle de q points. On a donc g(K,q)>=c(K,q). Un témoin de longueur c peut ne pas satisfaire le critère local si son image contient des points transitoires.

Pour prouver une inégalité stricte, il faut examiner toutes les possibilités de mot de longueur c, pas seulement le premier chemin trouvé par le parcours en largeur.

### Énumération complète des plus courts mots

Pour chacune des racines normalisées qui atteint c, effectuer un parcours inverse dans le graphe marqué depuis tous les états (I,s) avec gcd(s,q)=1. Les distances inverses sont les plus courtes distances restantes aux états terminaux. Un parcours en profondeur depuis (I,0) énumère ensuite tous les chemins de longueur c en ne prenant que les arêtes qui diminuent cette distance d'une unité. Toutes les étiquettes de centre sont conservées, y compris les différentes arêtes entre deux mêmes états. On n'identifie pas deux mots distincts pendant ce parcours. Chaque mot terminal est rejoué sur les K points du cercle et testé par le critère local.

Cette procédure est complète : un mot cyclique de longueur minimale c est nécessairement un plus court chemin entre sa racine et l'ensemble des états terminaux, sans quoi il existerait un mot cyclique plus court. Il suit donc les arêtes de distance inverse décroissante. La normalisation par translation couvre tous les choix de racine. Si tous les mots de cette énumération échouent au critère local, g>=c+1.

Pour chercher à longueur c+1, on réexamine toutes les racines éligibles, et les arêtes sont admises si leur distance inverse ne dépasse pas le nombre de lettres restantes. À profondeur terminale, la distance inverse doit être nulle. Cette procédure ne suppose pas que le mot de longueur c+1 soit un plus court chemin cyclique. Le premier témoin local à cette longueur, après une exclusion complète à c, certifie g=c+1.

Le programme utilise une limite de 20000 chemins terminaux pour chaque recherche locale à longueur fixée, et jusqu'à deux longueurs supplémentaires. Une recherche interrompue sans témoin n'établit aucune nouvelle exclusion. Une exclusion est enregistrée uniquement si toutes les racines nécessaires ont été traitées, aucun témoin n'a été trouvé et la limite n'a pas été atteinte. Pour les neuf exclusions ci-dessous, le parcours est complet (la plus grande énumération négative compte 690 chemins, très en dessous de la limite). Tous les témoins locaux plus longs ont été obtenus dès c+1. Les rotations cycliques des mots sont également essayées : la longueur et la longueur des cycles sont préservées, la localité est testée sur la transformation complète et n'est pas supposée préservée.

## 3. Tableau exact des minima (V)

Les lignes suivantes donnent les valeurs c pour q=2,3,... jusqu'au dernier ordre réalisable, dans cet ordre. Tous les ordres au-delà du dernier indiqué sont absents, comme le confirment les calculs du spectre A1. Les écarts de g sont listés séparément ; partout ailleurs, g=c.

| K | Minima cycliques c(K,q), q croissant à partir de 2 |
|---:|---|
| 2,3,4 | aucun |
| 5 | 4,5 |
| 6 | 5,4 |
| 7 | 5,5,6,7 |
| 8 | 6,6,5,4 |
| 9 | 6,6,5,5,9,9 |
| 10 | 7,7,6,6,5,10 |
| 11 | 7,7,6,6,5,5,11,11 |
| 12 | 8,8,6,6,6,6,7 |
| 13 | 8,8,7,6,6,7,7,5,13,13 |
| 14 | 9,9,8,7,6,6,6,6 |
| 15 | 9,9,8,7,7,6,7,7,7,5,15,15 |
| 16 | 10,10,8,8,7,7,6,6,6,6 |

Les neuf contre-exemples à l'égalité des deux minima :

| K | q | c | g | Chemins minimaux intégralement examinés pour l'exclusion locale |
|---:|---:|---:|---:|---:|
| 12 | 4 | 6 | 7 | 4 |
| 13 | 5 | 6 | 7 | 48 |
| 13 | 6 | 6 | 7 | 12 |
| 14 | 2 | 9 | 10 | 690 |
| 14 | 6 | 6 | 7 | 12 |
| 15 | 7 | 6 | 7 | 8 |
| 16 | 4 | 8 | 9 | 144 |
| 16 | 6 | 7 | 8 | 98 |
| 16 | 8 | 6 | 7 | 12 |

En particulier, K=12, q=4 fournit le premier contre-exemple dans l'ordre des modules étudiés. Le mot (7,8,11,0,3,4) produit un cycle de longueur quatre en six lettres. Le mot (10,0,0,2,6,7,8) appartient directement à un groupe local d'ordre quatre, en sept lettres. Les quatre chemins cycliques minimaux (après normalisation des racines par translation) ne fournissent aucun élément local. Ces affirmations portent sur les générateurs élémentaires, pas sur un alphabet où le groupe local est déjà fourni comme primitive.

Dans chacun des neuf écarts, le témoin local à c+1 a rang q. Les témoins, leurs rangs, les mots cycliques, les masques de leurs cycles, les bornes locales et l'état d'exhaustivité de chaque recherche sont conservés dans le JSON. Les différences sont des résultats finis exacts, non des conjectures tirées d'une tendance.

## 4. Certificat reproductible (V)

Résultat exécuté : 91 graphes de rang, 130770 sommets et 981412 arêtes de rang constant ; 981412 vérifications des étiquettes de rotation, 6912 composantes, 963656 contrôles de potentiels internes. Les parcours en largeur traitent 8114 racines et 66168926 états marqués avec multiplicité, 355487704 extensions internes ; les parcours inverses traitent 4942816 états. La recherche de témoins examine 1374 chemins minimaux supplémentaires et 31 chemins à longueur supérieure. Au total, 14428 mots sont rejoués sur la transformation complète, 21 comparaisons de minima avec le parcours exhaustif des monoïdes K<=9 d'A2 et 15 comparaisons de spectre avec A1 sont réussies. Les 79 couples d'ordre réalisables ont leur minimum cyclique et local déterminés, dont neuf exclusions locales strictes à la longueur cyclique minimale ; zéro assertion échouée.

Rejeu : node verification/boolean/verify_marked_subset_word_metrics.js. Certificat : results/boolean/marked_subset_word_metrics.json. Arithmétique entière exacte : masques jusqu'à K=16, décalages et distances entiers, tableaux typés, aucune approximation flottante de phase. Le programme utilise des parcours déterministes et n'enregistre aucun temps de calcul dans le certificat. La réduction par parties marquées est démontrée pour tous les modules entiers ; la table des minima et les écarts sont vérifiés seulement jusqu'à K=16. Les limites de mémoire, de temps et d'énumération de chemins restent importantes pour les grands K. La question de l'amplitude maximale de g-c et d'une métrique générale pour les groupes de rang intermédiaire reste ouverte. Pour le banc IA, la différence entre un mot cyclique et un code local est désormais mesurée en lettres élémentaires ; aucun entraînement ni transfert logiciel externe n'est effectué. Référentiel normatif inchangé, relecture indépendante et antériorité bibliographique non établies.
