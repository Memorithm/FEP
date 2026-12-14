# Conserver les marques entre les passes de reconstruction

Note de développement du **14 décembre 2026**.

Le [contrôleur Rust](probe.rs) peut conserver les marques physiques entre deux
passes de décodage lorsque leur effacement ne changerait aucune réponse utile.
Cette politique complète les [routes compactes et masques ciblés](BOUNDED_CONTROLLER.md).
Le [modèle de sondage actif](README.md) et les lois de FEP 6.0 restent ceux
des travaux précédents.

Le mode ultérieur [`ResetPolicy::ByClass`](CLASS_DECODING.md) réordonne les
classes de candidats et peut encore réduire les remises à zéro. La présente
note et son certificat conservent leur comparaison des deux politiques à
passes synchrones, `EveryPass` et `WhenNeeded`.

## 1. Interface et hypothèses

Le choix est explicite dans l'API :

```rust
pub enum ResetPolicy {
    EveryPass,
    WhenNeeded,
}

pub fn reconstruct_with_reset_policy<P: TryProbe>(
    root_count: usize,
    probe: &mut P,
    limits: Limits,
    reset_policy: ResetPolicy,
) -> Result<Reconstruction, Failure<P::Error>>;
```

| Politique | Décision avant une passe de décodage non vide |
|---|---|
| `EveryPass` | Remettre systématiquement les marques à zéro. |
| `WhenNeeded` | Remettre à zéro si au moins un ensemble candidat encore ambigu est marqué. |

La fonction `reconstruct_bounded(root_count, probe, limits)` appelle la première
politique. Le choix de `EveryPass` conserve donc le protocole et le certificat
précédents. Les deux politiques commencent par la même remise à zéro de
découverte, y compris si aucun décodage n'est ensuite nécessaire.

La preuve suppose un graphe fini statique, des ports stables et contigus, des
chemins dont le routage est indépendant des marques, et les primitives fidèles
suivantes :

- `reset` efface toutes les marques ;
- `write` marque seulement le terminus du chemin et ne supprime aucune marque ;
- `read` conserve les marques et renvoie 1 pour un terminus non marqué, 3 pour
  un terminus marqué, ou 0 pour une route certifiée absente ;
- les marques persistent jusqu'à une remise à zéro et chaque appel termine.

Ces propriétés étaient déjà nécessaires à la découverte et aux masques
mutualisés. La nouvelle politique n'ajoute pas de primitive d'effacement local.
Les erreurs de transport restent distinctes de la réponse 0.

## 2. Un ensemble candidat possède une marque uniforme (D)

### 2.1. Notations

Les représentants sont numérotés à partir de zéro, dans l'ordre de découverte.
Une route différée $r$ conserve le nombre $k_r$ de représentants connus lors
de sa découverte et le code partiel $c_r$. Avant le bit $j$, de poids
$s=2^j$, ses candidats sont

$$
C_r(j)=\{i:0\le i<k_r,\ i\equiv c_r\pmod{s}\},
\qquad 0\le c_r<\min(k_r,s).
$$

Cette route est active si elle possède plusieurs candidats. Comme le plus
petit est $c_r$ et le suivant $c_r+s$, cela équivaut à

```text
step < choices - code
```

après le contrôle `code < choices`. Le booléen interne `marked` conserve la
dernière réponse de marquage de cette route. Il est initialisé à `true` lors
de la découverte.

### 2.2. Invariant

**Avant chaque passe, tous les sommets d'un ensemble candidat encore actif
ont la même marque physique, égale à son booléen `marked`.**

Cet invariant porte sur tous les candidats, et pas seulement sur la cible
réelle de la route. Il n'est exigé que pour les routes encore actives.

Après la découverte, chaque représentant a été marqué dès sa première
rencontre. Toutes les cibles possibles d'une route différée sont donc
marquées, ce qui justifie l'initialisation du booléen.

Supposons l'invariant vrai avant une passe. Si une route active est marquée,
la politique `WhenNeeded` remet les marques à zéro : l'union des ensembles
candidats actifs devient entièrement non marquée. Si aucune route active
n'est marquée, cette union était déjà entièrement non marquée ; les marques
conservées sont hors de cette union.

Le contrôleur émet ensuite exactement le masque ciblé précédent. Pour chaque
résidu $c$, il utilise le seuil

$$
t[c]=\max\{k_r:\ r\text{ est active et }c_r=c\},
$$

avec la valeur 0 si l'ensemble est vide, et marque les indices $i$ vérifiant

```text
(i & step) != 0
et
i < t[i & (step - 1)]
```

Sur chaque $C_r(j)$, ce masque marque exactement les indices de bit $j$ égal
à 1. Les indices de bit nul restent non marqués. La réponse de la route donne
donc le même bit que si toutes les anciennes marques avaient été effacées.

