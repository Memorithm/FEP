# FEP — Classification des sous-magmas attractifs et rang de génération

Référentiel : ZEKRITI TAREK. Extension expérimentale à pas unitaire, dans la continuité des PR61–65. D : démonstration ; V : vérification finie. Le noyau normatif est inchangé.

## 1. Notations (D)

M=|K|>0, α=frac(1/M). Le registre minimal est I=Z si α est irrationnel, et I=Z/pZ si α=q/p est réduit. Dans ces indices, F(x,y)=x+u(y−x), avec u(d)=ε(frac(dα)), ε=+1 sur (0,1/2), −1 sur (1/2,1), 0 aux frontières. La valeur de u est impaire. Les cas α=0 et α=1/2 sont des projections gauches de taille 1 et 2 : toute partie non vide est fermée.

Pour 0<α<1/2, poser h=floor(1/(2α))+1. Alors u(d)≥0 pour 1≤d<h et u(h)=−1, puisque 1/2<hα≤1/2+α<1. Un intervalle d'indices de longueur l désigne l indices consécutifs (cycliques dans le cas fini). Il ne s'agit pas d'un arc physique dans l'ordre des phases normalisées.

## 2. Théorème de classification (D)

En régime attractif, les seuls sous-magmas non vides sont :
- les intervalles d'indices de longueur 1 à h ;
- les paires antipodales, si p est pair ;
- le registre entier.

Preuve. Un intervalle de longueur ≤h est fermé : pour x<y dans son relèvement, u(y−x) est 0 ou +1 ; les deux produits restent dans l'intervalle. Une paire antipodale est fermée car u=0. Si un sous-magma contient un intervalle de longueur ≥h+1, appliquer F à son extrémité gauche et à l'indice situé h positions à droite donne le voisin extérieur gauche ; symétriquement l'extrémité droite produit son voisin extérieur droit. En répétant, tout le registre est engendré. Dans le cas fini on s'arrête dès que le cycle est couvert.

Tout sous-magma propre se décompose donc en composantes maximales d'indices consécutifs de longueur ≤h. Dans Z, elles sont toutes finies par la borne précédente. Soient a et b les extrémités gauches de deux composantes distinctes. Ni a−1 ni b−1 n'appartiennent au sous-magma ; F(a,b) et F(b,a) imposent simultanément u(b−a)≥0 et u(a−b)≥0, donc u(b−a)=0. Pour a≠b, cela exige un antipode, impossible dans le registre irrationnel et possible uniquement pour p pair avec b=a+p/2. Il ne peut donc y avoir plus de deux composantes. Si l'une contient au moins deux indices, par exemple b,b+1, alors u(b+1−a)=−u(1)=−1, donc F(a,b+1)=a−1, contradiction. La seule possibilité disjointe est ainsi une paire antipodale. Cela achève la preuve.

En régime répulsif, la PR65 donne la même liste avec h=1 : un singleton, une paire antipodale ou le registre entier. En effet toute paire non antipodale produit une paire voisine, et une telle paire s'étend des deux côtés.

## 3. Dénombrements et fermeture à deux générateurs (D)

Pour p≥3, poser h=floor(p/(2q))+1 si 2q<p, h=1 si 2q>p. Le nombre de sous-magmas non vides est exactement

    N(p,q)=1+p h+[p pair] p/2.

En effet h<p, chaque longueur d'intervalle donne p ensembles distincts ; les p/2 paires antipodales sont disjointes de cette famille et le registre entier ajoute un élément. Pour p=1,2 il y a respectivement 1 et 3 sous-magmas non vides.

Pour deux indices distincts x,y, soit d leur distance cyclique dans l'ordre des indices (min(|x−y|,p−|x−y|) après réduction), ou |x−y| dans Z. Leur fermeture est :
- la paire elle-même si elle est antipodale ;
- l'intervalle court de longueur d+1 si d<h et si la paire n'est pas antipodale ;
- le registre entier sinon.

