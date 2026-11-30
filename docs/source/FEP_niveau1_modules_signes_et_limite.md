# FEP — Extension signée des modules et limite entière locale

Référentiel de ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Proposition d'extension du domaine des paramètres. Les lois officielles pour K≥2 restent inchangées. D : démonstration ; V : contrôle fini. Le choix de la limite locale à phases entières fixées est explicite ; ce n'est pas la seule notion de limite possible.

## 1. Domaine signé et cas dégénérés (D)

Le référentiel §§1.1–1.3 impose K entier ≥2. Pour K entier non nul, définissons M=|K| et C_K=Z/KZ=Z/MZ. Toutes les occurrences du module dans les distances, le pas, l'interférence et les dénominateurs sont interprétées avec M. Les classes, leur addition et leurs représentants euclidiens sont alors exactement les mêmes pour K et −K. Les opérations du noyau coïncident et FEP_K est isomorphe à FEP_(−K). La polarité sigma n'est pas modifiée. Ce choix n'introduit pas une orientation physique supplémentaire liée au signe de K.

Les modules K=±1 donnent le groupe de phase singleton, distance et pas nuls, interférence z=sigma_a sigma_b. Les formules du noyau ne comportent alors aucune division par zéro. Seule la composante de phase est triviale : on ne conclut pas à l'associativité de l'assemblage complet.

Pour K=0, C_0=Z/0Z=Z. Il n'existe plus de cycle fini ni d'antipode. On choisit la distance linéaire rho=|theta_b−theta_a| et le pas sign(theta_b−theta_a), qui sont les valeurs stabilisées des distances et pas finis pour M>2rho. La notation K=0 est ici une convention d'extension, non une substitution de zéro dans les dénominateurs du manuel.

Les symboles −∞ et +∞ désignent la même limite locale à phases entières fixées. Ils ne sont pas des modules entiers. Les modules réels non entiers ne sont pas traités : ils nécessiteraient une nouvelle définition du registre de phase.

## 2. Lemme des planchers stabilisés (D)

Soient A,B entiers, D entier positif, et q=floor(A/D). Définissons

F(A,B,D)=q−[D divise A et B<0].

Pour tout entier M>|B|,

floor((AM+B)/(DM))=F(A,B,D).

En effet, écrire A=qD+t avec 0≤t<D. Lorsque t>0, |B|/M<1 ne peut faire franchir ni le seuil 0 ni le seuil D à t+B/M. Lorsque t=0, un B négatif fait passer strictement sous q, mais jamais sous q−1 ; un B positif ou nul laisse le plancher égal à q. Cela démontre la stabilisation exacte. Cette règle est indispensable au profil entier de FEP.

## 3. Extension du noyau complet (D)

Les formules qui suivent utilisent les coefficients du profil de référence (tau=ceil(S/4), varrho=4, phi_0=1/2, omega=(1/5,4/5,1/10)), avec B,L,S finis. Le même principe s'applique à des coefficients rationnels fixes admissibles après mise au même dénominateur ; leurs garanties propres doivent être contrôlées séparément.

Pour deux états aux phases entières, poser rho=|theta_b−theta_a|, s=sigma_a sigma_b. Pour M>2rho, la distance est rho, z_M=s(M−2rho), et le signe de z_M vaut s. Le rapport z_M/M tend vers s. On ne définit pas z_0 comme un entier non normalisé : c'est son signe et la stabilisation des expressions rationnelles qui déterminent les lois.

### Assemblage

Si le motif résident est vide, conserver l'évidence v_j=min(r_b,h_bj). Sinon, remplacer le plancher fini par

e_j=F(v_j(1+s),−2s rho v_j,2).

Explicitement, pour s=+1, e_j=v_j si rho=0 ou v_j=0, et e_j=v_j−1 sinon. Pour s=−1, e_j=0. Le test z>0 devient s>0, et le pas conditionnel devient sign(theta_b−theta_a). Toutes les autres étapes du chapitre 2 restent identiques : seuil, confirmation, sélection, restitution, friction et consolidation.

### Écho

N=|u|+|v|, p=c+ell (appariements communs et LCS), R=r_a r_b. Pour N>0 la résilience devient

clamp(F(R(2N+(8+s)p),−2s rho R p,10 S N)).

Pour N=0, elle vaut clamp(floor(R/(5S))). Le motif, les forces et la polarité suivent le chapitre 3. La phase de sortie est la somme entière des deux phases.

Le score réel A tend vers 1/5+(4/5+s/10)Q ; ce score limite seul ne suffit pas à calculer la résilience entière lorsque le seuil de plancher est atteint.

### Effacement

Les conditions de préfixe et de non-vacuité restent inchangées, et z<0 devient s<0. Avec v_j=min(r_b,h_bj), la perte est

delta_j=min(h_aj,F(v_j,−2rho v_j,1)).

Donc avant le minimum avec h_aj, la perte vaut v_j pour rho=0 ou v_j=0, et v_j−1 sinon. Le reste de la règle du chapitre 4 est inchangé.

### Autres opérations

L'oubli F_d garde sa définition ; la conjugaison inverse la phase entière, conserve la polarité et renverse motif et forces ; le couplage et ses projections gardent leurs définitions de produit et d'assemblage. La fermeture est immédiate, notamment parce que la phase appartient désormais à Z. L'espace d'états est dénombrable infini. Les formules de cardinal fini et d'encodage sur un nombre fixe de bits ne s'étendent pas à ce domaine.

## 4. Théorème de compatibilité locale exacte (D)

Notons pi_M la réduction des seules phases modulo M. Pour des états entiers fixés a,b, poser R=r_a r_b et N=|u|+|v|. Pour le profil précédent, une borne suffisante commune est

