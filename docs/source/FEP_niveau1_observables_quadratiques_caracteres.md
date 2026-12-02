# FEP — Observables quadratiques et restitution des caractères pairs

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR64 et PR68–75. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Comptage pondéré intrinsèque (D)

Conserver α=q/p réduit, le domaine attractif 2≤q<p/2 et les coupures α<j/m déterminées par C_m<2j (PR64, PR75), avec m≥3 et j unité modulo m dans {1,...,m−1}. Pour j<m/2, observer le nombre de profils admis et la somme de leurs numérateurs q. Ajouter formellement au nombre et à la somme le terme 1_(jp>m), qui représente le bord q=1 exclu de la dynamique du couple minimal.

Les observables corrigées sont
    a_j(p)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) 1,
    v_j(p)=Σ_(q≥1,mq<jp,pgcd(q,p)=1) q.

Pour j>m/2, ces expressions sont des prolongements arithmétiques, non des observations de délais répulsifs. Le poids q peut être obtenu exactement par la calibration du paramètre rationnel sur un registre de p phases (PR64 : C_p=2q sur le domaine attractif). Il ne s'agit pas de mesurer une amplitude physique. Les mêmes profils existent sous l'unité par les copies M=p/(mp'+q), p' entier positif, et pour K négatif par |K|.

## 2. Extraction exacte du noyau quadratique (D)

Écrire id(n)=n, ν(n)=n μ(n), * la convolution de Dirichlet, δ_1 son unité. Poser b_j(p)=floor((jp−1)/m), r=r_m(jp)∈{1,...,m} avec jp=mb_j+r. Définir K_m(v)=r_m(v)(r_m(v)−m), également égal à r_0(r_0−m) pour le résidu r_0∈{0,...,m−1}.

La décomposition unique par le pgcd donne b_j=1*a_j. Pour le comptage pondéré, le poids d'un couple dilaté par d est multiplié par d, d'où
    b_j(b_j+1)/2=id*v_j,
    v_j=ν*[b_j(b_j+1)/2].
Ici le produit b_j(b_j+1) est ponctuel. On a ν*id=δ_1. En outre ν*(id·b_j)=id·a_j et ν*id²=id·φ (le point et le carré sont ponctuels).

La combinaison
    Q_j(p)=2m² v_j(p)−2mj p a_j(p)+j² p φ(p)−mj δ_1(p)
vérifie exactement
    Q_j=ν*K_m(j·).

Preuve : développer 2m²·b_j(b_j+1)/2−2mj p b_j+j²p²−mjp = r²−mr, puis convoluer avec ν. Il faut conserver la correction δ_1, notamment aux petites tailles.

K_m(−v)=K_m(v), y compris v divisible par m. Par conséquent Q_(m−j)=Q_j pour tout p. Seules les coupures de la moitié attractive doivent être observées. Cette symétrie est celle du noyau quadratique, et non le carré du résidu R_j de PR75 : en général Q_j≠R_j².

## 3. Décomposition générale et restitution (D)

Pour χ caractère modulo m, U_m le groupe des unités, poser
    d_(m,χ)=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) K_m(j),
    V_χ=φ(m)^(-1) Σ_(j∈U_m) conj(χ(j)) Q_j.

Pour chaque diviseur k de m auquel χ descend, définir χ_k sur U_k, prolongé par zéro hors des unités (χ_1=1 partout), et d_(k,χ_k) par la même formule, avec K_1=0. Alors
    V_χ=Σ_(k|m, χ descend à k) (m/k)² d_(k,χ_k) δ_(m/k)*(ν*χ_k).

