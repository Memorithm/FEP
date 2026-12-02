# FEP — Projections cyclotomiques des comptages et caractères de Dirichlet

Référentiel ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR64 et PR68–74. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Seuils rationnels intrinsèques (D)

Sur un registre attractif α=q/p réduit, 2≤q<p/2, la PR64 définit la suite corrigée w_i=(-1)^floor(2iα), avec correction des zéros (égalité et antipode). Le nombre de changements C_m entre w_0 et w_m vaut floor(2mα). Pour un entier m≥3 et 1≤j<m/2 :

    α<j/m  si et seulement si  C_m<2j.

L'égalité est exclue exactement, sans erreur flottante. Ainsi m observations successives de directions suffisent pour toutes les coupures j/m à ce dénominateur. On introduit le comptage de ligne A_(m,j)(p) des profils q≥2 vérifiant m q<j p, puis la correction du bord q=1 :

    a_(m,j)(p)=A_(m,j)(p)+1_(jp>m).

Le terme ajouté est purement arithmétique. Le comptage corrigé vaut #{q≥1: mq<jp, pgcd(p,q)=1}. Pour j/m<1/2, seules des phases attractives sont nécessaires ; on ne suppose pas que ces seuils correspondent tous à des délais τ.

En particulier, les seuils entiers L multiples de 4 qui manquaient dans la loi de τ sont observables par h=floor(p/(2q))+1 : pour L=4v, α<1/L équivaut à h≥2v+1 sur q≥2, car l'égalité p=Lq est impossible en fraction réduite avec q≥2. Cela résout notamment l'accès à L=4. La calibration C_m offre une autre méthode, incluant la frontière exacte pour q=1 si elle est considérée séparément.

## 2. Convolution du résidu et symétrie (D)

Fixer m≥3. Pour chaque j∈U_m=(Z/mZ)^×, représenté dans {1,...,m−1}, définir formellement a_(m,j) par le même comptage primitif, même si j>m/2. Posons r_m(v)=1+((v−1) mod m), le représentant dans {1,...,m}. Alors

    b_(m,j)(p)=floor((jp−1)/m)=(jp−r_m(jp))/m,
    a_(m,j)=μ*b_(m,j),
    R_j(p)=j φ(p)−m a_(m,j)(p)=(μ*r_m(j·))(p).

La convolution provient de la décomposition unique par le pgcd. Puisque j est inversible, r_m(jv)+r_m(−jv)=m(1+1_(m|v)). En convoluant avec μ :

    R_j(p)+R_(m−j)(p)=m(δ_1(p)+δ_m(p)).

Ici δ_d(p)=1 si p=d, 0 sinon. Les observations dans la moitié attractive j<m/2, plus φ (accessible à L=2), déterminent donc la totalité des R_j, sans observer les profils répulsifs. Les valeurs à p=1 et p=m sont des corrections exactes, non des termes négligeables.

## 3. Projection générale sur un caractère (D)

Pour un caractère χ de Dirichlet modulo m, prolongé par zéro hors des unités, poser

    c_(m,χ)=(1/φ(m)) Σ_(j∈U_m) j conjugue(χ(j)),
    W_χ(p)=(1/φ(m)) Σ_(j∈U_m) conjugue(χ(j)) R_j(p).

La somme est une projection de Fourier finie sur le groupe multiplicatif, pas un spectre d'opérateur d'état FEP. Le théorème suivant vaut pour tout entier m≥3, que U_m soit cyclique ou non.

Pour chaque diviseur k de m tel que χ se factorise par U_k (réduction des unités), noter χ_k le caractère induit sur U_k, prolongé par zéro hors des unités ; pour k=1, χ_1=1 partout et c_(1,χ_1)=1. Alors

    W_χ = Σ_(k|m, χ descend à k) (m/k) c_(k,χ_k) · δ_(m/k) * (μ*χ_k).