Preuve : dans le deuxième cas, u(k)=+1 pour 1≤k≤d (le seul zéro positif possible est l'antipode exclu) ; depuis l'extrémité gauche, les produits successifs avec la droite créent tous les indices intermédiaires. Dans le dernier cas, aucune des parties propres classifiées ne contient simultanément les deux indices. En régime répulsif, h=1, donc tout couple non antipodal engendre le registre.

Le nombre de paires non ordonnées qui engendrent le registre fini est

    G(p,q)=p((p−1)/2 − min(h−1,floor((p−1)/2))) − [p pair] p/2.

L'expression est entière : les classes de distances strictement inférieures à p/2 ont chacune p paires, et l'antipode en a p/2. Les deux catégories de paires non génératrices ne se recouvrent pas.

Pour un ensemble arbitraire, sa fermeture est l'intersection des sous-magmas de la liste qui le contiennent. En particulier, dans le registre irrationnel attractif, un ensemble non vide borné engendre l'intervalle entre ses indices extrêmes si leur écart est <h, et tout I sinon ; tout ensemble non borné engendre I.

## 4. Rang de génération minimal (D)

Le rang est la taille minimale d'un ensemble générateur non vide. Pour p=1,2 il vaut p. Pour un registre irrationnel il vaut 2 (choisir deux indices à distance h en régime attractif, deux voisins en régime répulsif). Pour p≥3 :

    rang=2 si 2q>p ou q≥2 ;
    rang=3 si q=1 et p≠4 ;
    rang=4 si (p,q)=(4,1).

Ici q est le numérateur réduit de α, et non le dénominateur d'un représentant quelconque de M.

Preuve : le régime répulsif possède un couple voisin générateur. Dans le régime attractif q≥2, p≥5 et h≤floor((p−1)/2), donc un couple de distance h est non antipodal et générateur. Pour q=1, h=floor(p/2)+1 : tout couple est contenu dans un intervalle propre ou constitue une paire antipodale. Pour p impair ≥3 et p pair ≥6, les trois indices 0,floor(p/3),floor(2p/3) ont des lacunes circulaires successives de longueur au plus ceil(p/3). Cette borne est strictement inférieure à p−h+1 (directement pour p=3,5,6 ; puis par les inégalités entières). Pour être contenu dans un intervalle de longueur h, un ensemble doit avoir une lacune circulaire ≥p−h+1 ; nos trois indices n'en ont pas, donc ils engendrent I. Pour p=4 et q=1, tout triplet est un intervalle de longueur 3=h : seul l'ensemble complet engendre le registre.

## 5. Conséquences pour π et les modules sous l'unité (D)

À M=π, α=1/π appartient à (1/4,1/3), donc h=2. Les seuls sous-magmas propres non vides sont les singletons et les paires d'indices voisins. Ainsi {0,1} est fermé (projection droite), tandis que {0,2} engendre tout H_π, ensemble infini dénombrable dense dans R/πZ. Le même résultat vaut pour tout M irrationnel de (3,4) et pour les copies M_j=π/(1+jπ), j≥1, ainsi que leurs opposés.

Pour M<1, α=frac(1/M) peut parcourir toutes les valeurs de [0,1). Les fenêtres attractives où h=m≥2 sont 1/(2m)<α≤1/(2(m−1)), avec α<1/2. À la borne haute, un antipode peut exister. Le régime répulsif a h=1. Les projections dégénérées α=0,1/2 sont séparées. Toute taille maximale finie d'intervalle propre h≥2 est donc réalisable pour des modules irrationnels arbitrairement proches de zéro. Les distances physiques ne sont pas les distances d'indices.

Exemple de propagation à π : u(2)=−1. En partant de {0,2}, les produits F(0,2)=−1 et F(2,0)=3 donnent deux voisins extérieurs. Puis F(−1,0)=0 et F(0,2)=−1 restent connus, tandis que F(−1,2)=−2 (u(3)=−1) et F(3,0)=4. La fermeture est néanmoins certifiée par le théorème ci-dessus, pas par quelques itérations.

![Fermeture synchrone à π](../figures/FEP_generation_pi.svg)

Figure — Itérations synchrones depuis {0,2} : t=1 {−1,0,2,3} ; t=2 {−2,−1,0,2,3,4} ; t=3 [−3,5] ; t=4 [−4,6] ; t=5 [−5,7]. Les signes de direction de cette figure sont stables sur l'encadrement rationnel 333/106 < π < 355/113 ; il ne s'agit pas d'une preuve par simulation de la fermeture infinie.

### Loi exacte de croissance synchrone (D)

Pour tout α∈(1/4,1/3), dans le registre d'indices Z, poser S_0={0,2} et S_(t+1)=S_t ∪ {F(x,y):x,y∈S_t}. Les signes u(1)=+1, u(2)=u(3)=−1 et u(4)=+1 suffisent. À t=1, on obtient {−1,0,2,3} ; à t=2, {−2,−1,0,2,3,4}. Le trou 1 est rempli à t=3 par F(0,4)=1, et les extrémités −3 et 5 sont produites par F(−2,0) et F(4,2). Ainsi S_3=[−3,5]. Une fois cet intervalle complet, chaque itération peut gagner au plus un indice à chaque extrémité et gagne effectivement les deux, par les paires d'écart 2. Par induction :

    S_t=[−t,t+2], |S_t|=2t+3, pour t≥3.

Le résultat est exact à π et dans tout le voisinage irrationnel 3<M<4. Dans un registre rationnel dont α appartient à cette fenêtre, la même formule s'applique à l'image modulo p du relèvement sur Z ; elle implique saturation du registre au plus à t=max(3,ceil((p−3)/2)). En effet la réduction modulo p est un homomorphisme pour cette valeur rationnelle de α et commute avec la fermeture synchrone. La preuve ne suppose pas de discrétisation numérique de π.

## 6. Qualification et limites

Vérificateur JavaScript exact (arithmétique entière, masques BigInt) : 1 258 profils copremiers 3≤p≤64 ; 242 674 sous-ensembles non vides p≤14 ; 52 806 fermetures de couples (0,d) ; 159 069 intervalles candidats ; 9 234 fermetures de sous-ensembles p≤10 ; 1 258 rangs (1 196 de rang 2, 61 de rang 3, 1 de rang 4). Toutes les assertions ont réussi. En complément, 32 itérations synchrones à π et 47 877 produits ont été contrôlés par les bornes rationnelles 113/355 < 1/π < 106/333 ; les signes sont séparés par des comparaisons de petits entiers exacts. L'irrationnel est couvert par la preuve, non par une énumération finie.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_real_phase_submagmas.js.

Source de la loi et du cas répulsif : [PR65](https://github.com/Memorithm/FEP/pull/65) ; [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md). La classification est celle de la phase saturée sur le registre minimal, pas des sous-algèbres d'états complets. Relecture indépendante, antériorité bibliographique, qualification distante et rendu du manuel illustré restent à établir.
