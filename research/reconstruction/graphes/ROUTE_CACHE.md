# Réutiliser le préfixe de la dernière route préparée

Note de développement du **14 décembre 2026**.

Le [contrôleur Rust](probe.rs) conserve désormais le chemin de la dernière
commande routée et reconstruit seulement le suffixe nécessaire à la suivante.
Ce cache agit sur la préparation locale des arguments de `TryProbe`. Il ne
supprime aucune lecture, écriture ou remise à zéro, et ne raccourcit aucun
trajet demandé à la sonde.

Pour une même politique `ResetPolicy`, la trace ordonnée des commandes et
leurs routes sont identiques à celles de la matérialisation complète. Les
compteurs physiques `Stats` restent inchangés. Un relevé séparé,
`PreparationStats`, distingue les ports reconstruits des ports réutilisés.
Cette note démontre ces propriétés et donne des exemples calculés ; elle ne
présente pas de mesure de durée ni de qualification matérielle.

Le modèle d'observation du [contrôleur borné](BOUNDED_CONTROLLER.md) demeure
inchangé : graphe fini et statique, ports stables, ordonnés et contigus,
marquage du seul terminus, lectures non destructives et absence certifiée
distincte d'une erreur de transport. Les politiques
[`WhenNeeded`](PERSISTENT_MARKS.md) et [`ByClass`](CLASS_DECODING.md)
conservent leurs hypothèses et leurs garanties respectives.

## 1. Identité structurelle d'un chemin (D)

Les chemins sont décrits par la forêt de découverte `Witnesses`. Un
descripteur `Access` est soit `Root(root)`, soit
`Child { parent, port }`, où `parent` désigne un représentant antérieur.
Chaque représentant possède une profondeur enregistrée. Un enfant a la
profondeur de son parent plus un ; une racine a la profondeur zéro.

Pour un accès de profondeur $d$, sa chaîne structurelle est

$$
A=(a_0,a_1,\ldots,a_d),
$$

où $a_0$ est un `Root` et chaque $a_j$, pour $j>0$, est le `Child`
correspondant au préfixe de longueur $j$. La route transmise contient le
numéro de ce `Root` et les $d$ ports, dans cet ordre. Le dernier accès peut
désigner une route répétée ou absente : il n'a pas besoin d'être lui-même
enregistré comme représentant.

Les représentants sont ajoutés sans modifier les descripteurs déjà
enregistrés. Chaque racine est examinée une fois pendant la découverte, et
chaque couple « représentant parent, numéro de port » est examiné une fois.
Deux représentants ne possèdent donc pas le même chemin structurel. Par
induction sur la profondeur, une chaîne de numéro de racine et de ports
détermine les mêmes descripteurs à ses préfixes.

L'égalité de deux `Access` à une même profondeur certifie ainsi l'égalité
de leurs chemins entiers jusqu'à cette profondeur. L'égalité d'un seul
numéro de port ne suffirait pas : le parent et le numéro de racine font
partie de l'identité du chemin.

Cette identité est celle du trajet demandé, et non celle de son terminus.
Deux racines distinctes peuvent mener au même sommet physique ; elles restent
deux valeurs `Root` distinctes. De même, deux routes qui convergent vers un
même sommet ne sont pas interchangeables dans une trace de commandes.

## 2. État du cache et algorithme (D)

Le contrôleur conserve trois vecteurs réutilisés :

| État | Contenu |
|---|---|
| `cached: Vec<Access>` | La chaîne structurelle de la dernière route préparée, avec son `Root` à l'indice zéro. |
| `scratch.ports: Vec<usize>` | Les ports de cette route, dans l'ordre de transmission ; `scratch.root` conserve sa racine. |
| `suffix: Vec<Access>` | Le suffixe à ajouter, accumulé du terminus vers la racine puis relu en sens inverse. |

Le cache est vide au début d'une reconstruction. Après la préparation d'une
route de profondeur $d$, son invariant est

$$
\texttt{cached}=A,\qquad
|\texttt{cached}|=d+1,\qquad
|\texttt{scratch.ports}|=d.
$$

Les ports et la racine de `scratch` sont exactement ceux de $A$.

