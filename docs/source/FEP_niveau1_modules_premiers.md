# FEP — Modules premiers, super-premiers et stabilisateurs de rotation

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Complément au chapitre 18 et à la PR #17. Aucune loi modifiée. Résultats D (preuve analytique), V (contrôle fini). Le module effectif est K=|module signé| ; dans cette note K est impair et K≥3.

## 1. Définitions

Notons R_s(x)=x+s modulo K. La covariance R_s T_b R_{−s}=T_{b+s} induit une action de C_K sur M_K par conjugaison. Le stabilisateur S(f)={s:R_s f R_{−s}=f} est un sous-groupe de C_K. Il ne faut pas le confondre avec un groupe local de M_K : les rotations non identiques ne sont pas elles-mêmes dans M_K.

Pour h divisant K, soit q=K/h et F(K,h,r) le nombre d'éléments de rang r fixés par R_q, qui engendre le sous-groupe de rotation d'ordre h.

## 2. Théorème de dénombrement des points fixes (D)

Pour K impair≥3 :

- F(K,h,K)=1 ; F(K,h,K−1)=0.
- F(K,h,1)=K si h=1, zéro sinon.
- Pour 2≤r≤K−2, F(K,h,r)=0 si h ne divise pas r.
- Si h divise r, écrire t=r/h. Si 1≤t≤q−2, alors F(K,h,r)=r A(q,t)^2 ; sinon zéro.

Ici A(q,t)=binom(q,t)−(q/t)binom(t,q−t) est le nombre de parties admissibles du chapitre 18, prolongé à t=1 où A(q,1)=q pour q≥3. Pour q=1 aucun t ne satisfait la condition.

Preuve. Si R_q f=f R_q, alors le noyau (ensemble de coupures D) et l'image I sont stables par translation de q. En particulier, I est réunion d'orbites de taille h, donc h divise r. Les ensembles D et I périodiques sont exactement les relevés des parties D', I' de Z/qZ de taille t. Un complément contient deux points consécutifs sur le grand cycle si et seulement si le complément quotient en contient deux, lorsque q≥3. Pour q=1 la seule partie non vide est pleine, impossible au rang considéré. Le théorème 18.1 donne donc A(q,t)^2 couples possibles. Réciproquement, pour chaque couple périodique, la translation de q avance de t blocs dans le noyau et de t positions dans l'image, dans le même ordre circulaire. Chacun des r alignements circulaires commute par conséquent avec R_q ; tous sont dans M_K par le théorème 18.1. On obtient exactement r A(q,t)^2 points fixes. Les constantes sont déplacées par toute rotation non nulle, l'identité est fixe sous toutes les rotations. Pour K=3 seuls ces deux types existent. □

En particulier, pour h>1 et q≥3, le nombre total de points fixes est
1+h [|M_q|−1−q+q²].
Pour h=K, il vaut 1.

## 3. Critère exact de primalité (D)

Pour K impair≥3, les assertions suivantes sont équivalentes :

1. K est premier ;
2. toute transformation non identité a un stabilisateur de rotation trivial ;
3. toute orbite de conjugaison non réduite à l'identité contient exactement K transformations.

Si K est premier, un stabilisateur non trivial devrait être le groupe entier. Le théorème précédent exclut toute transformation non identité fixée par R_1. Si K est composé, prendre un diviseur propre h>1 et q=K/h≥3. Alors F(K,h,h)=h q²>0 : il existe une transformation non identité fixée par une rotation non triviale. La taille d'une orbite est K/|S(f)|. □

Si K est impair composé et p son plus petit facteur premier, le plus petit rang d'une transformation non identité à stabilisateur non trivial est exactement p. En effet, le rang est divisible par l'ordre h>1 d'un tel stabilisateur, donc au moins p ; le théorème donne des témoins au rang p. Le plus grand ordre d'un stabilisateur de rotation non identité est exactement K/p : le groupe entier est exclu et ce diviseur est atteint au rang K/p. Pour K premier le maximum vaut 1.

Exemple K=9 : 27 transformations de rang 3 sont fixées par la rotation de 3. Elles ont chacune un stabilisateur d'ordre 3 et constituent neuf orbites de taille 3. C'est une propriété différente des ordres des groupes locaux, qui sont tous réalisables de 1 à K−2 en module impair.

## 4. Congruence et orbites (D)

Si p≥3 est premier, pour 2≤r≤p−2, l'action des rotations sur les r-parties admissibles est libre : toute partie non vide propre a une orbite de taille p. Ainsi A(p,r) est divisible par p et
N(p,r) ≡ 0 (mod p²),
|M_p| ≡ 1+p (mod p²).
Cette congruence est une conséquence de la primalité, sans réciproque revendiquée.

Plus généralement, posons F_h(r)=F(K,h,r). Le nombre E_h(r) d'éléments dont le stabilisateur a exactement l'ordre h est déterminé par
F_h(r)=sum_{h|d|K} E_d(r).
L'inversion de Möbius donne E_h(r)=sum_{h|d|K} mu(d/h) F_d(r).
Le nombre d'orbites de rang r et de taille K/h est h E_h(r)/K. Cette formule donne une distribution complète des tailles d'orbites sans énumérer M_K.

## 5. Super-premiers : distinction entre le démontré et l'ouvert

Un super-premier au sens retenu est p_(p_n), le nombre premier d'indice premier ; voir OEIS A006450, https://oeis.org/A006450 et Eric W. Weisstein, *Prime-Indexed Prime*, MathWorld, https://mathworld.wolfram.com/Prime-IndexedPrime.html (consultés le 30 novembre 2026).

Les super-premiers 3,5,11,17,31,... ont tous les propriétés du §3, comme les premiers ordinaires 7,13,19,23,29,... (2 est hors du domaine impair de cette note). Leurs stabilisateurs non identité sont tous triviaux ; les groupes locaux sont d'ordres 1,...,K−2 comme pour tous les modules impairs. Le caractère premier de l'indice n'intervient dans aucune de ces formules de symétrie. Cela ne démontre pas qu'aucun autre invariant de FEP puisse différencier ces sous-familles.

Un éventuel effet super-premier reste à établir par une propriété mathématique définie indépendamment de la sélection des indices. Comparer les cardinaux bruts ne suffit pas : la taille croît essentiellement avec K. Une prochaine piste est d'étudier les longueurs minimales des mots, les distributions de fibres et les invariants de dynamique, avec contrôles par module et par classes de congruence. Aucun avantage IA ou caractère cryptographique n'est déduit.

## 6. Contrôles et reproduction

Le vérificateur a réellement exécuté une énumération indépendante par compositions de 182 013 transformations (K=3,5,7,9) et vérifié les 57 nombres de points fixes par rang et diviseur. Il a également vérifié 180 comptages de parties périodiques, les critères arithmétiques sur K impair de 3 à 101 et les congruences premières sur ce domaine. Aucune assertion échouée. Les grands cardinaux de l'extrait de sortie sont des évaluations de la formule, non des énumérations. JavaScript et BigInt sont utilisés pour ce diagnostic ; le noyau FEP est inchangé.

Reproduction : `node verification/FEP_6.0_monoides/verify_prime_symmetries.js`.
Résultats : `results/FEP_6.0_monoides/verify_prime_symmetries.txt`.

Source interne : [chapitre 18](FEP_niveau1_chapitre18.md). La théorie de l'action cyclique et de l'inversion de Möbius est classique ; l'antériorité des formules spécifiques à ce sous-monoïde reste à établir. PDF cumulatif non modifié. La conjecture P paire reste ouverte.
