# FEP — Moment circulaire renforcé modulo 4K et classification binaire exacte de l'ordre 16

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Suite des PR #40–46. D : démonstration ; DA : démonstration assistée par certificat symbolique exact ; V : recoupement fini. Recherche exclusivement algébrique des briques élémentaires. Loi de phase et noyau consolidé inchangés.

## 1. Théorèmes (D/DA)

Soit K=2m≥4, B=B_4=E_(T_4) N_16 l'évaluation entière symétrisée de l'arbre parfait à 16 feuilles. Pour les représentants canoniques i=0,...,K−1, définir M(w)=sum_i i w_i, moment entier (non réduit). Pour toute colonne de base b=B(e_(a_1)⊗...⊗e_(a_16)),

**M(b) ≡ 15! sum_j a_j mod 4K.**

Ce renforcement du moment circulaire de la PR #35 concerne les représentants canoniques. Il n'affirme pas que la forme M modulo 4K est intrinsèquement définie sur les phases indépendamment des représentants ; la congruence est démontrée pour la somme entière des sorties. Il entraîne M(b)≡0 mod 2^min(11,v_2(K)+2) pour tout cycle pair K≥4.

Pour K=2m≥24, reprendre H=im B∩W, W=ker epsilon, G=W/H, et v=v_2(K). La PR #46 donne les K−1 valuations binaires de G sous la forme (2 répété m−1 fois,3 répété m−1 fois,a) avec a≤min(11,v+2).

**Le dernier exposant vaut exactement a=min(11,v+2).**

Ainsi toute la composante binaire est désormais déterminée pour K pair≥24. Pour K pair≥32, la classification impaire de la PR #40 donne le résultat intégral :

Smith(B)=(4 répété m−1 fois,8 répété m−1 fois,2^min(11,v+2) gcd(K,638512875),16!).

La classification pour K impair≥31 est celle de la PR #44, inchangée. Les petits modules et les hauteurs supérieures ne sont pas classifiés ici.

## 2. Identité entière du moment et terme de raccord (D)

Soit u=(u_0,...,u_(K−1)) à coefficients dans un anneau commutatif quelconque. Noter S(u)=sum_i u_i, A_i(u)=sum_(j=1)^(m−1) u_(i+j) et P(u)=u⋆u selon la loi de phase linéarisée. Les indices des fenêtres sont circulaires. Dans les représentants canoniques, le pas dirigé de i vers j est −1,0 ou +1. Il est antisymétrique par échange de i et j, y compris au point égal et à l'antipode. Dans le produit u⋆u, la somme pondérée de ces pas est donc exactement nulle par commutativité des coefficients.

En passant au représentant canonique après le pas, seul un déplacement de 0 vers K−1 ajoute K, et seul un déplacement de K−1 vers 0 retranche K. Le premier intervient si la phase cible est dans la fenêtre négative de 0 ; le second si elle est dans la fenêtre positive de K−1. Définir la correction de raccord signée

E(u)=u_0[S(u)−u_0−A_0(u)−u_m]−u_(K−1) A_(K−1)(u).

On obtient l'identité exacte, sans division :

M(P(u))=S(u) M(u)+K E(u).

Il s'agit d'une quantité algébrique signée de franchissements, pas d'un dénombrement positif de trajectoires. Cette identité vaut également pour K=4.

Poser P_0(x)=x et P_(h+1)(x)=P(P_h(x)). L'augmentation est multiplicative : S(P_h(x))=S(x)^(2^h). Quatre itérations de l'identité donnent

M(P_4(x))=S(x)^15 M(x)
 +K[S(x)^14 E(x)+S(x)^12 E(P_1(x))+S(x)^8 E(P_2(x))+E(P_3(x))].

Pour x_i=sum_(j:a_j=i) t_j dans R=Z[t_1,...,t_16]/(t_j²), la forme S est linéaire et S^r est divisible par r! (par expansion sur les étiquettes distinctes). Les trois termes multipliés par S^14, S^12 et S^8 sont donc divisibles par 4 dans R. Le seul obstacle au relèvement du moment modulo 4K est E(P_3(x)).

## 3. Certificat symbolique de l'annulation du raccord modulo 4 (DA)