Pour préparer l'accès suivant, le contrôleur effectue les opérations
suivantes :

1. Calculer sa profondeur et faire accepter la commande par `charge`.
2. Partir de cet accès à sa profondeur $d$. Si `cached[d]` existe et lui est
   égal, arrêter la remontée. Sinon, ajouter l'accès au suffixe temporaire
   et remonter à son parent. Répéter à la profondeur de ce parent.
3. Si un accès commun a été trouvé à la profondeur $c$, conserver les
   $c+1$ premières entrées de `cached` et les $c$ premiers ports de
   `scratch`. Si la remontée atteint un `Root` différent ou un cache vide,
   vider ces deux vecteurs.
4. Relire le suffixe temporaire dans l'ordre inverse. Un `Root` fixe
   `scratch.root` ; chaque `Child` ajoute son port. Chaque descripteur est
   ajouté à `cached`.
5. Actualiser `PreparationStats`, puis appeler `TryProbe::read` ou
   `TryProbe::write` avec la route complète.

La remontée s'arrête au premier accès commun rencontré depuis le terminus.
Il est donc celui de plus grande profondeur, c'est-à-dire la fin du plus
long préfixe commun. Si les racines diffèrent, aucun accès commun n'est
possible ; le suffixe temporaire comprend alors aussi le nouveau `Root`.

La route conservée jusqu'au préfixe est correcte par l'invariant précédent.
Le suffixe inversé restitue ensuite exactement la chaîne manquante dans
l'ordre direct. L'invariant est donc préservé. Il est également établi lors
du premier appel, où la chaîne entière est reconstruite depuis un cache vide.

### Cas à distinguer

| Transition | Comportement requis |
|---|---|
| Même route complète | Conserver tout le chemin, sans remonter de lien parental. La commande de sonde est néanmoins exécutée. |
| Extension | Retrouver l'ancien terminus dans la nouvelle chaîne, puis ajouter seulement le suffixe. |
| Troncature | Retrouver directement le nouveau terminus dans le cache et retirer l'ancien suffixe. Ce n'est pas une route complète inchangée. |
| Deux branches sœurs | Conserver leur préfixe parent et remplacer le suffixe qui diffère. |
| Racines différentes | Reconstruire tous les ports et remplacer la racine, même si les deux mots de ports sont identiques. |
| Dernier port absent | Conserver le trajet demandé ; la réponse d'absence ne rend pas sa description structurelle invalide. |
| Nouvelle entrée dans `Witnesses` | Conserver le cache : les indices, descripteurs et profondeurs antérieurs restent valides. |

Une remise à zéro efface les marques de la sonde ; elle ne modifie aucun
descripteur de la forêt de découverte. Elle conserve donc le cache et le
dernier chemin préparé. Cette conservation vaut entre les commandes d'une
même reconstruction, sans créer de cache partagé entre deux appels publics.

## 3. Égalité de la trace complète (D)

Comparons deux exécutions utilisant la même politique de remise à zéro,
les mêmes limites et les mêmes réponses aux commandes observées : l'une
matérialise chaque route depuis sa racine, l'autre utilise le cache.

Avant la première commande, leurs états de reconstruction sont identiques.
Supposons cette propriété vraie après un préfixe de commandes. Le contrôleur
choisit alors la même opération et le même `Access`. Sa profondeur est la
même ; `charge` accepte ou refuse la commande dans les mêmes conditions.
En cas d'acceptation, la preuve du §2 fournit exactement la route que la
matérialisation complète aurait produite. La même réponse entraîne donc
la même transition de découverte ou de décodage. Une remise à zéro est
également émise à la même position. L'induction couvre toute la trace.

L'égalité porte sur les opérations et les valeurs `Route { root, ports }`,
dans leur ordre exact, y compris les routes absentes. Elle ne porte pas sur
l'adresse du vecteur, sa capacité allouée ou l'instant physique d'émission.
Elle implique, pour des exécutions ainsi couplées :

- le même graphe et les mêmes témoins compactés en cas de succès ;
- les mêmes compteurs `Stats`, sans différence de lectures, écritures,
  remises à zéro, appels, longueurs ou parcours demandés ;
