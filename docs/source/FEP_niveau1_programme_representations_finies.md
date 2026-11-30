# FEP — Programme de recherche : représentations finies et arithmétique exacte

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1. Programme adopté le 30 novembre 2026 à la demande de l'auteur. Les cinq axes complètent les travaux sur les super-premiers, les factorielles et la tensorisation. Ils ne remplacent ni les lois fondamentales ni le manuel scientifique unique. D = résultat démontré, V = contrôle fini, C = hypothèse, O = question ouverte.

## 1. Principe de qualification commun

Conserver le noyau FEP comme oracle mathématique. Distinguer strictement :
- une représentation exacte (encodage injectif et transport des opérations) ;
- un quotient, qui peut perdre de l'information ;
- une linéarisation, dont les vecteurs ne sont pas des états consolidés ;
- une nouvelle loi expérimentale, qui nécessiterait une décision explicite de l'auteur.

Pour chaque axe : définition du domaine, fermeture, identités, morphismes ou contre-exemples, information historique et symétries, preuve de l'équivalence lorsqu'elle est revendiquée, tests indépendants et publication des résultats positifs comme négatifs. Aucun avantage IA ni performance matérielle présumé. Les vérificateurs scientifiques sont séparés du texte du manuel ; les éventuelles implémentations de production seront en Rust.

## 2. Axe A — Corps fini F_2

Base existante : forme normale algébrique du pas au §7.3 ; quotient en demi-treillis de l'écho et polarité XOR aux §§8.2–8.3.

Séparer trois objets : le corps des coefficients F_2 de la linéarisation, le module de phase K=2 (loi réduite projection gauche), et l'encodage binaire des registres pour K arbitraire. F_2^k comme espace vectoriel, Z/(2^k)Z comme anneau de phase et F_(2^k) comme corps ne sont pas interchangeables.

Questions O :
- ANF exactes de toutes les composantes du pas, de l'interférence et des comparateurs ; degrés et coûts de représentation.
- Identités, idéaux, rangs et nilpotence de la linéarisation FEP sur F_2, notamment les contrastes et le jacobiateur.
- Théorie tensorielle modulaire : à partir de n=2, n! est nul dans F_2. Les sommes non normalisées de permutations et de permutations signées coïncident et leur carré est nul. Ce ne sont plus les projecteurs normalisés de caractéristique zéro. Étudier images, noyaux, filtration et représentations non semi-simples sans supposer la décomposition de Maschke.
- Recherche des sous-structures booléennes exactes et des obstacles à un transport du noyau complet.

Critère : résultats analytiques sur les domaines annoncés, contre-vérifications par tables de vérité et élimination exacte sur F_2, comparaison à Q lorsque pertinente.

## 3. Axe B — Algèbre bipolaire

Base existante : sigma∈{−1,+1}, sigma(a⊗b)=sigma(a)sigma(b), sigma de la résidente non vide conservée sous assemblage.

Pour b(sigma)=[sigma=−1], b(sigma tau)=b(sigma)+b(tau) dans F_2 (D ; quatre cas). Les valeurs entières −1 et +1 ne doivent pas être réduites directement dans F_2 : elles deviendraient égales. L'encodage est un isomorphisme de groupes pour le produit des signes, non un isomorphisme d'anneaux.

Questions O : rôle de la polarité dans le couplage phase-force, symétries globales et locales, négation et complément (la conjugaison 6.0 conserve sigma), interférences de polarités opposées, composition des transformations du noyau. Comparer les signatures bipolaires aux représentations booléennes sans introduire une addition saturée des signes comme nouvelle loi.

## 4. Axe C — Ensembles ternaires