Reprendre les récurrences entières des fenêtres démontrées dans la PR #43, et le quotient polynomial pondéré de la PR #45, mais à précision 4. Pour un monôme de multi-indice alpha, sa précision ordinaire est 2^max(0,2−sum_i v_2(alpha_i!)). Cette réduction est compatible avec la multiplication : les valuations des factorielles sont superadditives, car les coefficients binomiaux sont entiers. La spécialisation à des formes linéaires d'étiquettes de carré nul envoie tout monôme supprimé sur un multiple de 4. Elle est valable sans hypothèse d'indépendance des formes.

Les exposants ≥4 et les monômes comportant au moins deux exposants ≥2 sont supprimés. Les autres coefficients sont réduits à précision 4 pour les monômes de carré libre, et 2 si un exposant vaut 2 ou 3. Le certificat utilise deux masques d'exposants et les groupes de valuation pondérée. Les multiplications sont contrôlées par 256 tests élémentaires de conversion par les factorielles ; les facteurs impairs ne changent pas la nullité ni la classe de valuation des coefficients.

Écrire q_(h,i)=P_h(x)_i, w_(h,i)=A_i(P_h(x)), y_(h,i)=q_(h,i)w_(h,i), d_(h,i)=q_(h,i)^2, z_(h,i)=q_(h,i)q_(h,i+m), S_h=S^(2^h). Le terme de raccord est exactement

E(P_h(x))=−d_(h,0)−y_(h,0)−z_(h,0)−y_(h,−1)+S_h q_(h,0).

Les indices formels am+b sont normalisés par 2m=0. Les fenêtres initiales sont reconstruites par A_m=S−A_0−x_0−x_m et A_(i+1)=A_i−x_(i+1)+x_(i+m). Les formes sont calculées dans les mêmes générateurs formels à toutes les hauteurs ; les coïncidences d'indices après spécialisation aux petits modules n'affectent pas l'annulation.

Le certificat exact donne le nombre de monômes non nuls, classés selon la valuation du coefficient en puissances divisées :

| h | Valuation 0 | Valuation 1 |
|---:|---:|---:|
| 0 | 6 | 1 |
| 1 | 54 | 105 |
| 2 | 158 | 3551 |
| 3 | 0 | 0 |

L'égalité finale est une forme normale vide dans le quotient formel, non une évaluation ponctuelle. On a donc E(P_3(x))=0 dans R/4R pour toute spécialisation à un module pair K≥4. Les termes précédents étant également divisibles par 4, §2 donne

M(P_4(x)) ≡ S(x)^15 M(x) mod 4K dans R.

Le coefficient de t_1...t_16 du membre gauche est M(b), par la récurrence d'évaluation des arbres parfaits (PR #42–43). Le coefficient de ce produit dans S^15 M(x) est 15! sum_j a_j, car une étiquette est choisie par M(x) et les quinze autres sont ordonnées dans S^15. Le théorème du §1 suit. □

## 4. Dernier facteur binaire (D)

On a v_2(15!)=11. La congruence renforcée implique que M(b) est divisible par 2^min(11,v+2) pour toute colonne, donc pour tout élément de L=im B, et en particulier de H=L∩W. Sur W, la forme M est surjective vers tout anneau cyclique Z/2^r, car M(e_1−e_0)=1. Elle induit donc une surjection

G=W/H → Z/2^min(11,v+2).

L'exposant de G_2 est au moins 2^min(11,v+2). Pour K≥24 pair, la PR #46 a démontré la borne opposée sur son dernier facteur : a≤min(11,v+2). L'égalité est ainsi établie sans calcul de Smith de grande précision et sans recherche de témoins supplémentaires.

La partie binaire de G est exactement

G_2 ≅ (Z/4Z)^(m−1) ⊕ (Z/8Z)^(m−1) ⊕ Z/2^min(11,v+2)Z.

La classification impaire de la PR #40, valable pour K≥31, donne G_impair≅Z/dZ avec d=gcd(K,638512875). Les deux parties se recomposent dans les facteurs invariants en réunissant le dernier facteur binaire avec d. Le facteur terminal de V/L est 16! par la PR #35. Cela donne la formule intégrale du §1 pour tout K pair≥32.

On notera que l'exposant atteint désormais le maximum factoriel 11 dès 512|K (v≥9), plutôt que seulement 2048|K. □

## 5. Caractérisation nécessaire et suffisante du réseau image (D)