Après une réponse 1, le code reste inchangé et `marked` devient `false`.
Après une réponse 3, le code augmente de `step` et `marked` devient `true`.
Les candidats de la passe suivante sont précisément ceux du bit reçu ; ils
possèdent tous la marque mémorisée. L'invariant est préservé.

Des routes de même résidu peuvent avoir des nombres de choix différents.
Leurs ensembles sont alors emboîtés. Le seuil maximal assure toujours le bon
bit sur chacun d'eux ; l'argument ne suppose pas leur disjonction.

### 2.3. Les routes résolues doivent être ignorées

Une route qui ne possède plus qu'un candidat ne redevient jamais active :
son code ne change plus, tandis que `step` augmente. Son booléen peut donc
devenir périmé après une remise à zéro globale, sans conséquence sur le
décodage.

La décision d'effacer doit examiner **toutes les routes encore actives**, et
uniquement celles-ci. Deux exemples avec des sommets sans port rendent cette
distinction explicite.

| Racines, dans l'ordre | Situation après le bit faible | Décision avant le bit suivant |
|---|---|---|
| `[0, 1, 2, 1, 0]` | La répétition de cible 1 parmi 3 choix est marquée mais résolue ; celle de cible 0 reste active et non marquée. | Conserver les marques. |
| `[0, 1, 2, 3, 1, 0]` | La répétition de cible 1 parmi 4 choix reste active et marquée ; la dernière répétition, de cible 0, est non marquée. | Remettre à zéro. |

Le premier cas interdit de déclencher un effacement à cause d'une route déjà
résolue. Le second interdit de décider à partir de la seule dernière réponse.
Sans effacement dans ce second cas, la cible 1 resterait marquée pendant la
lecture du bit suivant et serait confondue avec la cible 3.

## 3. Nombre exact de remises à zéro (D)

Soit $i_r$ l'indice de la cible réelle d'une route différée. Son nombre de
lectures de décodage est

$$
\ell_r=\min\{\ell\ge0:\ 2^\ell>\max(i_r,k_r-1-i_r)\}.
$$

En effet, après $\ell$ bits, les autres candidats les plus proches seraient
$i_r-2^\ell$ et $i_r+2^\ell$. Ils sont tous deux hors de $[0,k_r)$ exactement
lorsque l'inégalité ci-dessus est satisfaite. Cette expression est aussi la
longueur binaire de $\max(i_r,k_r-1-i_r)$, avec la convention que celle de
zéro vaut zéro.

Posons $J=\max_r\ell_r$, ou $J=0$ si aucune route n'exige de lecture de
décodage. La politique `EveryPass` effectue $1+J$ remises à zéro, découverte
comprise.

Pour `WhenNeeded`, la première passe de décodage exige une remise à zéro,
puisque tous les candidats sont encore marqués par la découverte. Pour
$j\ge1$, une route encore active à la passe $j$ a nécessairement été lue à
la passe $j-1$. Son booléen est le bit $j-1$ de sa cible. Notons
$b_j(i)=\lfloor i/2^j\rfloor\bmod2$.

Le nombre total de remises à zéro vaut donc exactement

$$
R_{\mathrm{needed}}=
\begin{cases}
1,&J=0,\\[4pt]
2+\displaystyle\sum_{j=1}^{J-1}
\mathbf{1}\!\left[\exists r:\ \ell_r>j\ \text{et}\ b_{j-1}(i_r)=1\right],
&J>0.
\end{cases}
$$

Cette formule décrit la trace complète à partir des cibles retrouvées. Le
contrôleur n'a pas besoin de connaître ces cibles à l'avance : il utilise
seulement les codes, les nombres de choix et les réponses déjà reçues.

Pour $J>0$,

$$
2\le R_{\mathrm{needed}}\le J+1.
$$

Le gain maximal est $J-1$ remises à zéro. Pour une seule route différée
nécessitant $h\ge1$ bits, la formule se réduit à

$$
R_{\mathrm{needed}}
=2+\operatorname{popcount}\!\left(i\bmod2^{h-1}\right).
$$

Le dernier bit reçu ne déclenche aucun effacement supplémentaire, puisque
toutes les routes sont alors résolues.

## 4. Prédictions analytiques et portée de l'optimalité (D)

### 4.1. Cycle profond

Le cycle orienté de 4 096 sommets, à une racine et un port par sommet, possède
une seule route différée : elle revient à l'indice 0 parmi 4 096 choix. Elle
nécessite douze lectures de décodage. Tous les bits reçus sont nuls, donc les
onze remises à zéro après la première passe peuvent être omises.

| Mesure sur ce cycle | `EveryPass` | `WhenNeeded` |
|---|---:|---:|
| Lectures | 8 205 | 8 205 |
| Écritures | 8 191 | 8 191 |
| Remises à zéro, découverte comprise | 13 | **2** |

