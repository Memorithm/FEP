# FEP × Boole A4 — Déficit de localité à l'ordre deux

Note de recherche non normative. Suite d'[A3](FUSION_A3_MARKED_SUBSET_METRICS.md). On conserve les minima c(K,q), g(K,q) et leur différence Delta(K,q)=g-c, en nombre de générateurs élémentaires.

## 1. Théorèmes (D)

Pour tout entier K>=5, en posant m=floor(K/2),

    c(K,2)=m+2,
    c(K,2)<=g(K,2)<=c(K,2)+1.

De plus g(K,2)=c(K,2) pour K impair, pour K divisible par quatre, ainsi que pour K=6,10. Pour les autres K=2 mod 4, K>=14, la borne supérieure est réalisée par un élément local de rang quatre et d'ordre deux. Le certificat fini établit g=c+1 pour K=14,18,...,58 ; cette égalité n'est pas revendiquée au-delà de 58. Pour K<=4, l'ordre deux est absent (chapitre 17).

### 1.1. Borne inférieure cyclique

Supposons un mot de longueur L<=m+1 possédant un cycle de deux points. Utiliser le relèvement monotone entier du §1 d'A2. La permutation échange les deux points, donc son enroulement signé est impair et non nul. La somme des déplacements des deux points est un multiple impair de K, de valeur absolue <=2L<3K. Elle est donc K ou -K. Par réflexion et conjugaison par translation, on peut prendre les positions initiales 0,a avec 0<a<K, les sorties relevées a,K. En effet, sur la suite ordonnée périodique des deux points, l'enroulement +1 impose exactement cette permutation relevée.

Le déplacement de chaque point est au plus L, donc a et K-a sont <=L. À profondeur i, poser E_x=i-x_i et E_y=i-(y_i-a). Les incréments élémentaires étant <=1, ces déficits sont non décroissants, avec valeurs finales L-a et L-K+a. Par conséquent

    K-L <= y_i-x_i = a+E_x-E_y <= L.

Si K=2m+1, cet intervalle est inclus dans [m,m+1] ; si K=2m, il est inclus dans [m-1,m+1]. Or les positions donnant +1 pour un même centre constituent un arc de h=floor((K-1)/2) points consécutifs ; deux tels points ont une séparation circulaire minimale <=h-1. Les intervalles ci-dessus excluent cette possibilité. Aucune lettre ne peut donc faire avancer les deux points simultanément de +1. La somme de leurs déplacements par lettre est <=1, et la somme totale <=L<K, contradiction. Ainsi c>=m+2.

### 1.2. Construction cyclique optimale

Noter [b..c] le mot des cibles consécutives b,b+1,...,c, réduites modulo K.

Pour K=2m+1>=5, partir des deux points relevés 0,m+2. Le mot [m..2m+1] donne au premier +1 à chaque lettre ; au second -1,0, puis m fois +1. En effet, après la première lettre la distance est m, après la seconde m-1 ; le centre est ensuite toujours à distance m du premier et 1 du second. Les sorties sont m+2,K, donc un échange. Pour K=2m>=8, le mot [m-1..2m] part des mêmes points 0,m+2. Les deux premières lettres donnent +1 au premier et -1 au second ; la distance passe de m+2 à m puis m-2. Les m lettres suivantes donnent +1 aux deux : le centre est à distance m-1 du premier et 1 du second. Les sorties sont encore m+2,K. Dans la première lettre, la distance dirigée du second vers le centre est -3, autorisée puisque m>=4. Pour K=6, le mot (2,3,5,0,1) échange 0 et 1, comme le montre le rejeu direct. Toutes ces constructions ont m+2 lettres. □

## 2. Constructions locales universelles (D)

On donne les mots suivants, avec t=floor(K/4), m=floor(K/2). Tous les centres sont réduits modulo K, y compris les centres négatifs.

