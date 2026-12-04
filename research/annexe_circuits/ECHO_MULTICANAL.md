# Piste 3 — Écho multicanal à encodage fixe

Référentiel FEP 6.0 Release 1.0, niveau 1, §§1–4 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Paramètres entiers admissibles et constantes de référence. Manuscrit et lois gelés. D = démonstration ; V = contrôle fini.

## 1. Produit direct dans un état FEP (D)

Poser d=min(B,L), fixer d symboles distincts a_1,...,a_d dans un ordre choisi. Pour v∈{0,...,S}^d, t∈Z_K, s∈{−1,+1}, définir E(v,t,s) comme l'état de résilience zéro, phase t, polarité s, dont le motif énumère dans l'ordre choisi exactement les a_i pour lesquels v_i>0, avec forces v_i. L'application E est injective, et tout état de son image est valide, puisque le motif a au plus d≤L occurrences.

Pour deux vecteurs v,w, l'appariement de l'écho associe exactement les symboles communs, chacun une seule fois ; il conserve leur ordre commun et leur force minimale. Un symbole absent représente la valeur zéro. Le facteur de résilience de l'écho, quelle que soit la LCS et l'interférence, donne zéro puisque les résiliences sont nulles. Enfin la phase s'additionne modulo K et la polarité se multiplie. Donc
    E(v,t,s) ⊗ E(w,u,q) = E(min(v,w),t+u mod K,sq).
Ici min est composante par composante. L'image est un sous-monoïde de l'écho, de structure
    ({0,...,S},min)^d × C_K × C_2.
Son identité interne est E((S,...,S),0,+1), pas une identité globale affirmée pour le noyau entier. Associativité, commutativité et fermeture sur cette image découlent du produit direct ; elles ne sont pas revendiquées sur E entier (où l'ordre des mots peut différer). Sa cardinalité est exactement 2K(S+1)^d. Au profil officiel (36,6,8,1000), elle vaut 16096240320240096016. Ce nombre ne désigne ni le nombre total d'états du noyau ni le cardinal de son monoïde de transition.

À chaque vecteur v fixé, les éléments E(v,t,s) forment un groupe local isomorphe à C_K×C_2, identité E(v,0,+1), inverse E(v,−t mod K,s). Les idempotents sont exactement les E(v,0,+1). Les vecteurs de forces sont monotones non croissants sous l'écho de deux opérandes ; le caractère réversible des coordonnées de groupe n'implique pas que l'intersection soit réversible.

## 2. Canaux de calcul simultanés (D)

Restreindre v_i à {0,S} : chaque présence de symbole encode un bit, et min réalise d AND indépendants. La polarité s=(-1)^b encode un bit XOR. Si K est pair, restreindre t à {0,K/2} : l'addition de phase réalise un second XOR indépendant. On obtient donc en UN écho d AND et (1+[K pair]) XOR sur les deux opérandes encodés, avec fermeture exacte de tout l'état.

Au profil officiel : six AND et deux XOR simultanés, soit huit bits encodés dans un état de ce secteur. On peut à la place utiliser toute la phase t∈Z_K pour un calcul modulaire et toutes les forces pour d minima gradués. Les deux usages de la phase (bit ou état modulaire) sont des variantes du même canal, pas des canaux supplémentaires. Le résultat ne signifie pas huit NAND, ni huit portes arbitraires, ni que les conversions, l'accès aux voies et la restauration sont gratuits. La force et le motif ne sont pas ici deux voies indépendantes : zéro représente l'absence. La résilience est immobilisée à zéro pour neutraliser le score d'écho ; elle n'est pas une voie de calcul supplémentaire dans ce théorème. Il n'y a pas de mesure de SIMD physique, de latence ou d'énergie.

## 3. Oubli diagonal et structure d'ordre (D)

L'oubli F_delta agit sur cette image par v_i→max(0,v_i−delta), sans changer phase ou polarité. Comme la fonction croissante x→max(0,x−delta) préserve min, il s'ensuit
    F_delta(X⊗Y)=F_delta(X)⊗F_delta(Y).
L'oubli est donc un endomorphisme du SEMIGROUPE d'écho de cette image. Pour delta>0, il ne conserve pas l'identité interne (sauf S=0, exclu), donc ne pas l'appeler endomorphisme unitaire. Il ne faut pas confondre cette identité diagonale (oubli appliqué aux DEUX entrées) avec les commutations unilatérales étudiées en piste 1.

## 4. Qualification V

verify_packed_echo.js emploie appariement ordinal littéral, LCS scalaire et score rationnel du noyau, ainsi que l'oubli explicite. Six profils : (2,1,2,1),(2,2,3,2),(3,2,4,3),(3,3,2,2),(4,2,5,1),(36,6,8,1000). Sur les cinq petits secteurs, toutes les paires d'états sont énumérées ; au profil officiel, 20000 paires déterministes. 52628 vérifications exactes de l'écho, 52628 de l'oubli diagonal (délais échantillonnés), 52628 d'associativité (troisième opérande échantillonné), 2338 d'identité bilatérale, 2338 d'inverse local, 5568 essais des voies de bits simultanées (tirages déterministes, non prétendus exhaustifs). Aucun échec. Résultat : results/annexe_circuits/packed_echo.json. La preuve universelle est analytique ; les essais finis ne la remplacent pas.

Reproduction : node verification/annexe_circuits/verify_packed_echo.js. Le rejeu exact de ce JSON et des treize autres certificats JS enregistrés dans ci/fep-replays.json a réussi dans le moteur JavaScript disponible. Pas de CI GitHub Actions exécutée ni de qualification Rust ou RemoteOps pour ce nouveau lot. L'antériorité du produit direct abstrait relève de l'algèbre classique ; la réalisation de ce secteur et les conversions de voies dans FEP restent à comparer à la littérature. Aucun changement de loi ou de manuscrit.
