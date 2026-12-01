# FEP — Seconde couche binaire à l'ordre 16 et dernier facteur cyclique

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #40–45. D : démonstration ; DA : démonstration assistée par certificat exact ; V : recoupement fini. Recherche purement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Résultats (D/DA)

Soit K=2m≥24, B=B_4=E_(T_4) N_16, V=Z^K, W=ker epsilon, L=im B, H=L∩W, G=W/H. Noter v=v_2(K)≥1. Le symbole a désigne dans cette note le plus grand exposant des facteurs 2-primaires de G, et non la valuation commune a_4(K) des PR précédentes (celle-ci vaut 2 sur ce domaine).

**Théorème.** Les K−1 valuations binaires des facteurs de Smith de G sont

(2 répété m−1 fois, 3 répété m−1 fois, a),

où max(3,min(v,11)) ≤ a ≤ min(11,v+2).

En particulier :
- pour K≡2 mod 4, a=3 exactement ;
- pour 2048|K, a=11 exactement ;
- pour 16|K, exactement m−1 facteurs de G ont valuation 3 et un facteur a une valuation au moins 4.

Pour K≥31, la classification impaire de la PR #40 se combine avec ce théorème. En notant d=gcd(K,638512875), les facteurs de Smith de B sont

(4 répété m−1 fois, 8 répété m−1 fois, 2^a d, 16!).

Cette classification intégrale est donc exacte pour K≡2 mod 4, K≥34, et pour 2048|K. Pour les autres cycles pairs, un seul exposant demeure éventuellement inconnu. Les modules pairs inférieurs à 24 ne sont pas traités dans cette note.

L'invariance antipodale de B/4 modulo 2 démontrée dans la PR #45 ne s'étend pas en général à B/4 modulo 4 : le nouveau témoin du §2 la réfute pour tout K pair≥24. L'image modulaire et les réseaux saturés ne doivent pas être confondus : la seconde couche étudiée ci-dessous est définie par une division exacte des éléments divisibles par 8 dans le réseau de contrastes, pas par la division de toutes les colonnes de B par 8.

## 2. Nouveau témoin entier (DA)

Pour K=2m≥24, prendre les seize phases

(0,2,4,5,6,7,m,m+2,m+3,m+4,m+5,m+6,m+7,m+8,2m−2,2m−1).

Noter b la colonne de B évaluée sur ce multiset étiqueté. Le certificat donne exactement

b ≡ 8(e_2+e_6+e_(m+2)+e_(m+4)) mod 16.

En particulier chaque coefficient de b est divisible par 8. Poser z=b/8−(16!/8)e_0∈W : alors 8z∈H, et z mod 2 a le support ci-dessus sans le facteur 8, puisque 16!/8 est pair. Les coordonnées 6 et m+6 ne sont pas égales modulo 16 dans b ; cela réfute une invariance antipodale modulo 16.

Pour m≥24, le calcul est effectué en indices affines am+b modulo K=2m, avec tables de phase fermées à chaque niveau. Une comparaison affine est acceptée seulement si sa pente est nulle ou si le signe strict au seuil 24 coïncide avec celui de la pente. La normalisation des représentants et des différences est contrôlée. Les 16 étiquettes sont partitionnées récursivement en moitiés : chaque bipartition non ordonnée contribue les deux orientations de la loi. Les coefficients sont calculés sur les entiers, non seulement modulo 16. Leur somme vaut 16! ; les termes intermédiaires sont non négatifs et au plus 16! < 2^53. L'arithmétique JavaScript représente donc exactement tous les entiers nécessaires à ce calcul. Pour m=12..23, les colonnes entières sont calculées séparément. La validité sur la famille infinie découle de la constance des signes et non d'une extrapolation.

Le certificat fournit également le moment entier sur les représentants canoniques, M(w)=sum_(i=0)^(K−1) i w_i :

M(b)=16908048357120 m+73229764608000  (m≥24).

Ainsi

M(z)=2113506044640 m+9153720576000.

Les deux coefficients ont des valuations binaires respectives 5 et 11. Il en résulte v_2(M(z))≥min(v+4,11) (avec valuation infinie en cas de zéro). En particulier M(z)≡0 mod 4 et M(z)≡0 mod 2^min(v,8).

Pour le domaine fini, les valeurs exactes de M(z) enregistrées sont :

