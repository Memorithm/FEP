# Décoder les classes indépendamment avant d'effacer les marques

Note de développement du **14 décembre 2026**.

La politique `ResetPolicy::ByClass` du [contrôleur Rust](probe.rs) réduit encore
le nombre de remises à zéro en permettant aux classes de candidats d'avancer
à des profondeurs de décodage différentes. Les commandes restent exécutées
séquentiellement. Sur une sonde fidèle, elle conserve le graphe reconstruit,
les témoins et les mêmes multisets de lectures et d'écritures que les deux
politiques précédentes. Elle effectue au plus autant de remises à zéro que
[`WhenNeeded`](PERSISTENT_MARKS.md), avec un gain strict sur la famille du §6.

Cette politique utilise seulement `reset`, `write` et `read`. Le
[modèle actif](README.md) et les lois de FEP 6.0 restent inchangés : graphe
fini statique, ports ordonnés et contigus, routage indépendant des marques,
marquage du seul terminus, lecture non destructive et marques persistantes.
Une absence certifiée reste distincte d'une erreur de transport. Les limites
et les erreurs du [contrôleur borné](BOUNDED_CONTROLLER.md) s'appliquent.

## 1. Classes de préfixes et nombres de choix différents (D)

Après la découverte, une route différée $q$ possède $k_q\ge1$ candidats
initiaux, numérotés de 0 à $k_q-1$. Sa cible réelle est notée $i_q$.
Les bits sont lus du poids faible au poids fort. Le mot « préfixe » désigne
donc un préfixe dans cet ordre de lecture, et non dans l'écriture binaire
usuelle commençant par le poids fort.

Avant le bit $j$, de poids $s=2^j$, une route de code partiel $c$ a pour
ensemble candidat

$$
C_q(c,j)=\{i:0\le i<k_q,\ i\equiv c\pmod{s}\},
\qquad 0\le c<\min(k_q,s).
$$

Elle reste ambiguë si et seulement si $c+s<k_q$. Le code utilise la condition
équivalente `step < choices - code`, après vérification de `code < choices`.
Une route devenue singleton quitte définitivement le décodage.

Une **classe** réunit toutes les routes encore ambiguës possédant le même
préfixe $(c,j)$. Leurs nombres de choix peuvent différer. Leurs ensembles
candidats sont alors emboîtés, et leur union vaut exactement

$$
C(c,K,j)=\{i:0\le i<K,\ i\equiv c\pmod{s}\},
\qquad K=\max_{q\text{ dans la classe}}k_q.
$$

Le masque de cette classe est la partie de l'union dont le bit $j$ vaut 1 :

$$
M(c,K,j)=\{c+s+2ts:\ t\ge0,\ c+s+2ts<K\}.
$$

Ce masque est énuméré directement en indices croissants. Il n'est pas
nécessaire de parcourir tous les représentants pour le construire.

## 2. Ordonnanceur et invariant de frontière (D)

### 2.1. Deux piles de classes

Le contrôleur conserve deux piles : `ready` pour les classes dont les
candidats sont tous non marqués, et `marked` pour celles dont les candidats
sont tous marqués. Une classe ne contient que des routes ambiguës.

Après la découverte, tous les représentants sont marqués. Les routes avec
$k_q>1$ forment donc une seule classe $(0,0)$ placée dans `marked`.
Les routes avec $k_q=1$ sont déjà identifiées comme la cible 0. Si aucune
route n'est ambiguë, aucun appel de décodage n'est nécessaire.

L'ordonnanceur répète les opérations suivantes :

1. Si `ready` est vide et `marked` ne l'est pas, remettre les marques à zéro,
   puis échanger les deux piles. Si les deux piles sont vides, terminer.
2. Retirer la dernière classe de `ready`. Marquer les représentants de son
   masque $M(c,K,j)$, en indices croissants.
