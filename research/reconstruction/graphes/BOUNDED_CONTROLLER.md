# Contrôleur Rust borné : routes compactes et masques ciblés

Le [cache ultérieur des préfixes](ROUTE_CACHE.md) réduit le travail local de
matérialisation tout en conservant les commandes et les compteurs physiques
de ce certificat. Ses compteurs de préparation et sa preuve sont séparés.

L'option ultérieure [de marquage terminal](TERMINAL_MARKS.md) raccourcit
certaines routes d'écriture sans modifier leurs nombres ni les lectures et
remises à zéro. Elle est explicite ; ce certificat conserve le masque historique.

Note de développement du **14 décembre 2026**.

Suite : [conserver les marques entre passes](PERSISTENT_MARKS.md), mode
`ResetPolicy::WhenNeeded`. Le présent certificat décrit le mode `EveryPass`.

Le [noyau Rust `probe.rs`](probe.rs) reprend le modèle actif et la reconstruction
du [§2 au §4.1 de la note scientifique](README.md). Il expose un contrôleur
réutilisable, des limites explicites et des erreurs de transport. Les lois de
FEP 6.0 et le modèle d'observation restent inchangés. Cette note démontre deux
propriétés de l'implémentation : une mémoire structurelle linéaire et la
suppression d'écritures de décodage inutiles.

## 1. Contrat et portée

Le contrôleur reçoit seulement le nombre de points d'accès, les limites et une
implémentation de `TryProbe`. Les trois opérations de cette interface sont
`reset`, `write` et `read`, chacune pouvant renvoyer une erreur de transport.
Une lecture réussie renvoie une phase : 0 certifie une route absente, 1 un
terminus non marqué et 3 un terminus marqué.

La garantie de reconstruction conserve les hypothèses suivantes :

- le graphe orienté est fini et statique pendant toute l'expérience ;
- les ports sont ordonnés, stables et contigus à partir de zéro ;
- les racines fournies existent, leur ordre est conservé et elles peuvent
  désigner plusieurs fois le même sommet ;
- la remise à zéro, le marquage du seul terminus et les lectures non
  destructives respectent le protocole de phase ;
- une réponse d'absence est fiable et chaque appel de transport termine.

Le résultat est la partie accessible depuis les racines, à renommage près,
avec les ports, les arcs parallèles, les boucles et les partages. Les numéros
attribués aux sommets sont ceux de l'ordre de découverte ; ce ne sont pas des
identifiants physiques obtenus auprès des composants.

L'interface publique est :

```rust
pub fn reconstruct_bounded<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
) -> Result<Reconstruction, Failure<P::Error>>;
```

Un succès contient le graphe, les témoins de chemins compactés `Witnesses` et
les compteurs `Stats`. Un échec contient sa cause et les compteurs des commandes
tentées ; `Failure` ne fournit aucun graphe partiel certifié. Aucun nettoyage
automatique des marques n'est effectué au retour, y compris en cas d'erreur :
une remise à zéro supplémentaire pourrait dépasser les limites. Un éventuel
nettoyage relève du protocole de l'appelant.

Un délai réseau dépassé doit devenir une erreur de transport, jamais une phase
0 déduite arbitrairement. Les contrôles de phases et de codes impossibles ne
démontrent pas la stabilité d'une sonde qui fournirait des réponses plausibles
mais fausses. La garantie reste conditionnée au modèle ci-dessus. Il n'y a
aucune validation matérielle associée à cette note.

## 2. Routes compactes et mémoire structurelle (D)

Notons $r$ le nombre de racines, $n$ le nombre de sommets accessibles et
$m$ le nombre d'arcs accessibles, comptés avec leur multiplicité.

### 2.1. Représentation

Le contrôleur ne conserve plus un vecteur complet de ports pour chaque route.
Un descripteur interne possède une des deux formes suivantes :

| Descripteur | Sens |
|---|---|
| `Root(root)` | Le point d'accès de numéro `root`, sans port supplémentaire. |
| `Child { parent, port }` | Le chemin représentant le sommet déjà découvert `parent`, suivi du port `port`. |