- le même préfixe interrompu, la même opération en échec et les mêmes
  compteurs physiques sur ce préfixe ;
- le même emplacement d'une panne injectée au même numéro d'appel.

Cette démonstration s'applique séparément à `EveryPass`, `WhenNeeded` et
`ByClass`. Elle ne prétend pas rendre les traces de ces trois politiques
identiques entre elles : `ByClass` conserve son propre ordonnancement.
Une variation réelle de temps de préparation pourrait aussi modifier le
déclenchement d'une panne dépendant de l'horloge ; aucune identité de durée
ou de comportement temporel n'est déduite de l'égalité des commandes.

La preuve du cache est syntaxique : elle n'interprète pas les phases pour
deviner un chemin. La fidélité de la sonde reste nécessaire pour garantir
la validité du graphe reconstruit, comme dans le contrôleur précédent.

## 4. Compteurs de préparation et erreurs (D)

Les résultats `Reconstruction` et `Failure` portent un champ public
`preparation: PreparationStats`, distinct du champ `stats: Stats`.
Les signatures de `reconstruct_bounded` et de
`reconstruct_with_reset_policy` restent inchangées. Le cache est utilisé
pour les commandes routées des trois politiques, sans option supplémentaire.

| Champ de `PreparationStats` | Définition |
|---|---|
| `rebuilt_ports: u64` | Somme des nombres de ports reconstruits depuis les suffixes. |
| `reused_ports: u64` | Somme des nombres de ports conservés dans les préfixes ; un même port peut être compté de nouveau à chaque commande. |
| `unchanged_routes: u64` | Nombre de routes complètement égales à celle de la commande de lecture ou d'écriture précédente, en ignorant les remises à zéro intermédiaires. |
| `max_cached_nodes: usize` | Plus grande longueur du vecteur `cached`, racine comprise ; zéro avant toute commande routée. |

Pour chaque commande de lecture ou d'écriture préparée $t$, notons $d_t$
sa profondeur et $c_t$ le nombre de ports de son plus long préfixe commun
avec la route précédente. Posons $c_t=0$ si le cache est vide ou si les
racines diffèrent. Les incréments sont exactement

$$
b_t=d_t-c_t,\qquad u_t=c_t.
$$

La racine n'est pas un port. Elle n'ajoute donc aucune unité à $b_t$ ou
$u_t$, même lorsqu'elle doit être remplacée. En revanche, changer de racine
empêche une route de longueur zéro d'être comptée comme inchangée.
La première route n'est jamais comptée comme inchangée.

Les remises à zéro ont une profondeur comptable nulle. Il en résulte
l'identité, sur tout succès et tout échec renvoyé :

$$
\boxed{\texttt{rebuilt\_ports}+\texttt{reused\_ports}
=\texttt{Stats::route\_steps}.}
$$

Si au moins une commande routée a été préparée,

$$
\texttt{max\_cached\_nodes}=1+\texttt{Stats::max\_route\_len}.
$$

Sans commande routée, `max_cached_nodes` vaut zéro, même si une remise à
zéro a été tentée. Ce compteur mesure une longueur logique du cache
principal ; il ne mesure ni les capacités des vecteurs ni toute la mémoire
temporaire du contrôleur.

### Ordre des contrôles et appels qui échouent

`prepare` calcule la profondeur, puis appelle `charge` **avant** de modifier
le cache ou de reconstruire son suffixe. Une commande refusée pour longueur,
nombre d'appels, parcours cumulés ou débordement de compteur n'effectue donc
aucune préparation et ne consomme aucun budget. La limite du nombre de
racines reste vérifiée avant le premier appel de sonde.

Après une charge acceptée, la préparation est achevée et ses compteurs sont
actualisés avant l'appel de transport. Si cet appel renvoie une erreur, sa
route est comptée dans `Stats` et dans `PreparationStats`. De même, une
lecture ayant conduit à une phase invalide, à une racine absente ou à un
dépassement ultérieur des limites de sommets ou d'arcs reste une commande
tentée et préparée. Les vérifications de sommets et d'arcs conservent leur
position après la lecture de découverte.