3. Lire les routes de cette classe dans leur ordre de découverte. Une phase 1
   signifie un bit nul ; une phase 3 signifie un bit égal à 1. Toute autre
   phase interrompt le décodage.
4. Conserver le code $c$ pour un bit nul, et le remplacer par $c+s$ pour un
   bit égal à 1. Retirer les routes maintenant résolues. Les autres routes
   sont réparties de manière stable entre les deux classes filles, au poids
   suivant $2s$.
5. Ajouter la fille de bit 1 à `marked` et celle de bit 0 à `ready`, en
   omettant les classes vides. Le choix LIFO traite ainsi immédiatement la
   fille de bit nul lorsqu'elle existe.

Cet ordre est déterministe. Une stratégie FIFO pourrait établir les mêmes
comptes de commandes, mais ne produirait pas la même trace ordonnée ; le code
et les vérifications de traces doivent utiliser l'ordre décrit ci-dessus.

### 2.2. Pourquoi une classe ne perturbe pas les autres

À tout instant entre deux traitements de classes, les préfixes des classes
présentes dans les deux piles sont deux à deux incompatibles : aucun n'est
le prolongement d'un autre. C'est l'invariant de frontière d'un arbre binaire
de préfixes.

Il est vrai initialement, puisqu'il existe au plus une classe. Traiter un
nœud le retire de la frontière et le remplace par au plus ses deux filles.
Les préfixes des filles sont incompatibles entre eux et avec tous les autres
préfixes de la frontière. Retirer les filles vides ou entièrement résolues
préserve la propriété.

Deux préfixes incompatibles diffèrent sur au moins un bit déjà fixé par les
deux. Aucun indice de représentant ne peut les satisfaire simultanément.
Leurs unions de candidats sont donc **disjointes**, même lorsque les
profondeurs $j$ diffèrent. Les bornes individuelles $k_q$ ne peuvent que
restreindre ces ensembles ; elles ne peuvent créer une intersection.

Cette disjonction entre classes ne doit pas être confondue avec les ensembles
emboîtés des routes à l'intérieur d'une même classe. Ceux-ci sont traités
ensemble au moyen du seuil maximal $K$.

### 2.3. Uniformité des marques et exactitude

L'invariant physique est le suivant : l'union candidate de chaque classe de
`ready` est entièrement non marquée, et celle de chaque classe de `marked`
est entièrement marquée.

La découverte établit cet invariant. Une remise à zéro rend toutes les
classes en attente non marquées. Lorsqu'une classe de `ready` est traitée,
son masque marque exactement ses candidats de bit $j$ égal à 1. Ses autres
candidats restent non marqués. La lecture donne donc le même bit que dans
les passes globales des politiques précédentes.

Chaque ensemble candidat fille est entièrement contenu dans l'une des deux
parties qui viennent d'être distinguées. La fille de bit nul est non marquée
et la fille de bit égal à 1 est marquée. Les écritures n'ont touché aucune
autre classe de la frontière, par disjonction. Les deux invariants sont
préservés.

Une route résolue peut laisser un sommet marqué. Si ce sommet appartient
encore à la classe d'une autre route, sa marque est déjà incluse dans
l'invariant de cette classe. Sinon, sa marque est extérieure aux ensembles
encore utiles. Une route résolue ne doit donc pas provoquer à elle seule une
remise à zéro.

Par induction, les codes sont les véritables bits faibles des cibles. Chaque
route active passe au bit suivant après sa lecture et finit par devenir un
singleton. La résolution des liens fournit ainsi le même graphe et les
mêmes témoins que le contrôleur à passes globales.

## 3. Mêmes lectures, mêmes écritures, mêmes parcours (D)

Le nombre de lectures de décodage d'une route $q$ est, comme précédemment,

$$
\ell_q=\min\{\ell\ge0:\ 2^\ell>\max(i_q,k_q-1-i_q)\}.
$$