Chaque nouveau représentant conserve un descripteur et sa profondeur. Dans un
descripteur enfant, `parent` désigne un représentant antérieur. Ces liens
forment une forêt de découverte, même lorsque le graphe observé contient des
cycles. Une route différée conserve aussi un seul descripteur, son nombre de
choix au moment de la découverte et son code partiel.

Pour émettre une lecture ou une écriture, le contrôleur remonte les liens
parentaux jusqu'à une racine. Il place les ports dans un seul vecteur temporaire
réutilisé, puis les renverse pour retrouver l'ordre du trajet. Les liens ne
contiennent aucun accès direct à un sommet caché du simulateur ou du matériel.

### 2.2. Borne

Il y a exactement $n$ représentants et $r+m-n$ routes différées : parmi les
$r+m$ classifications de routes valides, exactement $n$ découvrent un
sommet nouveau. Les sorties et lignes d'adjacence contiennent $r+m$ liens.
Les structures de décodage décrites au §3 utilisent au plus $O(n)$
enregistrements supplémentaires.

Une chaîne de parents contient au plus $n-1$ ports. Une route candidate,
y compris le premier port absent, en ajoute au plus un. Le vecteur temporaire
contient donc au plus $n$ ports lorsque le modèle est respecté. Il en résulte
une mémoire structurelle de

$$
O(n+m+r+1).
$$

Le terme constant couvre notamment le cas sans racine, où $n=m=r=0$. Pour un
graphe non vide, cette borne s'écrit $O(n+m+r)$. Elle inclut les structures
intermédiaires et le résultat compact, mais pas les données internes de la
sonde. C'est une borne en enregistrements et indices, pas une mesure d'octets
alloués ni de mémoire physique.

Le résultat conserve les témoins sous cette forme compacte. La méthode
`Witnesses::route(vertex)` matérialise un seul chemin à la demande. Un appelant
qui conserverait ensuite tous ces chemins sous forme de vecteurs complets
ajouterait sa propre consommation mémoire à la borne du contrôleur.

### 2.3. Témoin de la duplication supprimée

Considérons $n\ge1$ sommets, une racine 0, un port 0 allant de chaque sommet
au suivant, sauf au dernier où il forme une boucle, et un port 1 allant de
chaque sommet vers 0. Le graphe comporte $2n$ arcs.

Dans la représentation antérieure à vecteurs de ports indépendants, les
représentants ont les longueurs $0,1,\ldots,n-1$. Les routes différées ont les
longueurs $1,2,\ldots,n$, auxquelles s'ajoute la boucle de longueur $n$.
La somme des longueurs logiques des vecteurs stockés est donc

$$
\frac{n(n-1)}2+\frac{n(n+1)}2+n=n^2+n.
$$

Pour $n=256$, cela donne **65 792 indices de ports**. Ce calcul ne compte ni
les capacités excédentaires des vecteurs ni leurs métadonnées. Avec les
descripteurs parentaux, le même exemple conserve $n$ représentants,
$n+1$ routes différées et un vecteur temporaire de longueur au plus $n$,
en plus du graphe.

Ce changement de représentation ne raccourcit aucun chemin physique. La
matérialisation d'une route reste proportionnelle à sa profondeur. Aucun gain
de temps, de routage ou de consommation énergétique n'est déduit de cette
preuve mémoire.

## 3. Écrire uniquement les candidats utiles (D)

La découverte est celle du §4.1 de la note initiale : marquer chaque nouveau
sommet dès sa première lecture et différer l'identification des routes qui
renvoient 3. Les représentants sont numérotés à partir de zéro.

### 3.1. Invariant de décodage

Avant la lecture du bit de poids `step = 2^j`, une route différée porte un nombre
de choix $k$ et un code $c$. Sous les hypothèses du modèle, sa cible est un
indice de

$$
C(c,k,j)=\{i:0\le i<k,\ i\equiv c\pmod{2^j}\},
\qquad 0\le c<\min(k,2^j).
$$

Le plus petit candidat est $c$. Il n'y en a plusieurs que si
$c+2^j<k$. La condition utilisée dans le code est l'équivalent

