# Marquer le candidat le plus proche à la dernière question d'une classe

Note de développement du **14 décembre 2026**.

La politique facultative `MarkPolicy::ShorterTerminal` réduit la longueur de
certaines écritures de décodage. Quand une classe entière n'a plus que deux
candidats, elle marque celui dont le chemin représentant est strictement plus
court et adapte l'interprétation de la réponse. Chaque route de cette classe
est ensuite résolue ; ces marques ne servent plus à une question ultérieure.

Le [noyau Rust](probe.rs) conserve le [modèle actif](README.md) et ses trois
primitives : `reset`, `write`, `read`. Les chemins restent complets, le marquage
touche seulement leur terminus et la lecture ne détruit pas les marques. Les
lois de FEP 6.0 ne changent pas. La garantie suppose toujours un graphe fini
statique, des ports stables, ordonnés et contigus, ainsi qu'une sonde fidèle.

Le mode historique `MarkPolicy::HighBit` reste celui des deux fonctions
existantes. La nouvelle fonction permet de choisir indépendamment les deux
politiques :

```rust
reconstruct_with_policies(
    root_count,
    probe,
    limits,
    reset_policy,
    MarkPolicy::ShorterTerminal,
)
```

`ShorterTerminal` s'applique à `EveryPass`, `WhenNeeded` et `ByClass`. Sur le
même graphe et avec les mêmes racines ordonnées, pour une même politique de
remise à zéro, il conserve les lectures et leurs chemins,
le nombre et l'ordre des types de commandes, le graphe reconstruit et les
témoins. Certaines destinations d'écriture et les phases terminales reçues
changent. Le coût `Stats::route_steps` ne peut qu'être inférieur ou égal à
celui de `HighBit` sur une reconstruction complète et fidèle.

## 1. Pourquoi le bit suivant n'est pas déjà connu (D)

Au poids binaire $s=2^j$, une route différée de code partiel $c$ et de nombre
initial de choix $k$ a pour candidats

$$
C(c,k,s)=\{i:0\le i<k,\ i\equiv c\pmod{s}\},
\qquad 0\le c<\min(k,s).
$$

Elle reste active exactement lorsque $c+s<k$. Les deux représentants $c$
et $c+s$ sont alors des candidats valides, de bits $j$ respectivement 0 et 1.
Le prochain bit n'est donc pas forcé. Si $c+s\ge k$, l'ensemble est déjà le
singleton $\{c\}$ et le contrôleur historique retire la route.

Les différents nombres de choix à l'intérieur d'une classe ne permettent
pas de supprimer une autre lecture de bit dans ce protocole. L'amélioration
porte sur le chemin d'écriture nécessaire pour obtenir cette lecture.

## 2. Reconnaître une classe terminale (D)

Une classe regroupe les routes actives ayant le même $(c,s)$. Leurs candidats
sont emboîtés ; leur union est $C(c,K,s)$, avec

$$
K=\max_{q\text{ dans la classe}}k_q.
$$

Puisque chaque membre est actif, $c+s<k_q\le K$. La classe est dite
**terminale** lorsque

$$
c+s<K\le c+2s.
$$

Son union est alors exactement $\{c,c+s\}$ et chacun de ses membres possède
lui aussi ces deux candidats. Après la prochaine lecture, toutes les routes
de la classe deviennent donc des singletons. Aucune classe fille n'est créée.

Le masque historique de bit 1 ne contient dans ce cas qu'un représentant,
$c+s$. L'écriture peut porter sur $c$ à sa place :

| Représentant marqué | Phase 1 | Phase 3 |
|---|---|---|
| $c+s$, mode historique | Cible $c$ | Cible $c+s$ |
| $c$, interprétation inversée | Cible $c+s$ | Cible $c$ |

On inverse uniquement lorsque le chemin de $c$ est strictement plus court
que celui de $c+s$. En cas d'égalité, l'écriture historique reste inchangée.
Une route de longueur zéro demeure une véritable commande d'écriture.

### Reconnaissance sans débordement arithmétique

Le code vérifie déjà la somme `one_code = code + step`. Comme
`one_code < cutoff` pour une classe active, la condition terminale s'écrit

```rust
cutoff - one_code <= step
```

Elle évite de calculer `code + 2 * step`, qui pourrait déborder pour le poids
le plus élevé de `usize`. Les classes non terminales conservent leurs masques
et leur interprétation habituels.

## 3. Exactitude et absence d'interférence (D)

### 3.1. Classes traitées dans une passe globale