| Domaine | Mot | Longueur | Rang |
|---|---|---:|---:|
| K=4t+1, t>=1 | [2t..3t] [t-1..2t-1] | m+2 | 2 |
| K=4t+3, t>=1 | [2t+1..3t+1] 0 [t..2t] | m+2 | 2 |
| K=4t, t>=3 | [2t-1..3t-2] (t-3) (3t) [t-1..2t-2] | m+2 | 2 |
| K=4t+2, t>=3 | [2t-1..3t-2] (t-5) (3t) (3t+1) [t-2..2t-2] | m+3 | 4 |

Les cas restants K=6,8,10 ont respectivement pour mots (2,3,5,0,1), (3,4,5,0,1,2), (5,5,6,0,1,2,3), tous de longueur m+2 et de rang deux, échangeant les points de leur image.

### 2.1. Calcul fermé d'un bloc de cibles consécutives

Pour un bloc de n>=1 lettres commençant en b, mettre y=(x-b) mod K dans [0,K-1]. Dans le repère mobile à l'étape i, y_i=(x_i-b-i) mod K ; son évolution est y -> (T_0(y)-1) mod K. Sur 1<=y<=h, elle retranche deux ; à zéro elle envoie sur K-1, qui est fixe ; sur la moitié opposée strictement au-delà de K/2 elle est l'identité. Pour K pair, à y=m elle retranche un, puis les itérations suivantes suivent la première branche. Par induction, le résultat du bloc est (b+n+z) mod K où

    z=K-1                      si y=0,
    z=y-2n si y>=2n, K-1 sinon  si 0<2y<K,
    z=m+1-2n si m+1>=2n, K-1 sinon si 2y=K,
    z=y                        si 2y>K.

Dans la seconde et la troisième ligne, l'éventuel passage par zéro est suivi à la lettre suivante du passage à K-1. La formule est exacte pour toute longueur n.

### 2.2. Vérification analytique des images et de la permutation

Les ensembles ci-dessous sont exprimés modulo K ; les intervalles sont entiers et un intervalle dont la borne inférieure dépasse la supérieure est vide. En appliquant la formule de bloc puis les lettres isolées, on obtient les images intermédiaires suivantes à partir du cercle entier.

* K=4t+1 : après le premier bloc, [t+1,3t] ; après le second, {0,2t-1}. Les images successives de 0 sont t+1,2t-1 ; celles de 2t-1 sont 3t,0. L'image finale est donc échangée.
* K=4t+3 : après le premier bloc, [t+1,3t+1] ; après la lettre 0, [t,2t] union [2t+3,3t+2] ; après le dernier bloc, {0,2t}. Les trajectoires des deux points sont 0 -> t+1 -> t -> 2t et 2t -> 3t+1 -> 3t+2 -> 0.
* K=4t, t>=3 : après le premier bloc, [t,3t-2] union {3t}. Après t-3, l'image est [t-1,3t-5] union {3t-3,3t-1,3t+1}. Après 3t, elle est {t-2,t} union [t+2,3t-4] union {3t-2,3t}. Après le dernier bloc, elle est {0,2t-2}. Les deux trajectoires sont 0 -> t -> t-1 -> t-2 -> 2t-2 et 2t-2 -> 3t-2 -> 3t-1 -> 3t -> 0.
* K=4t+2, t>=3 : après le premier bloc, [t-1,3t-1] union {3t+1}. Après t-5, l'image est [t-2,3t-6] union {3t-4} union [3t-2,3t] union {3t+2}. Après 3t, elle est {t-3,t-1} union [t+1,3t-5] union {3t-3,3t-1,3t,3t+1}. Après 3t+1, elle est {t-4,t-2} union [t+2,3t-4] union {3t-2,3t,3t+1}. Après le dernier bloc, elle est {0,2t-3,2t-2,4t+1}. Les quatre trajectoires aux frontières de blocs sont

      0      -> t      -> t-1  -> t-1  -> t-2  -> 2t-2
      2t-3   -> 3t-3   -> 3t-2 -> 3t-1 -> 3t   -> 4t+1
      2t-2   -> 3t-2   -> 3t-1 -> 3t   -> 3t+1 -> 0
      4t+1   -> t-1    -> t-2  -> t-3  -> t-4  -> 2t-3

  Les deux échanges sont (0,2t-2) et (2t-3,4t+1). Cette permutation de rang quatre est d'ordre deux, pas quatre.