Preuve : pour v, g=pgcd(v,m), k=m/g et v'=v/g, K_m(jv)=g² K_k(jv'). Le morphisme de réduction U_m→U_k est surjectif (PR75). La moyenne pondérée par conj χ s'annule sur les fibres si χ n'est pas trivial sur le noyau ; sinon elle vaut g² d_(k,χ_k)χ_k(v'). Le prolongement par zéro réalise précisément le secteur pgcd(v,m)=g. Convoluer par ν donne la formule. Aucune hypothèse de cyclicité de U_m n'est nécessaire.

Si χ est primitif, seul k=m subsiste :
    V_χ=d_(m,χ) (ν*χ).

Si χ est impair, V_χ=0 par symétrie Q_j=Q_(m−j), pour tout caractère impair, primitif ou non.

Si χ est primitif pair modulo m≥3, il est non principal et d_(m,χ)≠0. En effet K_m(j)=m²[B_2(j/m)−1/6], avec B_2(x)=x²−x+1/6. La constante disparaît par orthogonalité. La série de Fourier absolument convergente de B_2 (NIST DLMF 24.8.1 et 24.8.3), puis la formule de Gauss primitive (27.10.9–11), donnent
    d_(m,χ)=m² G(1,conj χ) L(2,χ)/(π² φ(m)).
Le facteur 2 entre la somme sur les fréquences positives et négatives vient de χ(−1)=1. La somme de Gauss a module sqrt(m), et le produit eulérien absolument convergent de L(2,χ) ne s'annule pas (25.15.2). Cela démontre la non-annulation générale, indépendamment du banc fini.

La signature quadratique normalisée S_χ=V_χ/d_(m,χ)=ν*χ est multiplicative, avec
    S_χ(ℓ^e)=χ(ℓ)^(e−1)(χ(ℓ)−ℓ)
pour ℓ premier et e≥1 (0^0=1). Pour ℓ unité, χ(ℓ) est de module 1 et ne peut égaler ℓ. Pour ℓ|m, le facteur vaut −ℓ si e=1 et 0 sinon. Ainsi S_χ(p)=0 si et seulement si ℓ²|p pour au moins un premier ℓ|m.

Il est possible de retrouver le même invariant J_χ=μ*χ que dans PR75, puisque
    J_χ=φ*S_χ
par φ=μ*id et id*ν=δ_1. Cette dernière convolution porte sur les tailles divisant p, non sur un seul registre. Le noyau quadratique n'est donc pas une nouvelle loi de composition FEP.

Pour Re(s)>2, Σ S_χ(n)n^(−s)=L(s,χ)/ζ(s−1), par convergence absolue. La restitution J_χ redonne L(s,χ)/ζ(s) dans Re(s)>1.

## 4. Complétude des deux canaux (D)

PR75 isole tout caractère primitif impair, avec le noyau linéaire. Le présent théorème isole tout caractère primitif pair de conducteur m≥3, avec le noyau quadratique. Les deux familles ensemble accèdent donc à tous les caractères primitifs non principaux de tout conducteur m≥3, indépendamment de la parité. Pour un caractère imprimitif, on peut passer à son conducteur primitif ; la décomposition sectorielle décrit les observables à module m. Ce résultat ne prétend pas que chaque coefficient imprimitif au module m est non nul.

Pour m premier impair, tous les caractères non principaux sont primitifs. Le noyau linéaire centré engendre par translations multiplicatives le sous-espace impair de dimension (m−1)/2. Le noyau quadratique, après retrait de sa moyenne sur U_m, engendre de même le sous-espace pair de moyenne nulle de dimension (m−3)/2. En effet la transformée de Fourier finie diagonalise les translations et ses coefficients sur les caractères correspondants sont tous non nuls. Les deux espaces sont complémentaires ; leur somme est tout l'espace des fonctions sur U_m de moyenne nulle, de dimension m−2. Ajouter la constante restitue la dimension m−1. Il s'agit du rang de fonctions observables sur U_m, non de la dimension du registre de phase.

Exemples :
- m=5, caractère quadratique χ_5(1)=χ_5(4)=1, χ_5(2)=χ_5(3)=−1. Le coefficient d vaut 1. S_χ=(Q_1−Q_2)/2.
- m=8, caractère pair primitif χ_8(1)=χ_8(7)=1, χ_8(3)=χ_8(5)=−1. Le coefficient d vaut 4. S_χ=(Q_1−Q_3)/8. Ce groupe d'unités est non cyclique.

La non-annulation et les formules de Gauss sont des théorèmes classiques ; la contribution étudiée ici est leur réalisation à partir d'observables FEP pondérées. Il n'y a pas de revendication sur les zéros non triviaux, sur une méthode accélérée de factorisation, ni sur une supériorité algorithmique.

![Complémentarité linéaire et quadratique](../figures/FEP_observables_quadratiques.svg)

Figure : noyaux sur les unités modulo 5, puis dimensions des deux canaux non principaux pour plusieurs premiers impairs. Les poids sont des valeurs arithmétiques exactes.

## 5. Vérification exacte (V)

Le banc couvre tous les modules arithmétiques m de 3 à 32, p≤192, soit 30 modules dont dix groupes d'unités non cycliques. Il construit les caractères par extensions successives depuis des sous-groupes, vérifie les tables multiplicatives et les représente par des polynômes à coefficients entiers réduits modulo Φ_(φ(m)). Le calcul des a_j et v_j est direct par pgcd, puis comparé à la convolution pondérée. Les caractères sont testés par le critère de descente aux diviseurs.

Résultats : 322 caractères (principaux inclus), 99 primitifs pairs et 105 primitifs impairs ; 2 950 395 visites de couples candidats avec répétitions ; 30 912 identités de comptage pondéré et autant de réflexions ; 61 824 projections et 297 063 contributions de secteurs ; 39 168 projections primitives, 30 912 annulations impaires, 19 008 restitutions de J_χ par convolution avec φ, et 100 072 contrôles de multiplicativité des caractères. Les 99 coefficients primitifs pairs sont non nuls ; les coefficients primitifs impairs du noyau quadratique sont nuls. Toutes les assertions ont réussi dans le moteur JavaScript. Le banc porte sur les comptages issus des coupures établies et leurs convolutions, non sur tous les états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_quadratic_character_observables.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR74](https://github.com/Memorithm/FEP/pull/74), [PR75](https://github.com/Memorithm/FEP/pull/75). Sources classiques vérifiées le 2 décembre 2026 : NIST DLMF [24.8.1](https://dlmf.nist.gov/24.8.E1), [24.8.3](https://dlmf.nist.gov/24.8.E3), [27.10.9–11](https://dlmf.nist.gov/27.10), [25.15.2](https://dlmf.nist.gov/25.15.E2) ; T. M. Apostol, Introduction to Analytic Number Theory, 1976. Priorité bibliographique de l'articulation FEP et relecture indépendante non établies. Rejeu distant requis. Le noyau normatif et les autres axes demeurent inchangés.