Preuve : par linéarité, W_χ=μ*f_χ, où f_χ(v)=(1/φ(m)) Σ conjugue(χ(j)) r_m(jv). Soit g=pgcd(v,m), k=m/g et v'=v/g, unité modulo k. On a r_m(jv)=g r_k(jv'). La réduction U_m→U_k est surjective : on peut relever une unité modulo k en évitant les facteurs premiers de m absents de k par le théorème chinois des restes. Toutes les fibres sont des classes du noyau, de même cardinal. Si χ n'est pas trivial sur ce noyau, la somme de ses valeurs sur chaque fibre est nulle (multiplier par un élément où χ≠1). Sinon χ descend à k et la moyenne sur les unités de m devient celle sur U_k. Le changement de variable jv' donne f_χ(v)=g c_(k,χ_k) χ_k(v'). Avec l'extension par zéro, ce terme est précisément g c_(k,χ_k) (δ_g*χ_k)(v), porté par pgcd(v,m)=g. Addition puis convolution avec μ donnent la formule.

Pour χ primitif modulo m, seul k=m est admissible, d'où

    W_χ = c_(m,χ) (μ*χ).

Pour un caractère pair non principal, χ(−1)=+1 et Σ conj(χ(j))=0. La symétrie de §2 impose W_χ=0 identiquement, même pour les caractères imprimitifs. Cela ne signifie pas que les caractères pairs sont inaccessibles à toute observation FEP : l'annulation est une obstruction spécifique à ces projections linéaires des résidus de coupure.

Pour χ primitif impair, c_(m,χ)≠0. Ce dernier fait est une conséquence classique, extérieure à la FEP : L(0,conj χ)=−(1/m)Σ j conj χ(j), et l'équation fonctionnelle à s=1 relie cette valeur à L(1,χ) avec facteur non nul (somme de Gauss de module sqrt(m) et χ(−1)=−1). Le théorème de non-annulation L(1,χ)≠0 conclut. Référence : NIST DLMF §25.15, équations 25.15.5, 25.15.9 et 25.15.10 (Apostol, 1976) ; module de la somme de Gauss primitive, §27.10. Ces résultats classiques ne sont pas revendiqués comme découvertes.

Ainsi tout caractère primitif impair possède une signature exactement isolable :

    J_χ(p)=W_χ(p)/c_(m,χ)=(μ*χ)(p).

Pour les caractères impairs non primitifs, la décomposition en secteurs de pgcd ci-dessus décrit les contributions ; on peut isoler le caractère primitif de leur conducteur en changeant le dénominateur des observations. On ne suppose pas que le coefficient c_(m,χ) d'un caractère induit soit toujours non nul.

Pour un nombre premier ℓ et k≥1, la signature primitive vérifie

    J_χ(ℓ^k)=χ(ℓ)^(k−1)(χ(ℓ)−1).

Elle est multiplicative, avec convention 0^0=1. Sa nullité détecte exactement un facteur premier ℓ où χ(ℓ)=1, ou une puissance ℓ² divisant p avec ℓ|m. Lorsque χ est complexe la signature est complexe ; il ne s'agit pas de polarités de l'état FEP. Pour Re(s)>1, la série de Dirichlet de J_χ vaut L(s,χ)/ζ(s), par convergence absolue.

## 4. Cas explicites et rang (D)

Modulo 3 : le caractère réel impair de PR74 donne J=6a_(3,1)−2φ pour p>3.

Modulo 4 : χ_4(1)=1, χ_4(3)=−1. Le coefficient normalisé c vaut −1, et

    J_4(p)=4a_(4,1)(p)−φ(p)+2δ_1(p)+2δ_4(p).

Pour p>4, J_4 est nul si et seulement si p contient un premier congru à 1 mod 4 ou si 4|p. Sinon p=2^e ∏_(ℓ≡3 mod 4) ℓ^k, e∈{0,1}, et J_4=(-1)^(e+Σk) 2^ω, où ω compte les premiers distincts congrus à 3 mod 4.

Modulo 5 : choisir χ(2)=i (racine primitive quatrième), donc χ(1)=1, χ(3)=−i, χ(4)=−1. Le coefficient non normalisé Σ j conj χ(j)=−3+i. Pour p>5,

    J_χ(p)=2(R_1(p)−i R_2(p))/(−3+i).

L'autre caractère impair est le conjugué ; le caractère quadratique est pair et son canal s'annule.

Modulo 7 : le caractère quadratique est impair, avec valeurs χ(1)=χ(2)=1, χ(3)=−1 et coefficient non normalisé −7. Pour p>7,

    J_χ(p)=−2(R_1(p)+R_2(p)−R_3(p))/7.

Pour tout m premier impair, tous les caractères non principaux sont primitifs. Les φ(m)/2 caractères impairs ont des coefficients non nuls, et les (φ(m)/2−1) caractères pairs non principaux sont annulés. En termes de Fourier sur U_m, les translations multiplicatives de la fonction centrée j−m/2 engendrent exactement le sous-espace impair, de dimension (m−1)/2 sur C : les coefficients impairs sont non nuls, les autres sont nuls par symétrie, et l'orthogonalité des caractères permet d'isoler chaque composante. Ce rang est celui de la famille de résidus centrés, pas une affirmation de dimension du magma.

![Canaux de caractères et seuils rationnels](../figures/FEP_projections_caracteres.svg)

Figure : observation des seuils unitaires de la moitié attractive et projections modulo 3, 4, 5, 7 ; les canaux pairs non principaux s'annulent dans cette projection.

## 5. Vérification exacte (V)

Le vérificateur utilise les modules arithmétiques m=3,4,5,7,9,11,13,17,19,23,25,27,29,31 (groupes d'unités cycliques dans ce banc), p≤256. Il calcule les directions corrigées par résidus entiers et confronte les coupures aux comptages directs par pgcd, avec bord q=1 traité par correction. Puis il représente chaque caractère par un polynôme en racine primitive d'ordre φ(m), réduit exactement modulo le polynôme cyclotomique, sans trigonométrie flottante. Résultats : 2 223 979 visites de directions, 967 381 contrôles de coupures, 9 973 contrôles de la coupure 1/4 (égalité autorisée uniquement dans le contrôle de h pour q=1) ; 46 080 identités de projection, 43 776 identités primitives, 21 248 annulations paires, 46 080 identités de décomposition par pgcd, 246 825 contributions de secteurs et 23 296 contrôles par factorisation. Tous les coefficients primitifs impairs du banc sont non nuls, et toutes les assertions ont réussi. Les groupes non cycliques sont couverts par la démonstration, pas par ce banc. Les comptages réutilisent la calibration des directions ; ils ne constituent pas une énumération de tous les produits ou états complets FEP.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_dirichlet_character_projections.js

Sources internes : [PR64](https://github.com/Memorithm/FEP/pull/64), [PR68](https://github.com/Memorithm/FEP/pull/68), [PR74](https://github.com/Memorithm/FEP/pull/74). Sources classiques : NIST Digital Library of Mathematical Functions, [§25.15](https://dlmf.nist.gov/25.15), [§27.8](https://dlmf.nist.gov/27.8), [§27.10](https://dlmf.nist.gov/27.10), consultées le 2 décembre 2026 ; T. M. Apostol, Introduction to Analytic Number Theory, 1976. La nouveauté revendiquée dans cette branche est l'articulation des observables FEP avec ces identités, non les propriétés classiques des caractères. Priorité bibliographique et relecture indépendante non établies ; rejeu distant requis. Le noyau normatif et les autres axes de recherche demeurent inchangés.
