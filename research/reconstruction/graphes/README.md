# Reconstruire un graphe avec la phase FEP

Note expérimentale du 13 décembre 2026. La loi de phase reste celle de FEP 6.0. Les commandes de test et la mémoire locale constituent une instrumentation supplémentaire. Le modèle de mesure détermine ce que l'on peut prouver.

## 1. Deux graphes différents ont la même réponse passive (D)

Une porte calcule ET et, sur une voie indépendante, applique la même opération de phase $x*y=f_4(x,y)$ que les autres portes. L'expérimentateur choisit librement les bits et les phases aux entrées, puis observe le bit et la phase à la sortie. Les quatre entrées $a,b,c,d$ sont nommées.

| Porte | Circuit A | Circuit B |
|---|---|---|
| $u$ | $(a,c)$ | $(a,c)$ |
| $v$ | $(b,c)$ | $(d,u)$ |
| $w$ | $(u,v)$ | $(b,u)$ |
| sortie | $(d,w)$ | $(v,w)$ |

Les deux calculent $a\land b\land c\land d$. Dans B, la sortie de $u$ alimente deux portes. Dans A, chaque porte interne alimente une seule porte. Aucun renommage ne supprime cette différence. Les quatre portes de chaque circuit sont utiles au sens de l'accessibilité et portent des fonctions booléennes distinctes au sein du circuit.

**Preuve pour la phase.** Le résultat $x*y$ est $x$ à parités égales et $y$ sinon. Sa parité est donc celle de $y$. Posons $U=a*c$. Dans A, $U$ et $b*c$ ont même parité. La sortie vaut $d*(U*(b*c))=d*U$. Dans B, $d*U$ et $b*U$ ont même parité. La sortie vaut $(d*U)*(b*U)=d*U$. L'égalité est ponctuelle sur toutes les entrées. Même une stratégie adaptative reçoit ainsi le même historique par récurrence. Cette obstruction subsiste si le nombre de portes est connu.

Plus généralement, pour toute loi locale déterministe sans identité de composant, dupliquer un calcul partagé en recopiant ses entrées conserve toutes les valeurs finales dans un circuit acyclique. Ce second argument autorise un changement de taille. Le premier l'évite. Le [résultat sur les arbres ordonnés](../../../docs/source/FEP_niveau1_separation_exacte_K4.md) suppose des feuilles indépendantes. Le partage retire cette liberté.

## 2. Modèle actif et hypothèses (D)

On considère un multigraphe orienté fini statique. On explore en remontant les fils depuis une liste ordonnée de $r$ sorties, éventuellement confondues. Chaque sommet porte des ports entrants contigus $0,\ldots,d-1$ dans un ordre stable, avec $d$ inconnu et éventuellement nul. Plusieurs ports peuvent mener à la même source. Un chemin est un numéro de sortie suivi d'un mot de ports. On veut retrouver les sommets et les fils, à renommage près, en conservant les sorties et les ports. La taille, les identifiants internes, les degrés et les voisins sont cachés.

Le dispositif auxiliaire transporte une impulsion le long du chemin demandé. Chaque relais consomme un numéro de port. L'impulsion se perd si le port manque. L'accès peut repartir de toute sortie. Une lecture renvoie uniquement une phase, avec 0 réservé à une route invalide. Le dispositif doit assurer ce retour ou un délai d'attente fiable. Les chemins sont finis même sur un cycle. On ne suppose aucune valeur logique stationnaire sur une boucle.

Chaque sommet possède un registre auxiliaire remis à 0 au début d'un essai. Après remise à zéro, on peut envoyer plusieurs impulsions d'écriture. Seul le terminus reçoit une écriture $s\leftarrow f_4(s,3)$. La dernière impulsion lit $f_4(s,1)$ à son propre terminus. Les relais ne marquent rien et les écritures ne renvoient aucune information. Le contrôleur ne peut ni désigner un sommet par son numéro caché ni lire ses ports directement.

| État du terminus | Réponse |
|---|---|
| Chemin invalide | 0 |
| Aucun marquage | $f_4(0,1)=1$ |
| Au moins un marquage | $f_4(3,1)=3$ |