Les incréments de préparation ne débordent pas : chacun est une partie
non négative de la profondeur déjà acceptée par `charge`, et leurs sommes
sont majorées par `route_steps`. Le nombre de routes inchangées est au plus
le nombre d'appels déjà accepté. Les chemins rejetés avant préparation
ne peuvent pas accroître `max_cached_nodes`.

Un échec de remise à zéro est compté comme auparavant, sans préparation
de route ni effacement local du cache. Aucun nettoyage de la sonde n'est
ajouté au retour. Ces propriétés décrivent les retours normaux par `Result` ;
elles ne transforment pas les limites en mécanisme d'interruption d'un appel
bloqué ou en gestionnaire d'échec d'allocation.

`Witnesses::route(vertex)` continue de matérialiser un témoin à la demande
avec la méthode complète. Ces requêtes de l'appelant n'entrent pas dans
les compteurs de préparation du contrôleur.

## 5. Coûts locaux et mémoire (D)

Pour une commande de profondeur $d$ réutilisant $c$ ports, la remontée
visite exactement $d-c$ liens parentaux. Si aucune racine commune n'est
trouvée, elle en visite $d$. Le nombre de comparaisons d'accès est au plus
ce nombre plus un. La profondeur de la route précédente n'ajoute aucune
remontée : une troncature peut être reconnue par une seule comparaison.

Le suffixe contient les accès reconstruits, et éventuellement le `Root`
si la racine change. Il est parcouru une fois dans l'ordre inverse pour
compléter les vecteurs. Le préfixe conservé n'est ni parcouru pour rechercher
la divergence, ni recopié à chaque commande. Les éléments stockés sont des
indices et des descripteurs sans destructeur ; une troncature n'exige pas
de parcourir l'ancien suffixe pour détruire ses éléments.

Notons $Q$ le nombre de lectures et d'écritures préparées et
$L=\texttt{route\_steps}$. Dans le modèle usuel où une opération sur un
indice a un coût constant et où les ajouts aux vecteurs sont amortis, le
travail de matérialisation passe de

$$
O(Q+L)
\quad\text{à}\quad
O(Q+\texttt{rebuilt\_ports}).
$$

Ces bornes ne comptent que la préparation des routes. Le reste de la
découverte, le décodage, l'allocation réelle et le transport ont leurs
propres coûts. Le transport reçoit toujours le vecteur de ports complet ;
aucun protocole de transmission de suffixes ou de navigation incrémentale
n'est ajouté. `route_steps` conserve exactement son sens de nombre de
traversées de ports demandées, sans mesure du travail réellement effectué
par une implémentation de la sonde.

Soit $D$ la plus grande profondeur déjà préparée. Le cache principal
contient au plus $D+1$ descripteurs, la route temporaire au plus $D$ ports
et le suffixe au plus $D+1$ descripteurs. La mémoire additionnelle demeure
donc

$$
O(D+1).
$$

Il faut utiliser la profondeur maximale passée, et non celle de la dernière
commande : les vecteurs réutilisés peuvent conserver leur capacité après
une troncature. La borne est exprimée en indices et descripteurs, sans
revendiquer un nombre d'octets alloués ou une consommation physique mesurée.
Sous le modèle de découverte, $D\le n$, premier port absent compris, donc
la mémoire structurelle globale reste $O(n+m+r+1)$. Aucun tableau de toutes
les routes développées n'est introduit.

Les compteurs de préparation ne constituent ni un budget de temps, ni une
preuve de diminution de latence ou d'énergie. En particulier, un appel de
transport doit toujours gérer lui-même ses échéances.

## 6. Figures calculées sur des arbres

Les exemples de cette section décrivent des reconstructions complètes,
avec les premières lectures de ports absents. Ils ne contiennent aucune
route répétée ; le décodage est donc vide et les trois politiques exécutent
la même découverte. Les valeurs sont calculées à partir de cette trace,
sans mesure de performance du noyau ou d'un transport.

### 6.1. Chaîne terminée, une racine

Prendre $n\ge1$ sommets, une racine au premier et un port 0 vers le suivant
sur chaque sommet sauf le dernier. À quatre sommets, les ports 0 mènent
respectivement de 0 à 1, de 1 à 2 et de 2 à 3 ; le sommet 3 n'a aucun port.