Ces valeurs découlent du protocole et de la preuve ci-dessus. Elles ont
également été vérifiées en exécutant les deux politiques dans le nouveau
[certificat](../../../results/reconstruction/graph_probe_persistent.json),
décrit au §6.

À l'inverse, une seule route de cible 4 095 parmi 4 096 choix reçoit onze
bits faibles égaux à 1 avant son dernier bit. Les deux politiques exigent
alors treize remises à zéro. La réduction n'est donc pas stricte sur tout
graphe.

### 4.2. Optimalité limitée à la politique d'effacement

Considérons les politiques qui conservent les mêmes passes, les mêmes
masques ciblés, les mêmes lectures et la même interprétation des phases,
et choisissent uniquement de conserver ou d'effacer toutes les marques
immédiatement avant chaque passe.

Si tous les ensembles candidats actifs sont non marqués, effacer ne change
aucune réponse de cette passe. Cela ne change pas non plus les marques
uniformes des ensembles candidats issus des lectures. Aucun effacement
supplémentaire à cet endroit ne peut améliorer une décision ultérieure.

Si un ensemble candidat actif est marqué, il contient au moins les indices
$c_r$ et $c_r+2^j$, de bits $j$ respectifs 0 et 1. Sans effacement, les
écritures du masque ne peuvent supprimer la marque du premier. Sa réponse
serait 3 alors que le bit attendu est nul. Une remise à zéro est donc
nécessaire pour garantir les réponses requises pour tous les candidats
encore possibles.

Dans cette classe restreinte de politiques, `WhenNeeded` effectue exactement
les effacements nécessaires. Cette propriété ne prouve pas une optimalité
générale parmi d'autres codes, d'autres masques, des ordres de lecture
différents ou des protocoles disposant d'un effacement local.

## 5. Coûts, budgets et erreurs

Sur une sonde fidèle, lorsque la reconstruction complète réussit, les deux
politiques produisent le même graphe et les mêmes témoins, avec la même
séquence de commandes de lecture et d'écriture. Les longueurs des routes,
les compteurs `reads`, `writes`, `route_steps`, `max_route_len`,
`representative_routes` et `pending_routes` sont identiques.

Seuls `resets` et, par conséquent, `calls` peuvent diminuer :

$$
\mathrm{calls}_{\mathrm{EveryPass}}-
\mathrm{calls}_{\mathrm{WhenNeeded}}
=R_{\mathrm{EveryPass}}-R_{\mathrm{WhenNeeded}}.
$$

Le booléen supplémentaire par route différée préserve la borne de mémoire
structurelle $O(n+m+r+1)$. Ces comptes ne mesurent ni un temps d'exécution,
ni un volume d'écritures physiques effectué par le transport lors d'un reset,
ni une consommation énergétique.

Les mêmes limites inclusives de `Limits` s'appliquent aux deux politiques.
Une reconstruction qui aboutissait avec `EveryPass` et un transport fidèle
sans panne aboutit également avec `WhenNeeded` sous les mêmes budgets.
Un budget d'appels peut autoriser `WhenNeeded` tout en interrompant
`EveryPass`, puisque le premier peut omettre des commandes.

Les marques physiques laissées dans la sonde à la fin peuvent différer entre
les politiques. Un appelant qui veut retrouver un état entièrement non marqué
doit prévoir sa propre remise à zéro et son coût.

Un appel refusé par le budget n'est pas compté ; un appel de transport tenté
puis terminé en erreur est compté. Une erreur interrompt le contrôleur sans
graphe partiel certifié, et aucune remise à zéro de nettoyage n'est ajoutée
au retour. Les compteurs de la trace interrompue sont retournés dans
`Failure`.

Les campagnes de panne doivent tenir compte des commandes supprimées. Une
panne injectée au même numéro global d'appel peut toucher une autre
opération dans les deux politiques. Les égalités de coûts précédentes
concernent les reconstructions complètes d'une sonde fidèle ; elles
n'affirment pas l'identité de ces traces de panne.

Les budgets ne constituent pas une garantie de durée : le contrôleur ne peut
interrompre une primitive qui ne rend pas la main. Les échéances relèvent du
transport. De même, des réponses fausses mais numériquement plausibles ne
suffisent pas à certifier que le graphe observé est resté statique. La
présente preuve est conditionnée au contrat du §1.

## 6. Vérification exécutée le 14 décembre 2026 (V)

Le [vérificateur dédié](../../../verification/reconstruction/verify_graph_probe_persistent.rs)
exécute réellement les deux politiques sur chaque graphe. Le simulateur
conserve les marques entre les commandes et ne les efface que sur un appel
explicite de `reset`. Un parcours en largeur du graphe original fournit un
oracle de topologie indépendant, inaccessible au contrôleur.