Dans tous les cas, la restriction à l'image finale est bijective et d'ordre deux ; le mot représente directement un élément d'un groupe local. Le critère d'A3 donne donc la borne supérieure universelle, et la borne cyclique inférieure donne l'égalité g=c dans les trois premières familles et les trois petits cas. □

## 3. Exclusion exacte pour les modules K=2 mod 4 (V)

Pour K=14,18,...,58, on montre par exploration finie qu'aucun mot de longueur L=m+2 ne représente un élément local d'ordre deux. La borne supérieure précédente prouve alors g=m+3.

Un élément local d'ordre deux contient un cycle de deux points (la restriction à son image est une permutation non identique d'ordre deux). À la longueur L<K, le relèvement et la réflexion permettent de ramener ce cycle à 0,a -> a,K, avec enroulement +1. On peut choisir le point de départ de manière que 1<=a<=m : échanger le rôle des deux points et translater change a en K-a, en conservant l'enroulement positif et la localité. La contrainte de déplacement donne a>=K-L=m-2. On n'a ainsi que trois valeurs initiales de a à traiter.

Pour chaque a, parcourir tous les mots de longueur L avec l'état (i,x,y,F), où x,y sont les positions relevées courantes et F la table complète des images depuis le début du mot. À chaque lettre, éliminer uniquement une collision modulo K des deux points marqués, ou l'impossibilité d'atteindre a,K en au plus L-i lettres selon le déplacement maximal d'une unité par lettre. La déduplication d'états complets identiques est exacte : les lettres futures ont les mêmes effets sur ces quatre coordonnées. À profondeur L, pour chaque état dont les positions relevées sont a,K, on vérifie la non-bijectivité de F sur son image. Cette recherche couvre toute transformation locale candidate, après conjugaison. Elle n'est ni une recherche aléatoire ni un test limité aux mots de la construction.

| K | c(K,2) | g(K,2) |
|---:|---:|---:|
|14|9|10|
|18|11|12|
|22|13|14|
|26|15|16|
|30|17|18|
|34|19|20|
|38|21|22|
|42|23|24|
|46|25|26|
|50|27|28|
|54|29|30|
|58|31|32|

La conjecture précise restante est donc Delta(K,2)=1 pour tout K=2 mod 4, K>=14. Elle ne découle pas des seules constructions, et l'exclusion finie ne prouve pas cette loi générale. Pour l'ordre deux, en revanche, la majoration universelle Delta<=1 est démontrée et atteinte dès K=14, donc sup_(K>=5) Delta(K,2)=1.

## 4. Certificat et portée (V)

Le banc vérifie directement les constructions cycliques et locales pour les 297 modules 5..301, soit 46552 étapes de mots. Il compare le calcul fermé du bloc aux applications élémentaires sur tous les points de 363528 cas (deux longueurs t,t+1 et quatre centres par module). Les douze exclusions exactes ont traité 776072 états dédupliqués, 879892 extensions admissibles et 33226 visites terminales avec échange des points. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_two_locality.js. Certificat : results/boolean/order_two_locality.json. Les preuves analytiques de c et de la majoration de g sont indépendantes de la borne 301. Les exclusions g=c+1 sont finies jusqu'à 58. Aucun résultat pour le déficit universel aux ordres q>=3 ne découle du théorème d'ordre deux. Les mots de rang quatre montrent pourquoi imposer un rang égal à l'ordre serait une restriction injustifiée pour la métrique locale. Le choix de l'ordre deux est une décision de recherche ; aucune intégration externe, aucun entraînement IA et aucune modification du référentiel normatif. Relecture indépendante et antériorité bibliographique non établies.