```text
step < choices - code
```

après avoir vérifié `code < choices`. Cette écriture évite une addition
superflue dans le test. Une route satisfaisant cette condition est dite active
pour ce bit. Une route inactive est déjà identifiée et n'exige plus de lecture.

### 3.2. Construction du masque

Pour chaque résidu $c$, on calcule

$$
\operatorname{threshold}[c]
=\max\{k:\text{une route active a le code }c\text{ et }k\text{ choix}\},
$$

avec la valeur 0 si l'ensemble est vide. Après une remise à zéro, écrire
uniquement sur les représentants $i$ tels que

```text
(i & step) != 0
et
i < threshold[i & (step - 1)]
```

Une case absente de la table des seuils vaut 0. Lire ensuite les seules routes
actives, dans leur ordre habituel. Une réponse 1 conserve $c$ ; une réponse 3
ajoute `step` à $c$. Une absence ou une autre phase pendant ce décodage est une
erreur. Le nouveau code doit rester strictement inférieur à $k$.

S'il n'existe aucune route active, terminer le décodage immédiatement, sans
remise à zéro ni écriture supplémentaire. Cette règle concerne les passes de
décodage, pas la remise à zéro initiale de découverte.

### 3.3. Exactitude et comparaison avec le masque complet

Fixons une route active de code $c$, de nombre de choix $k$ et de cible
réelle $i$. L'invariant donne

$$
i\bmod 2^j=c,\qquad i<k\le\operatorname{threshold}[c].
$$

Si le bit $j$ de $i$ vaut 1, les deux conditions du masque ciblé sont
satisfaites et la cible est marquée. Si ce bit vaut 0, la première condition
échoue et elle ne l'est pas. La lecture donne donc exactement le même bit que
le masque complet du §4.1. L'invariant est préservé au bit suivant. Lorsque
chaque route est inactive, chacune possède un seul candidat, d'où les mêmes
cibles et le même graphe reconstruit.

Soit $K_*$ le maximum des nombres de choix de toutes les routes différées,
ou 0 s'il n'y en a aucune. Chaque seuil est inférieur ou égal à $K_*$.
À chaque bit, les représentants écrits forment donc un sous-ensemble de ceux
du masque complet, qui écrivait tous les indices $i<K_*$ dont ce bit valait
1. Une passe omise n'aurait aucune lecture utile. Par conséquent :

- la découverte et le nombre de lectures de décodage sont inchangés ;
- les écritures sont en nombre inférieur ou égal à celui du masque complet ;
- les remises à zéro sont en nombre inférieur ou égal ;
- le graphe et l'ordre des représentants sont inchangés.

Le nombre d'écritures, découverte comprise, reste ainsi majoré par

$$
n+\sum_{i=0}^{K_*-1}\operatorname{popcount}(i),
$$

et le nombre de remises à zéro par

$$
1+\lceil\log_2\max(1,K_*)\rceil.
$$

Les seuils sont indexés par des codes strictement inférieurs à $n$ ; leur
stockage ne change donc pas la borne mémoire du §2. Une réduction du nombre
de commandes ne démontre aucun gain de temps : elle ne mesure ni les parcours
de la table des routes, ni leur matérialisation, ni le coût du transport ou de
la remise à zéro globale.

### 3.4. Deux témoins calculés

**Écritures.** Prendre $n=2^h$ sommets sans port, proposés comme racines dans
l'ordre $0,\ldots,n-1$, puis répéter une de ces racines. Il y a une seule route
différée, avec $n$ choix. Elle exige $h$ lectures de décodage dans les deux
variantes. Au bit $j$, le masque ciblé écrit exactement
$n/2^{j+1}$ représentants. Le total de décodage devient

$$
\frac n2+\frac n4+\cdots+1=n-1,
$$

contre $nh/2$ écritures avec les masques complets. Pour $h=0$, les deux
totaux sont nuls. Les $n$ écritures de découverte s'ajoutent aux deux totaux.