| K | M(z) |
|---:|---:|
| 24 | 34429735152000 |
| 26 | 36629299156320 |
| 28 | 38742805200960 |
| 30 | 40856311245600 |
| 32 | 42969817290240 |
| 34 | 45083323334880 |
| 36 | 47196829379520 |
| 38 | 49310335424160 |
| 40 | 51423841468800 |
| 42 | 53537347513440 |
| 44 | 55650853558080 |
| 46 | 57764359602720 |

Chacune est divisible par 4 et par 2^v pour le K correspondant ; les douze résidus modulo 2^v ont également été vérifiés numériquement. Les deux congruences sur M(z) sont donc établies sur tout K≥24 pair.

## 3. Filtration des réseaux saturés (D)

Définir S_j={u mod 2W : u∈W, 2^j u∈H}⊆W/2W. Si les facteurs de Smith de H dans W sont d_1,...,d_(K−1), alors

dim_F2 S_j = #{i : v_2(d_i)≤j}.

En effet, dans une base de Smith, la condition d_i|2^j u_i permet une valeur impaire de u_i exactement si v_2(d_i)≤j ; la partie impaire de d_i peut être absorbée par un multiple impair de la coordonnée. Ces espaces sont croissants et invariants par rotation.

Par la PR #43, S_0=S_1=0. Par la PR #45, H⊆4W et

S_2=J_m(W_m), dim S_2=m−1,

où J_m(e_i)=e_i+e_(i+m), W_m est l'hyperplan d'augmentation nulle sur F_2^m. En effet, la division de H par 4 est entière ; la réduction de ses générateurs (colonnes diminuées de 16!e_0, puis divisées par 4) est précisément celle de B/4.

Identifions les vecteurs modulo 2 au module cyclique F_2[X]/(X^(2m)−1). S_2 est l'idéal engendré par

A(X)=(1+X^m)(1+X).

S_3 contient S_2 et le vecteur z du §2, de polynôme

P(X)=X²(1+X⁴+X^m+X^(m+2)).

Le facteur X² est inversible dans le module cyclique. Modulo 1+X^m, P est égal à X⁴(1+X²) ; ainsi aucune racine commune avec A autre que 1 ne peut subsister. Plus précisément

P(X)=X²(1+X)²[(1+X)²+X^m],

dont le dernier crochet vaut 1 en X=1. La multiplicité de 1 dans P est exactement 2, et celle dans A est au moins 2. Puisque X^(2m)−1=(1+X^m)², le PGCD monique des trois polynômes est exactement (1+X)². Les rotations des deux familles engendrent un espace de dimension K−2, le noyau commun de l'augmentation et du moment modulo 2. La dimension se déduit de l'idéal principal engendré par le PGCD dans le module cyclique. Le vérificateur recoupe le PGCD sur tous les K pairs de 24 à 512.

Donc dim S_3≥K−2. Il existe exactement m−1 facteurs de G de valuation 2 et au moins m−1 facteurs de valuation 3 ; un seul facteur au plus peut avoir une valuation supérieure à 3. En rangeant les valuations, on peut toujours écrire (2 répété m−1 fois,3 répété m−1 fois,a) avec a≥3.

Si 16|K, la conservation du moment de la PR #35 impose M(8u)≡0 mod 16 pour 8u∈H, donc M(u) pair. Ainsi S_3 est inclus dans le noyau du moment, de dimension K−2 dans W/2W, et l'inclusion précédente est une égalité. Dans ce cas a≥4. Le résultat ne signifie pas que S_3 est toujours le noyau du moment : lorsque v=1 nous démontrons au contraire S_3=W/2W.

## 4. Action diédrique sur le facteur restant (D)

Par la PR #35, G est annulé par 15!, et le moment circulaire donne une surjection G→Z/gcd(K,15!) Z. On a donc

max(3,min(v,11))≤a≤11.

Soit G_2 la composante 2-primaire de G. D'après §3, le sous-groupe 8G_2 est cyclique d'ordre 2^N, N=a−3≤8. Si N=0, la conclusion est immédiate. Supposons N≥1. Les contrastes d_i=e_(i+1)−e_i engendrent W ; leurs images multipliées par 8 engendrent 8G_2. La rotation R agit sur ce groupe cyclique par une unité lambda modulo 2^N. Comme tous les 8d_i sont les rotations de 8d_0, ce dernier est un générateur. La réflexion J vérifie JRJ^(-1)=R^(-1). Le groupe d'automorphismes d'un groupe cyclique étant abélien, lambda²=1 mod 2^N.