À un poids $s$ fixé, deux classes de codes différents $c$ et $c'$ ont des
ensembles candidats disjoints, puisqu'elles ont des résidus différents
modulo $s$. Inverser le masque d'une classe terminale change les marques de
ses deux seuls candidats. Cela ne modifie aucune réponse d'une autre classe.

Dans la classe terminale, la table du §2 donne le même indice réel qu'avant.
Tous ses membres sont résolus. Leur marque terminale peut différer, mais
ils ne participent plus aux décisions de remise à zéro. Les classes encore
ambiguës conservent leurs codes et leurs marques précédents.

`EveryPass` conserve donc exactement ses passes non vides et ses remises à
zéro. `WhenNeeded` conserve les mêmes indicateurs de marquage sur toutes les
routes encore actives et prend les mêmes décisions d'effacement. Une marque
modifiée dans une classe résolue ne doit pas être interprétée comme celle
d'une autre classe.

L'écriture remplacée garde sa position dans la séquence de commandes : le
contrôleur ne trie pas de nouveau les écritures selon leur nouvelle cible.
Cette règle conserve l'ordre des types de commandes, même si les indices
des cibles écrites ne sont plus croissants.

### 3.2. Classes de profondeurs différentes

Pour `ByClass`, la [preuve de frontière](CLASS_DECODING.md) établit que les
préfixes présents dans les deux piles sont deux à deux incompatibles. Leurs
unions candidates sont disjointes, même lorsque leurs poids diffèrent.

Le traitement d'une classe terminale modifie donc les marques à l'intérieur
d'un ensemble disjoint de toutes les autres classes de la frontière. Il
résout tous ses membres et ne crée aucune fille. Les autres classes restent
dans leur même pile, avec les mêmes codes et la même uniformité de marquage.
Le choix LIFO des classes suivantes et les remises à zéro sont inchangés.

Par induction depuis la découverte, les trois politiques obtiennent les
mêmes cibles réelles que sous `HighBit`. La découverte, les représentants et
la résolution finale des racines et des arcs restent identiques.

### 3.3. Pourquoi l'inversion reste limitée aux classes terminales

Considérons quatre candidats $\{0,1,2,3\}$ au premier bit et une cible réelle
0. Le masque historique $\{1,3\}$ laisse la cible non marquée. Sa classe
$\{0,2\}$ peut continuer sans remise à zéro sous `WhenNeeded` ou `ByClass`.

Inverser ce masque non terminal en $\{0,2\}$ laisserait au contraire toute
cette classe marquée. Une remise à zéro supplémentaire serait nécessaire
avant sa dernière question. L'absence de continuation est donc essentielle
à la garantie de mêmes remises à zéro ; un chemin d'écriture plus court ne
suffit pas à la justifier.

## 4. Compteurs et économie exacte (D)

Notons $d_i$ la longueur du chemin représentant le sommet $i$, et $\mathcal T$
l'ensemble des classes terminales dont le masque est inversé pendant une
reconstruction complète. Pour $t\in\mathcal T$, notons $(c_t,s_t)$ son
préfixe et son poids. L'économie exacte en longueurs de routes commandées est

$$
\boxed{\Delta=\sum_{t\in\mathcal T}
\bigl(d_{c_t+s_t}-d_{c_t}\bigr)\ge0.}
$$

Une classe terminale nécessite une seule écriture, même si elle contient
plusieurs routes. Son économie ne doit donc pas être multipliée par son
nombre de membres.

| Mesure d'une reconstruction complète | Relation à `HighBit`, pour le même `ResetPolicy` |
|---|---|
| Graphe et témoins | Identiques |
| `reads`, `writes`, `resets`, `calls` | Identiques |
| Ordre des types de commandes | Identique |
| Routes des lectures | Identiques, dans le même ordre |
| Routes des écritures | Une substitution par classe inversée |
| `route_steps` | Valeur historique moins $\Delta$ |
| `max_route_len` | Identique |
| `pending_routes`, `representative_routes` | Identiques |

La longueur maximale reste égale : toute ancienne route d'écriture de
décodage est un chemin représentant déjà lu pendant la découverte. Elle ne
peut donc être l'unique commande établissant le maximum. Toutes les lectures
restent présentes et aucune écriture nouvelle n'est plus longue.