Après $\ell$ bits, les autres candidats les plus proches seraient
$i_q-2^\ell$ et $i_q+2^\ell$. Ils sont tous deux exclus exactement sous cette
condition. Cette formule inclut $\ell_q=0$ lorsque $k_q=1$.

Pour des cibles fixées, le nœud de préfixe $(c,j)$ est traité avec exactement
les routes satisfaisant

$$
\ell_q>j,\qquad i_q\bmod2^j=c.
$$

Ce groupe est indépendant de l'ordre de traitement des autres nœuds. Il
possède un unique parent et est créé une seule fois après le traitement de
celui-ci. Son seuil $K$ et son masque $M(c,K,j)$ sont donc les mêmes dans
les différentes politiques.

À une profondeur donnée $j$, l'ancien masque ciblé global est précisément
la réunion disjointe des masques de ces nœuds. Il en résulte une bijection
entre les commandes utiles des anciennes passes et du nouvel ordonnanceur :

- chaque couple « route différée, bit lu » apparaît une seule fois ;
- chaque couple « nœud de préfixe, représentant marqué » apparaît une seule
  fois ;
- la découverte, les chemins représentants et les chemins différés restent
  identiques.

Par conséquent, sur une reconstruction complète et fidèle, les multisets de
commandes de lecture et d'écriture sont identiques, chemins compris. Les
compteurs `reads`, `writes`, `route_steps`, `max_route_len`,
`representative_routes` et `pending_routes` sont égaux. **L'ordre des
commandes change.** Seuls `resets` et donc `calls` peuvent diminuer.

Cette égalité ne compare pas le coût physique interne d'une remise à zéro.
Elle ne démontre ni une réduction du temps de transport ni un gain de temps
mesuré du contrôleur.

## 4. Nombre exact de remises à zéro (D)

Appelons une **époque** la période de décodage comprise entre une remise à
zéro et la suivante. Posons $J=\max_q\ell_q$, avec $J=0$ si aucune lecture
de décodage n'est nécessaire.

Pour une route encore active au bit $j$, le rang de son époque est

$$
e_q(j)=1+\sum_{t=0}^{j-1}b_t(i_q),
\qquad b_t(i)=\lfloor i/2^t\rfloor\bmod2.
$$

En effet, le bit initial est traité à l'époque 1. Un bit nul laisse la fille
dans `ready`, donc à la même époque. Un bit égal à 1 laisse la fille encore
ambiguë dans `marked`, donc à l'époque suivante. Les routes appartenant à un
même préfixe ont les mêmes bits déjà reçus, ce qui rend ce rang cohérent pour
la classe entière malgré leurs nombres de choix différents.

L'ordonnanceur épuise toutes les classes disponibles à une époque avant
d'effacer. Toutes les classes en attente sont alors celles de l'époque
suivante. Il n'ajoute pas d'époque vide. Le plus grand rang atteint sur une
route se trouve à son dernier bit lu, $j=\ell_q-1$.

En comptant aussi la remise à zéro initiale de découverte, le total exact est
donc

$$
R_{\mathrm{class}}=
\begin{cases}
1,&J=0,\\[4pt]
2+\displaystyle\max_{q:\ell_q>0}
\operatorname{popcount}\!\left(i_q\bmod2^{\ell_q-1}\right),&J>0.
\end{cases}
$$

Le dernier bit reçu est exclu du comptage : après ce bit, la route est résolue
et n'exige plus de remise à zéro. Les routes avec $\ell_q=0$ sont exclues du
maximum afin de ne pas introduire d'exposant négatif.

### 4.1. Domination de la politique `WhenNeeded`