En effet $f_4(0,3)=f_4(3,3)=3$. Un seul bit persistant par sommet suffit entre remise à zéro et lecture. Cela exclut le matériel de routage. **Minimalité limitée à ce schéma** avec une écriture et une lecture de la forme $s\gets f_K(s,w)$ et $f_K(s,b)$ à constantes fixes. Pour $K=2$ la loi projette sur son premier argument et l'écriture ne change rien. Pour $K=3$ elle projette sur son second argument et la lecture ignore la marque. Quatre est donc le premier module entier admissible pour ce schéma. Un bit classique directement inscriptible et lisible suffirait également. Aucun gain matériel propre à FEP n'est déduit.

## 3. Théorème de reconstruction active (D)

**Tout graphe de ce modèle est reconstructible exactement sur sa partie accessible depuis les sorties.** Aucun majorant préalable du nombre de sommets ou du degré n'est nécessaire. Le résultat couvre les cycles, boucles, ports parallèles, partages internes, sorties multiples et entrées communes.

Maintenir une liste de chemins représentants $p_1,\ldots,p_k$ aux extrémités distinctes. Pour classifier une route $q$, faire $b(k)=\max(1,\lceil\log_2(k+1)\rceil)$ essais, sauf arrêt anticipé sur route invalide. À l'essai $j$ (bit de poids $2^j$), remettre à zéro, écrire au bout de tous les $p_i$ dont le bit $j$ de $i$ vaut 1, puis lire $q$.

- Une phase 0 signale un port absent.
- Sinon décoder 1 comme bit nul et 3 comme bit un. Le nombre lu est $i$ si $q$ atteint le sommet de $p_i$.
- Si tous les bits sont nuls, la route est valide et atteint un nouveau sommet. Ajouter $q$ à la liste.

Les nombres $1,\ldots,k$ sont attribués par l'expérimentateur aux chemins déjà découverts. Aucun identifiant n'est stocké dans les composants. La table de phase prouve le classement, y compris pour $k=0$.

Classifier les sorties, puis traiter chaque représentant une seule fois dans l'ordre de découverte. Pour le représentant $p$, classifier les extensions $p0,p1,\ldots$ jusqu'au premier port absent. Enregistrer chaque source dans l'ordre. L'invariant de distinction des représentants est préservé à chaque ajout. Une boucle ou une reconvergence renvoie un indice connu. Il y a au plus $n$ ajouts et chaque degré est fini, donc l'algorithme termine. Par induction sur la longueur d'un plus court chemin depuis les sorties, chaque sommet accessible est découvert. Le classement et la contiguïté des ports garantissent alors une bijection préservant chaque arête, sa multiplicité, son port et les sorties.

Ajouter un composant inaccessible conserve toute réponse possible. La restriction d'accessibilité est donc nécessaire. Tout graphe orienté fini peut être couvert en fournissant suffisamment de points d'accès. Un graphe non orienté peut être représenté par deux arcs opposés par arête avec une convention explicite pour les boucles. Les noms externes des sommets et les attributs cachés ne sont pas restitués par la topologie seule.

## 4. Coût et limite d'information (D)

Pour $n$ sommets accessibles et $m$ fils, il y a exactement $r+m+n$ classifications, dont $n$ échecs au premier port absent. Le nombre de phases lues est au plus $(r+m)b(n)+n$. La borne compte les lectures. Chaque lecture nécessite aussi une remise à zéro, jusqu'à $n$ écritures et le routage de chemins de longueur au plus $n$. Le temps total ne se réduit donc pas au nombre de lectures.

Cette croissance en lectures est optimale en ordre de grandeur dans le pire cas à degré deux et une sortie. Prendre une chaîne de $n$ sommets depuis la sortie par le port 0, puis au port 1 de chaque sommet, y compris le dernier, choisir une cible quelconque. Pour rendre la chaîne conforme à la contiguïté, le port 0 du dernier revient à lui-même. Les distances le long du port 0 fixent tous les sommets. Il reste $n^n$ graphes non isomorphes. Une lecture donne au plus trois réponses et les écritures sont muettes. Tout arbre de décision exact a donc profondeur maximale au moins $\lceil n\log_3 n\rceil$. Même dans le cas acyclique, on peut limiter les seconds ports des $n-2$ premiers sommets aux destinations strictement après leur successeur, soit $(n-2)!$ possibilités. Cette borne ne porte ni sur les écritures ni sur la consommation.