Pour les petits graphes, un second oracle conserve les ensembles de candidats
explicites et la marque de chaque représentant. Il vérifie leur uniformité
avant chaque passe et décide l'effacement en examinant les marques de tous
les candidats actifs. Il n'utilise ni le booléen par route du contrôleur ni
la formule des seuils. Les positions des remises à zéro dans les traces sont
comparées à celles de cet oracle. La formule du §3 est confrontée aux
compteurs de tous les graphes, y compris les grands cas.

### 6.1. Comptes sur le même corpus

| Mesure | `EveryPass`, exécuté | `WhenNeeded`, exécuté |
|---|---:|---:|
| Graphes | 197 125 | 197 125 |
| Lectures | 2 671 036 | 2 671 036 |
| Écritures | 1 023 744 | 1 023 744 |
| Traversées de ports demandées | 73 669 518 | 73 669 518 |
| Remises à zéro | 487 490 | **420 397** |
| Appels totaux | 4 182 270 | **4 115 177** |

Cela retire **67 093 remises à zéro**, soit **13,76 %**, et **1,60 % des
appels totaux**, selon `100 × (ancien − nouveau) / ancien`. La réduction est
stricte sur **66 629 graphes**. Ces proportions ne sont pas des gains de
temps mesurés. Les traversées demandées comptent les longueurs des routes,
y compris celles dont un port se révèle absent.

### 6.2. Couverture et grands cas

Le corpus contient les **196 730 graphes exhaustifs** de un à quatre sommets,
avec une racine et un degré de zéro à deux. Les autres cas sont déterministes :
racines confondues, composants inaccessibles, boucles et ports parallèles,
**375 cas à cible unique** autour des puissances de deux et **six cas ciblés**,
dont les deux tuples exacts du §2.3.

Les **197 121 petits cas** comparent les traces complètes des commandes
de lecture et d'écriture, réponses et chemins compris, ainsi que l'oracle des
marques physiques. Pour les quatre grands cas, les traces complètes ne sont
pas conservées afin d'éviter une mémoire de test quadratique. Chaque graphe,
chaque chemin témoin et tous les compteurs restent vérifiés ; la formule de
remise à zéro est confrontée sur les **197 125 cas**.

Deux grands cas explicitent les extrêmes :

- le cycle de **4 096 sommets** revient au représentant 0 et passe de **13 à
  2 remises à zéro** ;
- la chaîne de **4 096 sommets** terminée par une boucle sur le dernier
  représentant conserve **13 remises à zéro** dans les deux politiques.

Dans chacun de ces deux cas, les deux politiques exécutent **8 205 lectures**
et **8 191 écritures**. Les deux graphes sont reconstruits exactement.

### 6.3. Budgets, pannes et marques résiduelles

Le banc vérifie **33 contrôles de limites**, dont les limites exactement
suffisantes et réduites d'une unité ; **89 pannes de transport** injectées à
chaque position des traces sélectionnées ; et **50 contrôles de phases
incompatibles ou de racines absentes**. Pour les limites et pannes de transport
testées, la trace interrompue est comparée au préfixe exact de la trace réussie,
avec ses compteurs et l'opération en cause.

Un cas utilise le même plafond d'appels pour les deux politiques : `WhenNeeded`
réussit et `EveryPass` retourne la limite d'appels. Un autre relance la
reconstruction sur la même sonde sans nettoyage intermédiaire ; la remise
à zéro initiale rend la seconde reconstruction identique à la première.

Le [module adversaire partagé](../../../verification/reconstruction/bounded/adversary.rs)
est également exécuté avec `WhenNeeded` : **983 040 combinaisons** de réponses
et de pannes respectent les limites sans panique. Les **277 341 suites
acceptées** vérifient seulement la cohérence structurelle et les compteurs ;
elles ne certifient pas un monde statique. Le même module conserve son entrée
historique `run()` pour le certificat `EveryPass`.

### 6.4. Reproduction

Compilation et exécution réussies avec **Rust 1.89**, `-O`, `-D warnings` et
`-C overflow-checks=yes`, sans dépendance tierce :

```sh
rustc --edition=2021 -O -D warnings -C overflow-checks=yes verification/reconstruction/verify_graph_probe_persistent.rs -o /tmp/fep-probe-persistent
/tmp/fep-probe-persistent
```

Le [certificat déterministe](../../../results/reconstruction/graph_probe_persistent.json)
est enregistré dans `ci/fep-replays.json`. Le rejeu complet de la CI scientifique
vérifie ses champs avec ceux des certificats historiques. Le certificat du
contrôleur borné précédent a aussi été rejoué intégralement, sans modification
de ses valeurs. Aucune mesure de performance matérielle n'est revendiquée.