Les représentants ont les profondeurs $0,\ldots,n-1$. Chacun est lu puis
marqué. Les $n$ lectures d'absence ont les profondeurs $1,\ldots,n$.
Ainsi,

$$
L=2\sum_{d=0}^{n-1}d+\sum_{d=1}^{n}d
=\frac{n(3n-1)}2.
$$

L'écriture suivant immédiatement une découverte réutilise toute sa route.
Entre deux extensions de la chaîne, la lecture du port 1 absent remplace
le dernier port préparé ; la reprise suivante reconstruit donc deux ports,
et non un seul. Ce détail donne

$$
\texttt{rebuilt\_ports}=3n-2,\qquad
\texttt{reused\_ports}=\frac{(3n-4)(n-1)}2.
$$

Il y a $n$ routes complètes inchangées et le cache atteint $n+1$ nœuds,
puisque la dernière absence est recherchée à la profondeur $n$.
Le cas $n=1$ donne directement un seul port reconstruit.

### 6.2. Étoile, une racine

Prendre une racine dont les ports $0,\ldots,m-1$ mènent à $m\ge1$
feuilles distinctes sans port. À trois feuilles, les ports 0, 1 et 2 de
la racine mènent chacun à une feuille distincte.

Les lectures et écritures des feuilles ont la profondeur 1. L'absence du
port $m$ de la racine ajoute un parcours de longueur 1 ; chacune des
$m$ absences recherchées sur les feuilles a la profondeur 2. Il en résulte

$$
L=4m+1,\qquad
\texttt{rebuilt\_ports}=3m+1,\qquad
\texttt{reused\_ports}=m.
$$

Les $m+1$ écritures de découverte suivent leur lecture sur la même route,
et le cache contient au plus trois nœuds. Les chemins étant courts, cet
exemple ne donne pas de changement d'ordre asymptotique de préparation.

### 6.3. Deux chaînes et alternance des racines

Prendre deux chaînes disjointes de $n\ge1$ sommets chacune, avec leurs deux
premiers sommets comme racines, dans cet ordre. Les représentants sont
découverts alternativement dans les deux composantes à chaque profondeur.
Le traitement de la ligne suivante change donc de racine, même si tous les
ports qui prolongent les chaînes portent le numéro zéro.

La première lecture de chaque ligne doit reconstruire tout son chemin.
Les écritures immédiates et le préfixe des sentinelles de cette même ligne
restent réutilisables. Pour les deux composantes ensemble,

$$
\begin{aligned}
L&=n(3n-1),\\
\texttt{rebuilt\_ports}
&=2\left(\sum_{d=1}^{n-1}d+(n-1)+n\right)
=n^2+3n-2,\\
\texttt{reused\_ports}&=2(n-1)^2.
\end{aligned}
$$

Il y a $2n$ routes complètes inchangées et au plus $n+1$ nœuds en cache.
Le travail de préparation peut donc rester quadratique : la réduction
asymptotique observée sur une chaîne unique n'est pas universelle.
Confondre deux racines qui seraient physiquement aliasées donnerait aussi
un comptage incorrect ; leurs numéros doivent rester distincts dans la
route émise.

### Valeurs des petits exemples

| Graphe calculé | `route_steps` | `rebuilt_ports` | `reused_ports` | `unchanged_routes` | `max_cached_nodes` |
|---|---:|---:|---:|---:|---:|
| Chaîne de 4 sommets | 22 | 10 | 12 | 4 | 5 |
| Étoile à 3 feuilles | 13 | 10 | 3 | 4 | 3 |
| Deux chaînes de 4 sommets chacune | 44 | 26 | 18 | 8 | 5 |

Dans chaque ligne, les ports reconstruits et réutilisés s'additionnent au
nombre de parcours demandés. Ces figures ne comparent pas des durées.

## 7. Cycle : calcul d'un gain asymptotique de préparation (D)

Prendre $N=2^h\ge2$ sommets, une racine 0 et un unique port 0 par sommet,
allant au suivant puis revenant à 0. Le seul accès répété est le trajet
de $N$ ports zéro. Sa cible a le code zéro, donc tous ses bits de décodage
sont nuls.