### 4.1. Mutualiser les écritures avec des lectures non destructives (D)

Si chaque lecture préserve les marques et si plusieurs impulsions de lecture et d'écriture peuvent alterner entre deux remises à zéro, on peut séparer découverte et identification. Cela réduit le coût maximal des écritures de $O(n(r+m+n)\log(n+1))$ à $O(n\log(n+1))$ pour $n\ge1$.

1. Remettre à zéro une fois. Parcourir les mêmes sorties et extensions que précédemment. Au retour 1, ajouter le nouveau représentant et le marquer immédiatement. Au retour 3, garder la route et le nombre $k$ de représentants connus à cet instant. Au retour 0, arrêter la ligne. Par induction, les marques désignent exactement les sommets découverts. On obtient les mêmes représentants dans le même ordre, sans encore connaître la cible des routes différées.
2. Numéroter les représentants à partir de **zéro** dans cette variante. Soit $K_*$ le maximum des $k$ différés, ou 0 si aucun. Pour chaque position binaire de $K_*-1$, en commençant par le bit faible, remettre à zéro et marquer parmi les $K_*$ premiers représentants ceux dont ce bit vaut 1. Lire avec ce même masque toutes les routes différées encore ambiguës. Si $K_*\le1$, aucune passe n'est nécessaire.
3. Après $j$ bits lus, les indices possibles sont les entiers de $[0,k)$ congrus au code partiel $c$ modulo $2^j$. Le plus petit vaut $c$. Dès que $c+2^j\ge k$, l'indice est déterminé. La cible était déjà connue lors de la découverte, donc elle ne peut pas être un sommet ajouté ultérieurement.

**Coûts exacts.** Pour une route différée de cible $i$ parmi $k$ choix, l'arrêt intervient au plus petit $j$ tel que $2^j>\max(i,k-1-i)$. En effet les concurrents les plus proches sont $i\pm2^j$. Le total des lectures est donc $r+m+n$ plus la somme de ces $j$. Les écritures sont au nombre de $n+\sum_{i=0}^{K_*-1}\mathrm{popcount}(i)$, les remises à zéro au nombre de $1+\lceil\log_2\max(1,K_*)\rceil$. Le nombre de routes différées vaut $r+m-n$. Le contrôleur doit les conserver en mémoire et garantir la stabilité des chemins jusqu'à la fin des passes.

## 5. Porte logique et portée scientifique

Une extension facultative distingue ET, OU et XOR sur un sommet binaire. Il faut pouvoir isoler ses deux entrées en mode test, les forcer localement aux couples $(1,1)$ puis $(1,0)$ et convertir le bit de sortie en impulsion de marquage. Lire au même chemin après chaque essai. Les réponses décodées sont respectivement 10, 11 et 01. Ce mode ajoute deux lectures par porte et exige une intervention locale supplémentaire. Si les deux ports sont normalement reliés au même fil, il faut pouvoir les forcer séparément.

Ce protocole est une expérience d'identification active. Il ne démontre ni l'apprentissage autonome d'un circuit masqué à partir de ses seuls exemples ni la supériorité de FEP sur un autre dispositif de marquage. Une topologie observable peut servir de vérité de référence pour évaluer un apprenant distinct.

L'exploration de graphes anonymes par marquage est classique. Voir M. A. Bender, A. Fernández, D. Ron, A. Sahai et S. Vadhan, [The Power of a Pebble: Exploring and Mapping Directed Graphs](https://doi.org/10.1006/inco.2001.3081), 2002. Le modèle ici autorise le redémarrage depuis les sorties, la remise à zéro globale et plusieurs sommets marqués simultanément. Les bornes de ces modèles ne sont pas interchangeables. Aucune priorité bibliographique revendiquée.

## 6. Vérification finie (V)