Base existante : sous-magma de trois phases consécutives pour tout |K|≥5 et sur la droite entière (PR #16 et #17) ; module 4 avec une autre table. Dissociativité complète et reconstruction historique (PR #24 et #25).

Sur les phases centrées a,b∈{−1,0,+1}, la loi ternaire de |K|≥5 est L(a,b)=a+sign(b−a). Encoder par les bits exclusifs P(a)=[a=+1], N(a)=[a=−1], avec PN=0. Alors, exactement sur F_2 :

P(L(a,b))=P(b)(1+N(a)),
N(L(a,b))=N(b)(1+P(a)).

Preuve D : si b=0 la sortie est 0 ; si b=+1 la sortie est +1 sauf lorsque a=−1, auquel cas elle est 0 ; le cas b=−1 est symétrique. Le produit des deux bits de sortie est nul puisque P(b)N(b)=0. L'encodage est injectif et transporte la loi. Les neuf cas sont contrôlés par le vérificateur. Le quatrième code binaire (1,1) reste invalide ; il ne devient pas un quatrième état de cette algèbre. Ce résultat ne s'applique pas à la table ternaire de K=4.

Questions O : sous-structures ternaires du noyau complet, différence entre absence, neutralité et opposition, invariants des arbres, séparation non adaptative de L, coût adaptatif optimal, comparaison des circuits booléens et ternaires. Ne pas identifier ce magma à F_3 ni au corps des coefficients.

## 5. Axe D — Algèbre modulaire

Base existante : phases cycliques, modules signés, limite entière, classification des monoïdes impairs, obstruction des noyaux pairs, rigidité rotationnelle, filtration factorielle et composantes tensorielles.

Questions O :
- Anneaux Z/KZ, modules premiers, puissances de premiers, super-premiers et primalité itérée ; distinguer la caractéristique du corps des coefficients et le module des phases.
- Décomposition arithmétique et théorème chinois : la réduction des phases n'est pas en général un morphisme du pas FEP. Exemple D : f_6(0,2)=1, mais f_3(0,2)=2 ; la réduction modulo 3 ne commute pas. Chercher les conditions exactes de compatibilité plutôt que supposer une décomposition du noyau en facteurs premiers.
- Poursuivre les invariants de rotation, les centralisateurs factoriels, les orbites et les composantes tensorielles mixtes. Les relations à n! et aux super-premiers restent des axes explicites. Aucune signature exclusive aux super-premiers démontrée.
- Comparer les limites à phase entière fixe et les géométries normalisées ; le module K=0 de la PR #17 n'est pas un anneau fini.

Critère : théorèmes et contre-exemples par classe arithmétique ; contrôles par taille et congruence pour les super-premiers ; ne pas assimiler une régularité empirique à une singularité démontrée.

## 6. Axe E — Entiers bornés et accumulateur élargi

Base existante : §1.2, registre de résilience r∈[0,S], forces h∈[1,S], capacité L ; chapitres 2 à 4, arithmétique entière exacte ; annexe A, encodage dense. Le domaine entier non borné de K=0 est traité séparément.

Principe : conserver les registres d'état bornés, mais utiliser des intermédiaires élargis exacts pour calculer les produits, sommes et divisions avant la saturation prévue par la loi. Ne pas confondre débordement machine, réduction modulaire voulue de la phase, et clamp de la résilience ou des forces. Ne jamais reporter une saturation sémantiquement prescrite à une autre étape.

Premières bornes D, pour les coefficients du profil de référence, M=|K|≥1 fini, L,S≥1 :
- interférence −M≤z≤M ; largeur signée suffisante 1+ceil(log_2(M+1)) ;
- évidence : 0≤min(r_b,h_bj)(M+z)≤2MS ; dénominateur 2M ;
- renforcement : h+ceil(e/4)≤2S ;
- somme de consolidation Σe≤LS, numérateur de friction S n≤SL ;
- résilience avant clamp r_a+g−hat_phi∈[−S,2S] (borne suffisante non minimale) ;
- écho : N=p+q≤2L, c+ell≤N, P_A=2MN+(8M+z)(c+ell)≤11MN et D_A=10MN, pour N>0 ;
- numérateur d'écho r_a r_b P_A≤22MLS², dénominateur S D_A≤20MLS ;
- effacement : numérateur min(r_b,h_bj)(−z)≤MS quand z<0, somme des pertes ≤LS.

Ces bornes résultent directement des domaines du manuel. Le cas N=0 utilise les constantes 1,5 de l'écho et est couvert par les mêmes majorations. Pour un entier non négatif borné par U≥1, ceil(log_2(U+1)) bits suffisent. Pour une expression signée, choisir une largeur couvrant les deux extrémités, et élargir avant multiplication ou addition, pas après.

Au profil M=8,L=6,S=1000, les bornes du numérateur d'évidence, de la somme de consolidation et du numérateur d'écho sont 16 000 (14 bits), 6 000 (13 bits) et 1 056 000 000 (30 bits). Le dénominateur d'écho est borné par 960 000 (20 bits). Ce sont des garanties sur ces expressions, pas une certification complète d'une implémentation 32 bits. Le code dense global de l'état est distinct de ces accumulateurs.

Questions O :
- audit de chaque intermédiaire du noyau, y compris calculs de plafonds, distances et sommes signées ; choix de types Rust checked et oracle à précision arbitraire ;
- preuve d'absence de débordement pour chaque profil accepté ; tests aux limites, profils non compatibles refusés explicitement ou traités en précision arbitraire ;
- accumulateurs élargis temporels : si n contributions de valeur absolue ≤U sont accumulées, la somme est bornée en valeur absolue par nU. Une durée non bornée nécessite une stratégie explicite ; reporter un clamp à la fin de plusieurs opérations définit en général une autre dynamique, à étudier séparément ;
- quantification et élargissement exact, saturation, conservation d'information, écarts entre oracle et représentation compacte.

Critère : égalité bit à bit avec les lois entières originales, fermeture, absence de débordement sur le domaine certifié, et contre-exemples documentés à tout changement d'ordre de saturation ou d'arrondi.

## 7. Ordre de travail proposé

A et B en premier : formaliser le socle binaire et les polarités, puis C pour les magmas ternaires. D se poursuit en parallèle, en lien avec les factorielles et les super-premiers. E fournit les obligations de calcul exact communes avant toute implémentation optimisée. Cet ordre est une proposition méthodologique, non une nouvelle définition du noyau.

Livrables : notes de preuve destinées au manuel cumulatif, vérificateurs indépendants, résultats bruts et tableau des statuts D/V/C/O. Comparaison avec les travaux indépendants de Claude. Aucune intégration applicative externe à ce stade.

## 8. Premier contrôle reproductible

Le programme `verification/FEP_6.0_niveau1_voies/verify_finite_arithmetic_foundations.js` a été exécuté : 9 cas ternaires, 4 produits bipolaires, 3350 contrôles des bornes d'écho du profil de référence, et calcul des largeurs nécessaires aux majorants listés. Toutes les assertions ont réussi. Les contrôles d'écho varient longueurs, distance, polarité et comptages compatibles avec c≤min(p,q), ell≤c, à résilience maximale ; ils vérifient les expressions intermédiaires, pas le noyau complet. Résultats : `results/FEP_6.0_niveau1_voies/verify_finite_arithmetic_foundations.txt`. Aucune mesure de performance ni CI effectuée pour ce lot.

Sources primaires : [manuel FEP 6.0](FEP_6.0_manuel.src.html), §§1–4, 7.3, 8.2–8.3, annexe A ; [extension signée](FEP_niveau1_modules_signes_et_limite.md) ; [filtration factorielle](FEP_niveau1_filtration_factorielle.md) ; [tensorisation](FEP_niveau1_tensorisation_jacobi.md) ; [composante standard](FEP_niveau1_composante_standard.md). Le PDF cumulatif demeure inchangé.