**Remises à zéro.** Prendre trois sommets sans port et les racines
$[0,1,2,1]$. La route répétée a trois choix. Sa première lecture de décodage
renvoie le bit 1, donc son code devient 1. Au bit suivant, `step = 2` et
`choices - code = 2` : elle est déjà identifiée. Le masque complet effectuait
encore une remise à zéro et l'écriture sur l'indice 2, sans lecture. Le masque
ciblé s'arrête. Les coûts de décodage calculés sont respectivement
1 lecture, 2 écritures, 2 remises à zéro et
1 lecture, 1 écriture, 1 remise à zéro.

Ces comptes sont des conséquences des algorithmes sur les graphes décrits,
pas des résultats d'exécution ou des mesures de performance.

## 4. Limites et erreurs explicites

Les limites de `Limits` sont inclusives :

| Champ | Quantité bornée |
|---|---|
| `max_roots` | Nombre de points d'accès transmis au contrôleur. |
| `max_vertices` | Nombre de représentants découverts. |
| `max_edges` | Nombre d'arcs valides découverts, avec multiplicité. |
| `max_route_len` | Nombre de ports d'une commande de lecture ou d'écriture. |
| `max_calls` | Total des appels `reset`, `write` et `read` tentés. |
| `max_route_steps` | Somme des longueurs des routes des lectures et écritures tentées. |

Le nombre de racines est vérifié avant tout appel. Les limites de longueur,
d'appels et de parcours sont vérifiées avant l'émission de chaque commande.
Un appel effectivement tenté compte même si le transport renvoie une erreur.
Une commande refusée avant émission n'incrémente pas ces compteurs. Les sommes
utilisent des additions contrôlées ; un débordement de compteur est une erreur
distincte.

La longueur ne compte pas le numéro de racine. Une lecture à la racine coûte
donc un appel et zéro parcours de port. Une remise à zéro coûte un appel et
zéro parcours dans cette métrique, sans que cela préjuge de son coût physique.
Les routes qui se révèlent absentes sont comptées elles aussi. En particulier,
le premier port absent d'une feuille a une longueur supérieure de un à celle
du chemin représentant cette feuille.

La limite d'arcs mérite un traitement particulier : atteindre exactement
`max_edges` ne doit pas interdire la lecture du prochain port. Si cette lecture
renvoie 0, elle termine la ligne sans ajouter d'arc. Si elle révèle un arc
supplémentaire, le contrôleur renvoie l'erreur de limite avant tout marquage
supplémentaire. Les autres budgets continuent à s'appliquer à cette lecture.
La limite de sommets est également vérifiée avant le marquage d'un nouveau
représentant.

Une limite de sommets seule ne borne pas une sonde qui annoncerait une suite
infinie de ports vers un sommet connu. Les limites d'arcs et d'appels traitent
ce cas. Elles ne peuvent pas interrompre un appel de transport qui ne rend
jamais la main : les délais d'exécution relèvent de l'implémentation de la
sonde. `Limits::UNBOUNDED` est réservé aux oracles de laboratoire finis.

Les erreurs distinguent les dépassements de limites, les échecs de transport
avec l'opération concernée, les racines absentes, les phases incompatibles avec
l'étape en cours, les codes hors de leur ensemble de choix et les débordements
de compteurs. Une reconstruction interrompue ne constitue pas un résultat
exact sur l'intégralité du graphe accessible.

## 5. Vérification exécutée le 14 décembre 2026 (V)

Le [vérificateur Rust](../../../verification/reconstruction/verify_graph_probe_bounded.rs)
utilise un parcours en largeur du graphe original comme oracle indépendant.
Le contrôleur ne reçoit jamais cet accès. Chaque graphe reconstruit est comparé
en totalité à l'oracle, et chaque témoin est vérifié sur le graphe original.
Sur les instances d'au plus 65 sommets accessibles, un second oracle maintient
des ensembles explicites de candidats et construit leur union de bits à 1,
sans reprendre la formule des seuils du contrôleur.

Compilation Rust 1.89 avec `-O -D warnings`, puis exécution réussie :