M > max(2rho,2S rho,2rho R N).

Alors pour chacune des opérations binaires assemblage, écho et effacement, on a

pi_M(op_0(a,b)) = op_M(pi_M(a),pi_M(b)).

La preuve résulte de la stabilisation du signe et du pas, puis du lemme des planchers, puisque les valeurs absolues des numérateurs de correction sont au plus 2S rho et 2rho R N. Les décisions discrètes, appariements, tris et consolidations sont alors identiques. L'oubli et la conjugaison commutent directement avec la réduction ; le couplage se réduit composante par composante.

Par induction sur tout terme fini construit avec ces lois, une borne finie propre au terme et à ses entrées existe : prendre le maximum des bornes locales associées aux états intermédiaires de son évaluation entière. Ce résultat porte sur des entrées fixées. La réduction n'est pas affirmée comme un homomorphisme global pour un module M fixé, et il n'existe pas de borne uniforme sur toutes les phases entières.

Ainsi l'extension K=0 réalise la limite locale exacte lorsque K→+∞ ou K→−∞, y compris les décisions entières. Une autre limite, avec des écarts de phase proportionnels à M, conserve une géométrie circulaire normalisée et n'est pas équivalente à celle étudiée ici.

Exemples de frontières : à même polarité et rho=1, une évidence 1000 se stabilise à 999. Avec S=1000, deux motifs identiques, résiliences 500, même polarité et rho=1, l'écho se stabilise à 274 plutôt qu'à 275. Une perte maximale 1000 à polarités opposées et rho=1 se stabilise à 999.

## 5. Conséquences pour la phase (D)

Pour K=0 et pour les deux limites locales, f_lin(a,b)=a+sign(b−a). Le sous-magma {0,1,2} a exactement la table ternaire de la PR #16 pour |K|≥5. Il hérite donc de la dissociativité complète pour toute arité, et des bornes de reconstruction par interrogations ternaires. Sous les hypothèses du secteur saturé du théorème 7.1, avec S≥2, le secteur entier reste fermé : l'évidence à polarité identique est S ou S−1, donc au moins floor(S/2), et l'assemblage réalise f_lin. Pour ce profil, l'assemblage complet est également complètement dissociatif.

En résumé, le spectre fonctionnel de la phase vaut 1 pour |K|=1,2,3 et C_(n−1) pour |K|≥4 ainsi que K=0 et les deux limites locales (n≥2).

Le défaut maximal de phase sur Z vaut exactement 1. Par translation, prendre a=0, et par réflexion supposer b≥0. Si b=0 les deux parenthésages coïncident. Si b≥2, le parenthésage droit vaut 1 et celui de gauche est dans {0,1,2}. Si b=1, le parenthésage droit vaut 0 lorsque c≤0 (le gauche vaut alors également 0), et 1 sinon ; le gauche vaut alors 1 ou 2. La borne 1 est atteinte par (0,2,2). Cela montre que le maximum global ne commute pas avec la limite locale : les maxima finis restent 2 pour les modules pairs ≥4 et 3 pour les impairs ≥7 (théorème 7.2), tandis que les configurations antipodales s'éloignent à l'infini.

## 6. Monoïde de transition entier (D)

T_b(x)=x+sign(b−x) est surjectif sur Z : tout y<b possède l'antécédent y−1, tout y>b l'antécédent y+1, et b possède les trois antécédents b−1,b,b+1. Chaque T_b est non injectif. Tout mot non vide est donc surjectif mais non injectif (la première fusion est irréversible).

Un idempotent surjectif e est nécessairement l'identité : pour tout y, choisir x avec e(x)=y, puis e(y)=e²(x)=y. Ainsi l'identité est le seul idempotent du monoïde entier, et aucun mot non vide n'est inversible. Tous les sous-groupes locaux sont triviaux. Le monoïde est infini dénombrable : les mots finis sur un alphabet dénombrable sont dénombrables, et les puissances T_b^j sont deux à deux distinctes. En particulier, il ne faut pas confondre absence de groupes non triviaux et stabilisation des puissances : aucune puissance non vide de T_b n'est idempotente.

Les résultats de rang et de cardinal des monoïdes finis n'ont donc pas d'extension littérale au cas entier.

## 7. Qualification et limites

Le vérificateur indépendant de cette extension utilise les cinq opérations assemblage, écho, effacement, conjugaison et oubli, avec les coefficients de référence, et des divisions rationnelles exactes via BigInt. Il a été exécuté dans un environnement JavaScript : 2 000 comparaisons de modules signés, 8 000 comparaisons de stabilisation (cinq opérations chacune), trois témoins d'arrondi, 40 401 triplets de phase linéaire et vérification des tables ternaires pour K=4..64. Les assertions finales ont réussi. Un premier contrôle a détecté une borne insuffisante pour l'effacement ; elle a été corrigée de S rho à 2S rho. La preuve analytique ne dépend pas du domaine fini testé.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_signed_modules.js`.
Sorties : `results/FEP_6.0_niveau1_voies/verify_signed_modules.txt`.

Source primaire : [manuel FEP 6.0](FEP_6.0_manuel.src.html), §§1–4 et 7 ; [preuve ternaire](FEP_niveau1_antiassociativite_universelle.md) (PR #16).
Cette note propose une extension du domaine, sans modifier la définition officielle du référentiel 1.0 ni le PDF cumulatif. Elle démontre la compatibilité des lois et certaines propriétés structurelles, non une classification exhaustive de tous les invariants de l'algèbre entière. Les paramètres réels, la géométrie de phase normalisée et les nouveaux spectres ponctuels de l'extension entière demeurent à étudier.