Pour K=2m≥32, poser a=min(11,v_2(K)+2), d=gcd(K,638512875). Le réseau image entier L est exactement l'ensemble des z∈Z^K satisfaisant :

1. z_i≡0 mod 4 pour tout i ;
2. z_i≡z_(i+m) mod 8 pour tout i ;
3. sum_(i=0)^(m−1) z_i≡0 mod 8 ;
4. epsilon(z)≡0 mod 16! ;
5. M(z)≡0 mod 2^a d.

L'inclusion de L résulte des PR #35,43,45 et du moment renforcé du §3. Montrons l'égalité d'indices. Après écriture z=4u, les deux contraintes de symétrie imposent u mod 2∈J_m(W_m), de dimension m−1, donc d'indice 2^(m+1) dans le module de dimension 2m. La contrainte 1 contribue séparément 4^K. La somme de u est déjà paire, et 2e_0 satisfait ces contraintes ; la condition d'augmentation ajoute donc l'indice 16!/8. En outre, M(u) est pair modulo 2, car sous la symétrie antipodale M(u)≡m sum_(i<m) u_i≡0 mod 2. Ainsi M(z) est déjà divisible par 8. Le vecteur 8(e_1−e_0) satisfait les quatre premières conditions et a moment 8. La forme M/8 est donc surjective sur Z/(2^(a−3)d) à partir de ce réseau. La condition 5 apporte exactement un indice supplémentaire 2^(a−3)d.

L'indice total est

4^K · 2^(m+1) · (16!/8) · 2^(a−3)d
 = 2^[5(m−1)+a] d · 16!,

égal au produit des facteurs de Smith du §4. L'inclusion est donc une égalité. Les cinq conditions sont une caractérisation exacte du réseau entier, non une affirmation sur l'accessibilité dynamique des états. □

## 6. Qualification scientifique (V/DA)

Le vérificateur dérivé du quotient pondéré de la PR #45 a été exécuté réellement, avec la nouvelle expression de raccord. Il compare ensuite à un évaluateur indépendant par sous-ensembles étiquetés, qui applique la loi de phase originale et mesure directement les franchissements signés à la racine en calculant (f(x,y)+f(y,x)−x−y)/K pour chaque paire de sorties de sous-arbres pondérée par sa multiplicité. Il n'utilise pas les fenêtres du certificat pour cette vérification.

Résultats :
- 18 générateurs, 148 formes mémorisées, 13403325 paires de produits compatibles avec les valuations, 277352 produits pondérés survivants ;
- 256 contrôles élémentaires de multiplication ;
- 16 évaluations indépendantes de colonnes entières sur K=4,6,8,10,12,16,20,24,26,28,32,48,64,96,128,256 ; 15 corrections signées non nulles, toutes multiples de 4 ;
- 236976 états de sous-ensembles et 598219560 contributions entières ;
- 2037 contrôles arithmétiques de l'indice pour K pair 24..4096.

Toutes les assertions finales ont réussi. L'universalité découle de la récurrence entière et de la forme normale vide, non de l'échantillonnage numérique. Le test numérique contrôle également le moment entier avant et après correction de raccord, et la congruence modulo 4K.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_perfect16_enhanced_even_moment.js`.
Résultat : `results/FEP_6.0_niveau1_voies/verify_perfect16_enhanced_even_moment.txt`.

Sources primaires : [moment circulaire et réseau factoriel](FEP_niveau1_smith_equilibre_moment.md), [composantes impaires ordre 16](FEP_niveau1_smith_ordre16_impair.md), [symétrie antipodale et quotient pondéré](FEP_niveau1_ordre16_symetrie_antipodale_mod8.md), [seconde couche binaire](FEP_niveau1_ordre16_seconde_couche_binaire.md). Le choix du terme de raccord et de la précision 4 est une décision de méthode de recherche. Aucun workflow CI exécuté, PDF cumulatif inchangé, antériorité bibliographique non établie. Les résultats restent purement algébriques.

Prochaine priorité : petits modules de l'ordre 16 et éventuel prolongement du moment renforcé aux hauteurs supérieures. La classification intégrale vaut maintenant pour tous K≥31, selon leur parité. Les modules pairs 24..30 ont leur composante binaire entièrement classifiée ; les modules inférieurs à 31 ne sont pas tous classifiés intégralement.