| Contrôle | Résultat |
|---|---:|
| Graphes vérifiés | 197 118 |
| Graphes exhaustifs, 1 à 4 sommets, une racine, degré 0 à 2 | 196 730 |
| Confrontations exactes à l'oracle d'ensembles de candidats | 197 115 |
| Limites exactes, limites réduites et sondes sans port absent | 23 |
| Pannes de transport, phases invalides et racines manquantes | 29 |
| Combinaisons adverses de réponses et de pannes | 983 040 |

Les graphes plus grands sont des exemples déterministes, pas une énumération
exhaustive. Les autres cas comprennent les racines confondues, les composants
inaccessibles, les ports parallèles, les boucles et toutes les cibles possibles
sur plusieurs tailles voisines de puissances de deux. Les deux témoins du §3.4
sont vérifiés.

### 5.1. Commandes sur le même corpus

La colonne initiale est calculée par les formules exactes du §4.1 de la note
précédente, sur les mêmes graphes et le même ordre de découverte. Le nouveau
protocole est effectivement exécuté. Les comparaisons sont imposées pour
chaque instance, pas seulement sur les totaux.

| Mesure | Masques complets initiaux | Masques ciblés |
|---|---:|---:|
| Lectures | 2 662 724 | 2 662 724 |
| Écritures | 1 088 504 | 1 015 482 |
| Remises à zéro | 493 369 | 487 456 |

Les réductions sont de **6,71 % des écritures** et **1,20 % des remises à zéro**,
selon $100(1-\mathrm{nouveau}/\mathrm{initial})$. Elles sont strictes sur
22 769 graphes pour les écritures et 5 913 graphes pour les remises à zéro.
Ce sont des comptes de commandes, sans mesure de temps ou d'énergie.

### 5.2. Cycle profond et stockage des chemins

Un cycle orienté de **4 096 sommets**, à une racine et un port par sommet,
est reconstruit exactement. Il utilise **8 205 lectures, 8 191 écritures et
13 remises à zéro**. La variante initiale aurait 28 672 écritures d'après sa
formule, avec les mêmes lectures et remises à zéro.

Les représentants sont conservés dans **4 096 enregistrements compacts**, avec
une seule route différée. Le plus long trajet émis contient 4 096 ports. Les
anciens vecteurs stockeraient $4096\times4095/2+4096=8\,390\,656$ indices de
ports pour ces mêmes représentants et cette répétition. La nouvelle arène
utilise un seul tampon pour matérialiser les commandes. Ce constat porte sur
les structures, sans convertir des types de tailles différentes en un rapport
de mémoire physique.

### 5.3. Réponses adverses

Le [module adversaire](../../../verification/reconstruction/bounded/adversary.rs)
énumère les $4^8$ suites de huit phases parmi 0, 1, 2 et 3, avec 0, 1 ou 2
racines, et une panne au premier, deuxième, troisième ou huitième appel, ou
aucune. Après les huit réponses, il continue à renvoyer 3. Les limites sont
fixées à quatre sommets, six arcs, quatre ports par route, vingt appels et
seize traversées de ports.

Les **983 040 combinaisons** respectent les limites sans panique ; leurs
compteurs correspondent aux appels réellement observés par l'adversaire.
**277 341** sont acceptées au sens de la cohérence structurelle et des
compteurs. Cette acceptation ne prouve pas qu'un graphe statique réel ait
produit la suite : elle illustre précisément la limite du §1.

### 5.4. Reproduction et intégration à la CI

Depuis la racine du dépôt, sans dépendance tierce :

```sh
rustc --edition=2021 -O -D warnings verification/reconstruction/verify_graph_probe_bounded.rs -o /tmp/fep-probe-bounded
/tmp/fep-probe-bounded
python3 -B ci/replay.py
```

Le [certificat déterministe](../../../results/reconstruction/graph_probe_bounded.json)
enregistre tous les compteurs. Le manifeste `ci/fep-replays.json` impose leur
rejeu dans la CI scientifique, avec les certificats historiques inchangés.
Les vérifications finies complètent les preuves et ne constituent pas une
qualification matérielle du protocole.