Les [classes sémantiques et leurs seuils](CLASS_DECODING.md#3-mêmes-lectures-mêmes-écritures-mêmes-parcours-d)
sont indépendants de l'ordonnancement des trois politiques de remise à zéro.
Les mêmes classes terminales sont ainsi inversées et donnent le même
$\Delta$ sous `EveryPass`, `WhenNeeded` et `ByClass`. Leurs nombres respectifs
de remises à zéro restent ceux des certificats précédents.

### 4.1. Profondeurs des représentants

La découverte commence par toutes les racines, puis examine les représentants
dans leur ordre d'ajout. Chaque nouvel enfant a la profondeur de son parent
plus un. Il s'agit d'un parcours en largeur depuis l'ensemble des racines :
la première route atteignant un sommet a une longueur minimale et les
profondeurs des représentants sont non décroissantes.

Entre deux indices consécutifs, la profondeur augmente d'au plus un. En
effet, un nouvel enfant a pour parent un représentant déjà présent, dont la
profondeur ne dépasse pas le maximum déjà découvert. On obtient donc

$$
0\le d_b-d_a\le b-a\qquad (0\le a<b<n).
$$

En particulier, $c$ possède toujours un témoin au moins aussi court que
$c+s$. La comparaison explicite des profondeurs permet de garder le mode
historique quand leurs longueurs sont égales.

### 4.2. Borne uniforme de l'économie

Chaque classe terminale est une feuille de l'arbre de préfixes effectivement
traité : elle ne crée aucun enfant. Deux telles classes ont des préfixes
incompatibles et leurs paires de candidats sont disjointes. Si $q$ classes
sont inversées, leurs $2q$ indices sont donc distincts, avec $q\le n/2$.

En utilisant $d_b-d_a\le b-a$, la somme des économies est au plus la somme
de $q$ indices supérieurs moins celle de $q$ indices inférieurs. Elle est
majorée en attribuant les $q$ plus grands indices aux premiers et les $q$
plus petits aux seconds :

$$
\Delta\le
\sum_{i=n-q}^{n-1}i-\sum_{i=0}^{q-1}i
=q(n-q)\le\left\lfloor\frac{n^2}{4}\right\rfloor.
$$

La famille du §6.2 atteint cette borne pour chaque puissance de deux
$n\ge2$. Cette borne porte sur les traversées de ports économisées par une
reconstruction complète, sans facteur supplémentaire dépendant du nombre de
routes différées.

### 4.3. Préparation locale et mémoire

Le [cache des préfixes](ROUTE_CACHE.md) prépare les nouvelles routes. Une
route d'écriture plus courte peut partager moins de préfixe avec la commande
précédente ou la suivante. Les deux compteurs `rebuilt_ports` et
`reused_ports` ne sont donc pas séparément monotones. L'identité

$$
\texttt{rebuilt\_ports}+\texttt{reused\_ports}
=\texttt{route\_steps}
$$

reste valable. La somme diminue de $\Delta$, mais aucun gain de durée de
préparation n'en est déduit. Le nombre de routes complètement inchangées peut
également varier. La longueur logique maximale du cache reste identique sur
un succès, puisque les lectures atteignant la profondeur maximale subsistent.

La décision terminale et la comparaison de profondeurs utilisent les
descripteurs déjà disponibles. Les passes globales mémorisent un indicateur
d'inversion par seuil de classe ; l'ordonnanceur `ByClass` utilise un seul
indicateur pour sa classe courante. Ces décisions n'ajoutent pas de route
matérialisée persistante et conservent la borne de mémoire structurelle du
contrôleur.

## 5. Limites inclusives et échecs

Les budgets restent contrôlés avant la préparation et l'appel de transport.
Sur deux exécutions fidèles couplées, avant toute interruption, les types de
commandes correspondent position par position et la longueur de chaque route
est inférieure ou égale à celle de la commande historique correspondante.
Le nombre d'appels et les parcours cumulés ne peuvent donc pas être plus
grands au même rang de commande.

Une reconstruction complète réussissant sous `HighBit` et des limites données
réussit également sous `ShorterTerminal`, sur une sonde fidèle sans panne et
avec les mêmes limites. Les limites de racines, sommets et arcs concernent
la même découverte ; les appels et longueurs satisfont la domination
précédente.

Un plafond insuffisant de parcours peut en revanche arrêter `HighBit` plus
tôt et permettre au nouveau mode de poursuivre ou de terminer. Les compteurs
des deux échecs ne sont donc pas nécessairement égaux. Un plafond d'appels
seul conserve le rang d'arrêt, puisque les types de commandes et leur nombre
sont identiques. Une erreur de transport injectée au même rang conserve le
type d'opération, mais une écriture peut viser une autre route. Une panne
dépendant de la route ou du temps réel n'est pas supposée se produire au même
rang.

Les phases autres que 1 et 3 pendant le décodage restent des erreurs.
L'inversion n'autorise aucune interprétation supplémentaire. Les compteurs
incluent une commande acceptée par les budgets qui échoue au transport ; une
commande refusée avant l'appel ne les consomme pas. Le contrôleur ne renvoie
pas de graphe partiel certifié et n'ajoute pas d'effacement au retour. Les
marques résiduelles peuvent différer, y compris après un succès.

## 6. Familles et comptes calculés (D)

Les valeurs de cette section sont déduites du protocole sur les graphes
décrits. Ce sont des comptes de commandes et de longueurs demandées, sans
mesure de temps, d'énergie ni qualification d'un transport matériel.

### 6.1. Cycle unique revenant à zéro

Prendre $n=2^h\ge2$ sommets, une racine 0, un port allant de chaque sommet
au suivant et le dernier port revenant à 0. Le représentant $i$ a une
profondeur $i$. L'unique route différée nécessite $h$ lectures de décodage.

La seule classe terminale est $\{0,n/2\}$. Son écriture passe du chemin de
longueur $n/2$ à la racine de longueur zéro, d'où

$$
\Delta=\frac n2,
\qquad
L_{\mathrm{HighBit}}=2n^2+hn,
\qquad
L_{\mathrm{ShorterTerminal}}=2n^2+hn-\frac n2.
$$

Pour $n=4096$, cela donne respectivement **33 603 584** et
**33 601 536** traversées demandées, soit **2 048** de moins. Les lectures,
écritures et remises à zéro restent identiques au mode historique de chaque
politique.

### 6.2. Chaîne avec retours vers tous les sommets

Prendre $n=2^h\ge2$ sommets et une racine 0. Chaque sommet $i<n-1$ possède
un unique port vers $i+1$. Le sommet $n-1$ possède $n$ ports, dans l'ordre,
vers $0,1,\ldots,n-1$. Le graphe possède $2n-1$ arcs et $n$ routes différées,
toutes de longueur $n$ et de nombre initial de choix $n$.

Tous les indices cibles sont présents. Les classes terminales sont

$$
\{c,c+n/2\},\qquad 0\le c<n/2.
$$

Chacune économise $n/2$ ports, donc $\Delta=n^2/4$. Les compteurs communs
aux deux politiques de marquage sont

$$
\text{lectures}=n(h+3),\qquad
\text{écritures}=n+\frac{hn}{2},\qquad
\text{remises à zéro}=h+1.
$$

Cette famille atteint le même nombre de remises à zéro sous les trois
politiques : les cibles comprennent tous les mots de $h$ bits.

Le coût de découverte vaut $(5n^2-n)/2$. Les lectures de décodage coûtent
$hn^2$. Pour les écritures historiques, chaque représentant $i$ intervient
autant de fois que son nombre de bits à 1 ; ainsi

$$
\sum_{i=0}^{n-1}i\,\operatorname{popcount}(i)
=\frac{n(n-1)(h+1)}4.
$$

Pour $h\ge2$, cette identité résulte du comptage des mots dont un bit donné
est 1 ($n/2$ mots) ou deux bits donnés sont 1 ($n/4$ mots) ; le cas $h=1$
se vérifie directement. Le total est

$$
L_{\mathrm{HighBit}}
=\frac{(5h+11)n^2-(h+3)n}{4},
\qquad
L_{\mathrm{ShorterTerminal}}
=L_{\mathrm{HighBit}}-\frac{n^2}{4}.
$$

| Valeur calculée pour $n=4096$, $h=12$ | `HighBit` | `ShorterTerminal` |
|---|---:|---:|
| Lectures | 61 440 | 61 440 |
| Écritures | 28 672 | 28 672 |
| Remises à zéro | 13 | 13 |
| Parcours demandés | 297 780 224 | 293 585 920 |
| Parcours économisés | — | 4 194 304 |

### 6.3. Cas sans gain

Une forêt sans route différée ne possède aucune classe de décodage. Si tous
les représentants sont des racines, leurs profondeurs valent zéro et aucun
masque n'est inversé. Plus généralement, une classe terminale dont les deux
profondeurs sont égales reste inchangée. Le gain strict n'est donc pas garanti
pour chaque graphe.

## 7. Séparer la preuve des mesures

Les propositions précédentes portent sur le modèle général. Le certificat
d'exécution associé doit contrôler séparément la topologie, les témoins, les
comptes de commandes, l'économie exacte et les erreurs sous limites. Une
comparaison de traces doit comparer les lectures et les types de commandes
dans l'ordre, tout en autorisant uniquement les substitutions d'écritures
terminales et les réponses terminales inversées prévues par le protocole.

L'empreinte d'un corpus est un contrôle de régression supplémentaire ; elle
ne remplace ni ces égalités ni les preuves. Les résultats effectivement
observés sont rapportés ci-dessous à part des exemples calculés du §6.

## 8. Résultats du certificat exécuté (V)

Le [vérificateur Rust](../../../verification/reconstruction/verify_graph_probe_terminal_marks.rs)
produit le [certificat de référence](../../../results/reconstruction/graph_probe_terminal_marks.json).
Le rejeu du 14 décembre 2026 a réussi sous Rust 1.89 avec `-O -D warnings
-C overflow-checks=yes`. Les 38 champs de sortie, dont les trois blocs par
politique, sont enregistrés dans le manifeste de CI.

Le corpus contient **197 362 cas de graphes** : 196 730 cas exhaustifs jusqu'à
quatre sommets, neuf cas ciblés, 460 cas de familles, 160 graphes produits par
un générateur déterministe et trois grands cas à 4 096 sommets. Les cas
exhaustifs comprennent des renommages et des parties inaccessibles ; ils ne
désignent pas autant de classes d'isomorphisme distinctes.

Chaque cas compare `HighBit` et `ShorterTerminal` sous les trois politiques de
remise à zéro, soit **592 086 comparaisons**. Le vérificateur reconstruit
indépendamment la numérotation BFS, les témoins et les nombres de candidats
au moment de la découverte. Il calcule ensuite les classes visitées à partir
des cibles réelles et des préfixes binaires, sans reproduire les piles du
contrôleur. Il prédit les masques historiques, les substitutions terminales,
les inversions de réponses, l'économie exacte et les compteurs d'opérations.

Sur **592 077 comparaisons**, il conserve les traces complètes et compare
chaque type d'opération et chaque route lue dans l'ordre. Les écritures
modifiées doivent être exactement les substitutions prévues ; les phases
différentes doivent être les inversions terminales prévues. Il contrôle aussi
la domination des parcours cumulés à chaque rang de commande.

Les **neuf comparaisons des grands cas** ne conservent pas ces traces et ne
vérifient donc pas cette domination préfixe par préfixe. Elles conservent les
comparaisons exactes de graphes, de témoins et de compteurs, les histogrammes
d'écritures par sommet et un oracle de préparation calculant directement le
plus long préfixe commun sur les vecteurs de ports. La borne du §4.2 est
contrôlée pour chaque graphe du corpus.

### Mesures observées

| Mesure, pour chacune des trois politiques | `HighBit` | `ShorterTerminal` |
|---|---:|---:|
| Parcours cumulés sur le corpus | 365 369 739 | 360 860 803 |
| Cycle de 4 096 sommets revenant à zéro | 33 603 584 | 33 601 536 |
| Chaîne de 4 096 sommets avec tous les retours | 297 780 224 | 293 585 920 |
| Lectures de cette dernière chaîne | 61 440 | 61 440 |
| Écritures de cette dernière chaîne | 28 672 | 28 672 |
| Remises à zéro de cette dernière chaîne | 13 | 13 |

L'économie totale est **4 508 936** parcours par politique. Un gain strict
apparaît dans 160 073 cas. La chaîne avec tous les retours économise
**4 194 304** parcours et atteint la borne $4096^2/4$ du §4.2.

La contrepartie locale est également mesurée : sous `ByClass`, le nombre de
ports reconstruits par le cache passe de **12 212 054** à **16 570 472** sur
ce corpus. Sous `EveryPass` et `WhenNeeded`, il passe de **3 879 399** à
**3 940 547**. Le routage demandé diminue alors que cette partie du travail
local augmente. Les comptes ne suffisent donc pas à conclure à un gain de
durée ou d'énergie sur un transport réel.

### Limites, erreurs et compatibilité

Le certificat exécute 252 contrôles de limites, 825 interruptions sur des
préfixes, trois budgets permettant uniquement à `ShorterTerminal` de terminer,
1 710 fautes de transport, 2 946 contrôles de phases invalides ou de racines,
18 reprises et huit contrôles des anciennes API.

La référence `HighBit` du nouveau vérificateur utilise le même module que
l'option nouvelle. La compatibilité avec les versions précédentes repose en
complément sur le rejeu strict des quatre certificats historiques : contrôleur
borné, marques persistantes, classes et cache de routes. Tous leurs champs
de référence restent identiques. L'empreinte du nouveau corpus est
`2441054839` ; elle complète les comparaisons exactes sans les remplacer.