Notons $R_d$ la route de $d$ ports zéro et $S_j$ la route $R_j$ suivie
du port 1 absent. La découverte prépare les représentants
$R_0,\ldots,R_{N-1}$, le retour $R_N$ et les sentinelles
$S_0,\ldots,S_{N-1}$.

### Parcours demandés

La découverte demande

$$
L_{\mathrm{découverte}}=\frac{3N^2+N}{2}
$$

traversées de ports. Au bit de poids $s=2^j$, les écritures concernent
$R_s,R_{3s},\ldots,R_{N-s}$, puis la route $R_N$ est lue. La somme des
longueurs des écritures de cette passe est
$s\bigl(N/(2s)\bigr)^2$. En sommant les $h$ passes,

$$
L_{\mathrm{écritures\ de\ décodage}}=\frac{N^2-N}{2},
\qquad
L_{\mathrm{lectures\ de\ décodage}}=hN.
$$

Le total, conservé par le cache, vaut donc

$$
\boxed{L=2N^2+hN.}
$$

### Ports reconstruits localement

Les lignes de découverte qui créent les $N-1$ représentants autres que
la racine reconstruisent $3N-4$ ports : deux pour la première ligne,
puis trois par ligne suivante, sentinelles comprises. Le dernier retour
$R_N$ reconstruit deux ports depuis $S_{N-2}$ ; la sentinelle $S_{N-1}$
en reconstruit un. La découverte totalise ainsi $3N-1$ ports reconstruits.

Au début de la première passe, $R_s$ est un préfixe de la dernière route
$S_{N-1}$. Aux passes suivantes, il est un préfixe de $R_N$. Cette première
écriture est donc obtenue par troncature, sans reconstruire de port.
Les écritures suivantes ajoutent au total $N-2s$ ports, puis la lecture
de $R_N$ en ajoute $s$. Chaque passe reconstruit exactement $N-s$ ports.

La somme des reconstructions de décodage est

$$
\sum_{j=0}^{h-1}(N-2^j)=(h-1)N+1.
$$

D'où le total exact

$$
\boxed{\texttt{rebuilt\_ports}=(h+2)N.}
$$

Les remises à zéro ne modifient pas le cache. Sur cette famille à une seule
route répétée de cible zéro, les trois politiques ont la même suite de
lectures et d'écritures ; leurs différents nombres de remises à zéro ne
changent donc pas ces compteurs de préparation.

Pour $N=4096$ et $h=12$, les formules donnent :

| Quantité calculée | Valeur |
|---|---:|
| `route_steps`, avec ou sans cache | 33 603 584 |
| `rebuilt_ports` | 57 344 |
| `reused_ports` | 33 546 240 |
| `unchanged_routes` | 4 096 |
| `max_cached_nodes` | 4 097 |

Le nombre de commandes routées est $Q=4N+h$. Le travail local de
matérialisation passe donc de $O(N^2)$ à $O(N\log N)$ dans le modèle de
coût du §5. Le volume de parcours demandé reste $\Theta(N^2)$.
Ces valeurs sont des conséquences calculées de la trace, pas des résultats
de benchmark ; elles ne démontrent aucun facteur d'accélération temporelle.

## 8. Vérification du noyau et résultats observés (E)

Le [vérificateur dédié](../../../verification/reconstruction/verify_graph_probe_route_cache.rs)
exécute le nouveau contrôleur et une
[référence sans cache](../../../verification/reconstruction/route_cache/reference.rs)
figée au commit `4db83161b6ad833137da3dcf877e6a2cbfc18b91`. Après l'en-tête
de provenance, cette référence reproduit les octets du noyau historique.
Elle rematérialise chaque route depuis la racine ; elle ne contient pas le
nouvel algorithme de cache.

La sonde de test conserve seulement sa dernière route développée pour
calculer les compteurs attendus. Elle compare directement les numéros de
racine puis les vecteurs de ports pour calculer leur préfixe commun, sans
consulter les `Access` du noyau. Ce calcul est fait avant chaque tentative
de transport, y compris celle qui renvoie une erreur. Les remises à zéro
ne modifient pas cette dernière route ; un nouvel appel public repart en
revanche avec un nouveau cache, même lorsque la sonde conserve ses marques.