Pour w∈W, écrire son polynôme P_w(X)=sum_i w_i X^i=(X−1)H_w(X) sur Z[X], puisque la somme est nulle. Alors w=H_w(R)d_0, H_w(1)=M(w). Si 8w∈H, la relation 8w=0 dans G_2 implique H_w(lambda)=0 mod 2^N.

Appliquer ceci à z du §2. La réduction de P_z a multiplicité exactement 2 en X=1 (§3), donc H_z'(1) est impair. De plus H_z(1)=M(z) est divisible par 4. Si N≥2, la relation H_z(lambda)=0 mod 4 et le développement H_z(lambda)≡H_z(1)+(lambda−1)H_z'(1) mod 4 imposent lambda≡1 mod 4. La somme des contrastes est nulle, d'où

0 = sum_(j=0)^(K−1) lambda^j = m(1+lambda) mod 2^N.

Si N≥2, 1+lambda a valuation 1. On en déduit N≤v. Si N=1, N≤v vaut déjà puisque K est pair. Le vérificateur contrôle cette conséquence pour toutes les unités de carré 1 et congrues à 1 mod 4 lorsque N≥2, N≤8, K pair 24..512.

Or M(z) est divisible par 2^min(v,8) (§2), donc par 2^N. Le polynôme H_z(lambda)−H_z(1) est (lambda−1) fois un entier impair, car le quotient réduit modulo 2 vaut H_z'(1). On obtient

lambda=1 mod 2^N.

**La rotation agit trivialement sur 8G_2**, y compris lorsque v est grand et que la structure de G_2 entière est encore partiellement inconnue. Ceci n'affirme pas que la rotation agit trivialement sur G_2.

En conséquence, toute relation 8w∈H fournit désormais la congruence M(w)=0 mod 2^N.

## 5. Relation de demi-cycle et borne finale (D/DA)

Reprendre la colonne b' de la PR #45 dont les phases sont

(0,1,1,1,8,m−2,m−2,m−2,m,m+1,m+2,m+3,m+4,2m−3,2m−2,2m−1).

On sait b'≡4(e_0+e_1+e_m+e_(m+1)) mod 8. Posons c=b'/4−(16!/4)e_0∈W, donc 4c∈H. Le nouveau certificat entier calcule son moment complet pour m≥24 :