La [formule précédente](PERSISTENT_MARKS.md#3-nombre-exact-de-remises-à-zéro-d)
donne, pour $J>0$,

$$
R_{\mathrm{needed}}
=2+\sum_{j=1}^{J-1}
\mathbf{1}[\exists q:\ell_q>j\ \text{et}\ b_{j-1}(i_q)=1].
$$

Pour chaque route, la somme de ses bits 1 non terminaux est au plus le nombre
de positions où au moins une route possède un tel bit. Prendre le maximum
sur les routes conserve cette inégalité. Par conséquent,

$$
R_{\mathrm{class}}\le R_{\mathrm{needed}}\le R_{\mathrm{EveryPass}}.
$$

Pour $J>0$, les bornes $2\le R_{\mathrm{class}}\le J+1$ subsistent. S'il n'y
a qu'une route différée ambiguë, `ByClass` et `WhenNeeded` ont le même nombre
de remises à zéro. Le cycle à une racine dont le seul retour vise le sommet 0
reste ainsi à deux remises à zéro au total, quelle que soit sa longueur
supérieure à un.

## 5. Optimalité dans une classe de protocoles restreinte (D)

Considérons les protocoles conservant les mêmes questions par classes de
préfixes, les mêmes masques de bit 1, le même ordre de bits sur chaque route,
la même interprétation des phases et la remise à zéro globale comme seul
moyen d'effacer. Ils peuvent réordonner les classes indépendantes.

Avant le premier test, les candidats sont tous marqués par la découverte.
Un test non trivial possède au moins un candidat de bit nul et un candidat
de bit égal à 1. Il faut donc une première remise à zéro pour garantir les
deux réponses requises.

Après chaque réponse de bit 1 qui ne termine pas une route, tous les candidats
encore possibles de cette route sont marqués. Le prochain test doit à nouveau
distinguer un candidat de bit nul d'un candidat de bit égal à 1. Les écritures
ne peuvent pas supprimer une marque ; une nouvelle remise à zéro doit donc
intervenir avant ce test. Chaque route avec $\ell_q>0$ impose ainsi au moins
$1+\operatorname{popcount}(i_q\bmod2^{\ell_q-1})$ remises à zéro de décodage.

Le maximum de ces contraintes est une minoration pour tout ordonnanceur de
cette classe. `ByClass` atteint exactement cette minoration. Cette optimalité
ne s'étend pas à d'autres codes, d'autres masques, des interprétations de
phases inversées, des ordres de bits différents ou de nouvelles primitives.

## 6. Famille donnant un gain strict (D)

Prendre $n=2^h$ sommets sans port, avec $h\ge3$, et proposer comme racines

$$
[0,1,\ldots,n-1,\ 1,2,4,\ldots,2^{h-2}].
$$

Les $h-1$ routes répétées ont toutes $n$ choix et nécessitent $h$ lectures de
décodage. Chacune possède exactement un bit 1 parmi ses $h-1$ premiers bits.
Mais ces bits 1 occupent ensemble toutes les positions de 0 à $h-2$.

La politique globale `WhenNeeded` efface donc à chaque profondeur, tandis
que l'ordonnanceur par classes regroupe les continuations après un bit 1 :

$$
R_{\mathrm{needed}}=h+1,
\qquad R_{\mathrm{class}}=3,
$$

découverte comprise. Les lectures, écritures et parcours restent égaux.

### Exemple à huit sommets

Pour $h=3$, les racines sont $[0,1,2,3,4,5,6,7,1,2]$.

| Mesure calculée | `WhenNeeded` | `ByClass` |
|---|---:|---:|
| Lectures de découverte | 18 | 18 |
| Lectures de décodage | 6 | 6 |
| Écritures de découverte | 8 | 8 |
| Écritures de décodage | 10 | 10 |
| Remises à zéro de décodage | 3 | 2 |
| Remises à zéro totales | 4 | 3 |
| Appels totaux | 46 | 45 |

À la première époque, le test du bit faible marque les indices impairs.
La route de cible 1 rejoint la pile marquée. Celle de cible 2 reste disponible
et lit immédiatement son deuxième bit après le marquage des indices 2 et 6 ;
elle rejoint à son tour la pile marquée. Une seule nouvelle remise à zéro
permet alors de terminer les deux routes : tous leurs bits restants sont nuls.

Ces valeurs sont des conséquences calculées du protocole sur les graphes
décrits. Elles ne constituent pas une mesure de temps ni un résultat de
qualification matérielle.

## 7. Mémoire, budgets et erreurs

Soient $r$ le nombre de racines, $n$ le nombre de sommets accessibles et $m$
le nombre d'arcs accessibles avec multiplicité. La découverte produit
$p=r+m-n$ routes différées. Chaque route ambiguë appartient à une seule
classe de la frontière. Les listes de membres contiennent donc au plus $p$
indices au total, et chaque classe non vide possède au moins un membre.

Pendant une partition, le vecteur du parent en cours et ceux des deux filles
peuvent coexister temporairement. Leur taille reste proportionnelle au nombre
de membres de ce parent. Les listes de classes, leurs membres, les routes
différées et les témoins compactés conservent donc la mémoire structurelle

$$
O(n+m+r+1).
$$

Les deux piles évitent une récursion sur les préfixes. Les listes de membres
sont parcourues en $O(p+\sum_q\ell_q)$ opérations au cours du décodage.
L'énumération des masques effectue une itération par écriture. Chaque route
émise doit toujours être matérialisée puis acheminée selon sa longueur ; le
changement d'ordonnancement ne raccourcit pas ces chemins. Aucune mesure de
durée d'exécution ou d'énergie n'est déduite de ces bornes.

Les limites inclusives de `Limits` restent vérifiées avant chaque commande.
Une reconstruction complète qui réussissait avec `WhenNeeded` sur une sonde
fidèle sans panne réussit aussi avec `ByClass` sous les mêmes limites : les
bornes de découverte sont identiques, les totaux de parcours sont identiques
et le total d'appels ne peut qu'être inférieur ou égal. Tous les coûts
cumulés sont non négatifs.

En revanche, la trace interrompue sous un budget insuffisant ou une panne
peut être différente, puisque les commandes sont réordonnées. Injecter une
panne au même numéro d'appel peut toucher une autre opération. Les échecs
restent rapportés avec leurs compteurs, sans graphe partiel certifié et sans
remise à zéro de nettoyage ajoutée au retour. Les marques résiduelles peuvent
également différer entre politiques.

Les limites ne peuvent pas interrompre une primitive qui ne rend pas la main.
Un transport doit gérer ses échéances. Des réponses fausses mais plausibles
ne constituent pas non plus une preuve que le graphe soit resté statique.
Les garanties de cette note sont conditionnées au contrat de sondage.

## 8. Vérification du noyau et résultats observés (E)

Le [vérificateur dédié](../../../verification/reconstruction/verify_graph_probe_classes.rs)
exécute réellement `WhenNeeded` et `ByClass` sur chaque graphe du corpus.
Le graphe accessible est obtenu indépendamment par parcours en largeur de la
topologie explicite ; chaque témoin produit est parcouru pour vérifier son
terminus et sa longueur. Le contrôleur ne peut consulter ni cette topologie
ni les cibles cachées utilisées par l'oracle.

Un second oracle conserve les ensembles candidats et les marques de tous les
représentants. Il rejoue les passes globales de `WhenNeeded`, sans reprendre
l'ordonnanceur par classes. Les comptes obtenus sont comparés au contrôleur
historique, puis les coûts hors effacement sont comparés à `ByClass`. La
formule du §4 est calculée séparément depuis les cibles et nombres de choix
de la découverte. La sonde simulée refuse également toute écriture vers un
terminus absent ou déjà marqué.

Pour les graphes ayant au plus 65 sommets accessibles, les multiensembles
de commandes sont comparés exactement par opération, racine, chemin,
réponse et multiplicité. L'empreinte finale n'est pas utilisée pour remplacer
cette égalité. Pour les graphes plus grands, les traces complètes ne sont pas
conservées : les graphes, témoins, coûts, candidats explicites et formules
restent contrôlés. L'oracle de ce certificat n'observe pas directement les
piles internes de `ByClass` ; l'invariant de frontière est démontré au §2.

Compilation Rust 1.89 avec `-O -D warnings -C overflow-checks=yes`, puis
exécution réussie. Le [certificat enregistré](../../../results/reconstruction/graph_probe_classes.json)
contient les 50 champs comparés par la CI.

| Contrôle | Nombre observé |
|---|---:|
| Graphes exécutés sous les deux politiques | 197 235 |
| Graphes à une racine, 1 à 4 sommets et degré sortant 0 à 2, énumérés exhaustivement | 196 730 |
| Comparaisons exactes des multiensembles de commandes | 197 152 |
| Cas où l'ordre des commandes hors effacement change | 51 543 |
| Comparaisons avec l'oracle explicite de candidats | 197 235 |
| Comparaisons de la formule exacte des remises à zéro | 197 235 |
| Contrôles de budgets | 33 |
| Fautes de transport injectées | 101 |
| Phases incompatibles et racines absentes | 74 |
| Combinaisons de réponses adverses sous limites | 983 040 |

Le test de budget vérifie aussi qu'un plafond d'appels peut permettre à
`ByClass` de terminer alors que `WhenNeeded` atteint la limite. Une seconde
reconstruction sur la même sonde réussit malgré les marques résiduelles.
Les 277 341 transcriptions adverses acceptées vérifient la cohérence
structurelle et comptable ; leur acceptation n'atteste pas l'existence d'un
graphe statique fidèle produisant ces réponses.

### 8.1. Totaux du corpus

| Mesure | `WhenNeeded` | `ByClass` |
|---|---:|---:|
| Lectures | 2 746 325 | 2 746 325 |
| Écritures | 1 123 694 | 1 123 694 |
| Traversées de ports | 137 099 263 | 137 099 263 |
| Remises à zéro | 421 260 | 421 059 |
| Appels totaux | 4 291 279 | 4 291 078 |

Le gain total est de **201 remises à zéro**, soit **0,0477 %**, sur 101
graphes. Il faut conserver cette proportion dans l'interprétation : les
196 730 petits graphes exhaustifs ne présentent aucun gain de remise à zéro.
Avec au plus quatre représentants, une route ne demande jamais plus de deux
bits ; il n'existe alors qu'une position de bit non terminal pouvant imposer
un effacement. La somme et le maximum des contraintes coïncident.

### 8.2. Partages profonds et témoin à une racine

Une sous-famille séparée comporte 96 chaînes de 64, 128, 256 ou 512 sommets,
dont le dernier sommet possède 2, 4 ou 8 retours vers des sommets précédents.
Huit graines fixes par couple taille/nombre de retours produisent des cibles
distinctes. Ces choix synthétiques ne représentent pas une distribution de
graphes réels.

Sur cette sous-famille, **87 cas sur 96** présentent un gain strict : les
remises à zéro passent de **754 à 621**, soit **−17,64 %**. Les autres coûts
restent identiques.

Le témoin à une seule racine est une chaîne de 4 096 sommets, dont la dernière
ligne de ports pointe vers les indices $1,2,4,\ldots,1024$. Il possède
4 106 arcs et onze routes différées de 4 096 choix. Les deux politiques
effectuent **8 335 lectures et 12 273 écritures**, et les remises à zéro
passent de **13 à 3**. C'est la même contrainte de bits que la famille de
racines du §6, avec cette fois des chemins de ports profonds.

Les témoins à une seule route différée conservent leurs résultats : le cycle
de 4 096 sommets revenant à 0 exige deux remises à zéro dans les deux modes,
et la chaîne finissant par une boucle au dernier sommet en exige treize.
Les certificats historiques de `EveryPass` et `WhenNeeded` sont reproduits
sans changement de leurs champs. Aucune durée ni consommation matérielle
n'est extrapolée de ces nombres d'opérations.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_classes.rs -o /tmp/fep-probe-classes
/tmp/fep-probe-classes
```