Le graphe et les témoins sont également confrontés à un parcours en largeur
indépendant de la topologie explicite. Pour les graphes ayant au plus 65
sommets accessibles, les traces sont comparées **dans leur ordre exact** :
opération, racine, tous les ports, réponse et tentative finale en échec.
Aucune empreinte ne remplace cette égalité. Les cinq grands graphes sont
traités sans conserver leurs traces complètes ; leurs graphes, témoins,
compteurs physiques et compteurs de préparation restent comparés.

Compilation Rust 1.89 avec `-O -D warnings -C overflow-checks=yes`, puis
rejeu réussi. Le [certificat enregistré](../../../results/reconstruction/graph_probe_route_cache.json)
est repris dans le manifeste de CI, avec tous ses champs et les trois blocs
de compteurs par politique.

| Contrôle | Nombre observé |
|---|---:|
| Graphes énumérés exhaustivement, 1 à 4 sommets et degré sortant 0 à 2 | 196 730 |
| Graphes du corpus complet | 197 158 |
| Comparaisons ancien/nouveau, sur les trois politiques | 591 474 |
| Comparaisons exactes des traces ordonnées | 591 459 |
| Contrôles de compteurs par l'oracle vectoriel | 591 474 |
| Budgets exacts ou une unité en dessous | 123 |
| Budgets interrompant un préfixe de commandes | 578 |
| Fautes de transport injectées | 844 |
| Phases incompatibles et racines absentes | 972 |
| Reprises sur la même sonde après succès ou échec | 12 |

Les comparaisons de traces couvrent les trois politiques séparément ; elles
ne prétendent pas identifier leurs ordres respectifs. Les préfixes exécutés
sur échec et les compteurs de préparation associés sont également comparés
à la référence. Les trois certificats historiques, relatifs au contrôleur
borné, aux marques persistantes et aux classes, sont reproduits sans
changement de leurs champs.

### 8.1. Travail de préparation sur le corpus

Dans la référence, chaque commande rematérialise tous ses ports. Le nombre
total d'éléments reconstruits est donc la somme de leurs longueurs, égale à
`route_steps`. Avec le cache, les compteurs se répartissent comme suit pour
les 197 158 graphes de chaque politique :

| Politique | Éléments reconstruits sans cache | Éléments reconstruits avec cache | Éléments réutilisés |
|---|---:|---:|---:|
| `EveryPass` | 141 394 536 | 3 718 166 | 137 676 370 |
| `WhenNeeded` | 141 394 536 | 3 718 166 | 137 676 370 |
| `ByClass` | 141 394 536 | 3 907 270 | 137 487 266 |

Les deux premières politiques ont le même ordre de commandes routées ; les
remises à zéro intermédiaires ne changent donc pas leur préparation. Le
réordonnancement de `ByClass` modifie les préfixes réutilisables, même si les
multiensembles de routes restent identiques. Les totaux ci-dessus concernent
ce corpus synthétique, qui inclut cinq graphes profonds ou larges de 4 096
sommets ; ils ne décrivent pas une charge applicative mesurée.

### 8.2. Témoins profonds effectivement exécutés

| Graphe à 4 096 sommets | `route_steps`, inchangé | `rebuilt_ports` | `reused_ports` |
|---|---:|---:|---:|
| Chaîne terminée, sans retour | 25 163 776 | 12 286 | 25 151 490 |
| Cycle revenant à 0 | 33 603 584 | 57 344 | 33 546 240 |

Ces valeurs sont vérifiées pour chacune des trois politiques, avec
`max_cached_nodes = 4 097`. Le cas du cycle confirme les formules du §7.
La chaîne à onze retours et l'étoile de 4 096 sommets sont également
exécutées. Les mesures portent sur les commandes et les éléments reconstruits
ou réutilisés ; aucune durée ni consommation n'est extrapolée.

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_route_cache.rs -o /tmp/fep-probe-route-cache
/tmp/fep-probe-route-cache
```