M(b')=20074431336192 m+11769069312000.

Les deux coefficients sont divisibles par 16. Les douze K pairs 24..46 sont traités exactement et M(b') y est également divisible par 16. Ainsi M(c) est divisible par 4 sur tout le domaine.

Considérons

y=(1/2) sum_(j=0)^(m−1) R^j c.

Cette division est entière : modulo 2, c a le polynôme (1+X)(1+X^m), et sa multiplication par sum_(j=0)^(m−1) X^j donne (1+X^m)²=0 dans le module cyclique de longueur 2m. Comme 4c∈H et H est invariant par rotation, 8y∈H.

Pour les représentants canoniques, la rotation de j crans d'un contraste c modifie son moment de

M(R^j c)=M(c)−K sum_(i=K−j)^(K−1)c_i,

car epsilon(c)=0. D'où

M(y)=m M(c)/2 − (K/2) T,

T=sum_(j=0)^(m−1) sum_(i=K−j)^(K−1)c_i.

Le premier terme est un multiple de K, car M(c) est divisible par 4. Pour la parité de T, seules les quatre coordonnées impaires de c comptent : 0,1,m,m+1. Une seule traverse le raccord du cycle dans cette somme de rotations : m+1, au dernier cran j=m−1. Donc T est impair, et

M(y)≡K/2 mod K.

Cette relation a aussi été vérifiée sur les 15 modules numériques 24..48,64,100.

Si N≥1, §4 donne M(y)≡0 mod 2^N. Or v_2(M(y))=v−1, d'où N≤v−1 et a≤v+2. Si N=0, a=3≤v+2 également. Combiné aux bornes du §4, cela conclut le théorème.

Pour v=1, a≤3 et a≥3, donc a=3 exactement. Pour v≥11, la borne inférieure du moment est 11 et la borne factorielle est 11, donc a=11 exactement. Pour les autres v, les intervalles sont :

| v_2(K) | Intervalle de a |
|---:|---|
| 1 | 3 |
| 2 | 3..4 |
| 3 | 3..5 |
| 4..8 | v..v+2 |
| 9 | 9..11 |
| 10 | 10..11 |
| ≥11 | 11 |

Ces intervalles ne sont pas des affirmations que chaque valeur est réalisée. □

## 6. Réseau image exact dans le cas K≡2 mod 4 (D)

Lorsque K≡2 mod 4 et K≥34, la PR #40 donne la partie impaire de G, et les §3–5 déterminent toute sa partie binaire. Les facteurs de Smith de B sont

(4 répété m−1 fois,8 répété m−1 fois,8d,16!), d=gcd(K,638512875).

L'image entière L est exactement le réseau des z∈Z^K satisfaisant simultanément :

- z_i divisible par 4 pour tout i ;
- z_i≡z_(i+m) mod 8 pour tout i ;
- sum_(i=0)^(m−1) z_i≡0 mod 8 ;
- epsilon(z)≡0 mod 16! ;
- M(z)≡0 mod d.

L'inclusion de L découle des PR #35,43,45. Pour montrer l'égalité, écrire z=4u. La condition u mod 2∈J_m(W_m) impose un indice 2^(m+1) dans Z^K. La somme des coordonnées de u est déjà paire, et 2e_0 appartient à ce réseau, de sorte que la condition epsilon(u)≡0 mod (16!/4) apporte un facteur d'indice 16!/8. La congruence M(u)≡0 mod d apporte un facteur d supplémentaire : 2(e_1−e_0) appartient au réseau avec somme nulle et a moment 2, inversible modulo d impair. L'indice total dans Z^K est

4^K · 2^(m+1) · (16!/8) · d = 2^(5m−2) ·16!·d.

C'est exactement le produit des facteurs de Smith démontrés. L'inclusion est donc une égalité. Pour K divisible par 2048, la classification entière des facteurs est également exacte, mais aucune caractérisation simple du réseau correspondant n'est revendiquée ici.

## 7. Qualification (V/DA)

Deux nouveaux vérificateurs réellement exécutés et archivés :
- verify_perfect16_even_second_binary_layer.js : 2475 entrées de tables affines, 22339 comparaisons certifiées ; une colonne affine entière et 15 relectures entières numériques ; 245 PGCD cycliques et 3430 contrôles de sommes géométriques ; 236976 états de sous-ensembles et 783810460 produits entiers.
- verify_perfect16_adjacent_half_wrap_moment.js : 2091 entrées de tables affines, 18883 comparaisons certifiées ; une colonne affine entière et 15 relectures entières ; 15 contrôles de la somme des rotations et de son moment, 236976 états de sous-ensembles et 693311006 produits entiers.

Les résultats contiennent les colonnes affines complètes, les moments des modules numériques et les compteurs d'exécution. Toutes les assertions finales ont réussi. Une première rédaction du second vérificateur a échoué au test de support K=24 ; le calcul numérique indépendant a confirmé le support, et la rédaction corrigée a été exécutée avec succès. Une exploration aléatoire plus large a atteint sa limite de temps ; elle ne constitue pas un résultat exhaustif. Aucune classification universelle de la forme normale modulo 16 n'est affirmée : les preuves combinent les identités universelles déjà établies modulo 8 avec deux familles de témoins entiers et un argument de groupe cyclique.

Reproduction :
`node verification/FEP_6.0_niveau1_voies/verify_perfect16_even_second_binary_layer.js`
`node verification/FEP_6.0_niveau1_voies/verify_perfect16_adjacent_half_wrap_moment.js`

Résultats : fichiers de mêmes noms avec extension .txt dans results/FEP_6.0_niveau1_voies/.

Sources primaires : [moment et réseau factoriel](FEP_niveau1_smith_equilibre_moment.md), [composantes impaires ordre 16](FEP_niveau1_smith_ordre16_impair.md), [opérateurs divisés](FEP_niveau1_ordre16_operateurs_divises.md), [symétrie antipodale](FEP_niveau1_ordre16_symetrie_antipodale_mod8.md). L'antériorité bibliographique des résultats spécifiques à FEP reste à établir. PDF cumulatif inchangé. Aucun workflow CI exécuté. Le choix de l'approche par saturation, plutôt qu'une énumération universelle modulo 16, est une décision de méthode de recherche. Prochaine priorité : déterminer a pour 2≤v≤10, puis classifier les petits modules pairs et les restrictions impaires restantes.