Le [programme Rust](../../../verification/reconstruction/verify_graph_probe.rs) sépare le contrôleur du simulateur par une interface de trois fonctions. Après reconstruction, un parcours simultané vérifie la bijection dans les deux sens, chaque port et chaque sortie. Une [référence JavaScript](../../../verification/reconstruction/verify_graph_probe.js) calcule directement la numérotation en largeur en ayant accès aux sommets et prédit le coût des masques par comptage de bits. L'empreinte 32 bits sert de contrôle de régression supplémentaire. Chaque graphe est comparé en Rust sans utiliser cette empreinte comme preuve d'égalité.

Pour $n=1,2,3,4$, une sortie au sommet 0 et tous les sommets numérotés, chaque ligne possède $1+n+n^2$ choix de longueur 0, 1 ou 2. La somme des puissances $(1+n+n^2)^n$ vaut 196 730. Ces entrées incluent des renommages et des parties inaccessibles. Quinze cas supplémentaires couvrent les deux témoins passifs, les deux variantes de partage ci-dessous, le degré cinq avec sorties répétées, le retrait d'un composant caché, le cas sans sortie et huit graphes cycliques jusqu'à 256 sommets.

**Contrôle du marquage.** Soient deux portes physiques distinctes $u_0,u_1$ de mêmes entrées $(a,b)$ et de même loi. Trois sorties sont portées par des portes d'entrées $(u_{i_j},c_j)$ avec $j=0,1,2$. Comparer les vecteurs $i=(0,0,1)$ et $i=(0,1,1)$. Tous les chemins ont la même validité et toutes les valeurs passives coïncident. Écrire depuis la sortie 0 au port 0 puis lire depuis la sortie 1 au port 0 donne 3 pour le premier graphe et 1 pour le second. Le contrôle détecte réellement l'identité physique malgré des fonctions identiques.

| Mesure | Résultat |
|---|---:|
| Instances vérifiées sur leur partie accessible | 196 745 |
| Dont instances entièrement accessibles | 70 054 |
| Sommets accessibles cumulés | 565 376 |
| Fils accessibles cumulés | 968 838 |
| Lectures de topologie | 2 681 879 |
| Écritures de topologie | 4 264 709 |
| Lectures de topologie mutualisées | 2 619 571 |
| Écritures de topologie mutualisées | 997 607 |
| Remises à zéro mutualisées | 490 947 |
| Vérifications facultatives de type de porte, trois par sommet binaire | 1 291 560 |
| Tables du témoin A/B | 16 lignes booléennes et 256 lignes de phase |

Les deux reconstructions sont comparées en totalité sur chaque instance. Par rapport au §3 avec une remise à zéro par lecture, la variante du §4.1 réduit sur ce banc les écritures de 76,61 %, les lectures de 2,32 % et les remises à zéro de 81,69 %. Chaque réduction est calculée par $100(1-\mathrm{nouveau}/\mathrm{initial})$. Ce sont des comptes de commandes, sans mesure de temps, de mémoire du contrôleur ou de dépense énergétique.

Les compteurs de topologie excluent les essais de type et les sondes d'illustration. Les tests de type isolent chaque porte successivement sous les trois lois. Les graphes de 7 à 256 sommets sont des exemples déterministes, sans exhaustivité à ces tailles. Le cas général repose sur la preuve du §3.

Depuis la racine du dépôt, avec Rust 1.89 et Node 22, sans paquet supplémentaire, les deux commandes de vérification donnent les mêmes compteurs que le [certificat](../../../results/reconstruction/graph_probe.json).

```sh
rustc --edition=2021 -O verification/reconstruction/verify_graph_probe.rs -o /tmp/fep-graph-probe
/tmp/fep-graph-probe
node verification/reconstruction/verify_graph_probe.js
```

## 7. Suite du 14 décembre 2026 : contrôleur borné

Le [noyau Rust `probe.rs`](probe.rs) conserve le modèle ci-dessus et ajoute une
représentation compacte des routes, des masques de décodage ciblés et une API
avec limites et erreurs de transport. Les [preuves, résultats et commandes](BOUNDED_CONTROLLER.md)
décrivent ce prolongement. Le présent certificat et ses deux vérificateurs
restent la référence de la variante mutualisée initiale.
