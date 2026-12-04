# Piste 3 — Mélange transversal phase, consolidation et oubli

Référentiel : FEP 6.0 Release 1.0, niveau 1, §§2–4, source normative docs/source/FEP_6.0_manuel.src.html, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Suite de ROUTAGE_TRANSVERSAL.md. Hypothèses B≥2,L≥1,K≥2,S≥1 entiers, constantes de référence. D = démonstration ; V = contrôle fini. Les constructions utilisent les lois existantes, sans nouvelle primitive ni modification du manuscrit.

## 1. Les 2K adresses phase–polarité sont distinctes (D)

Pour deux couples (t,s),(u,v), l'interférence est z=sv(K−2ρ), où ρ=d_K(t,u)∈[0,floor(K/2)]. En particulier K−2ρ≥0. Par conséquent
    z=K  ⇔  t=u et s=v,
    z=−K ⇔  t=u et s=−v.
Une phase antipodale (K pair) donne z=0 quelle que soit la polarité. Il ne faut pas la confondre avec l'opposition maximale. L'hypothèse exploratoire d'une aliasation entre (t,s) et (t+K/2,−s) est fausse. Le banc initial a précisément réfuté cette hypothèse.

Fixer un symbole a et un motif plein uniforme a^L, avec une force positive quelconque à chaque position. Poser τ=ceil(S/4), c=ceil(τ/4)=ceil(S/16), H=floor(S/2). Une impulsion d'assemblage à adresse (u,v), de motif a^L, forces et résilience τ, transmet l'évidence e=floor(τ(K+z)/(2K)). Sur un résident non vide, e≥τ équivaut exactement à z=K. Donc une telle impulsion confirme toutes les occurrences si et seulement si l'adresse correspond EXACTEMENT. Aucune autre adresse ne change le résident. En particulier les 2K signatures d'admission sont les lignes distinctes de la matrice identité de taille 2K. Cette discrimination ne s'applique pas au vide : l'initialisation est indépendante de son ancienne adresse, conformément à la congruence du vide.

## 2. Écriture sélective de la durée de conservation (D)

Prendre l'état initial X(t,s)=(a^L,0,t,s,(τ,...,τ)). Après n impulsions à adresse fixe (u,v), chaque force vaut
    h_n = min(S,τ+nc) si (t,s)=(u,v),
          τ sinon.
La phase et la polarité restent inchangées. Sur l'adresse cible la résilience vaut min(S,n max(0,τ−H)) ; ailleurs elle reste zéro. À S≥2, τ≤H, donc elle demeure nulle. À S=1, la force est déjà saturée ; la consolidation peut néanmoins augmenter la résilience, mais ne prolonge pas la durée de conservation du motif.

Après un oubli F_d, le motif demeure présent si et seulement si d<h_n ; sinon il est vide. Sa durée de conservation, exprimée en unités entières de perte cumulée, est h_n−1 (dernier d survivant), et son seuil d'extinction est h_n. Ce n'est pas une durée physique en secondes.

Pour S≥2, une seule impulsion suivie de F_τ suffit à faire survivre exclusivement l'adresse cible. Pour n impulsions, le seuil d'extinction de la cible est augmenté de min(S−τ,nc). La saturation nécessite exactement ceil((S−τ)/c) impulsions depuis τ ; au plus 12, car S−τ≤3S/4≤12c. Le supplément maximal de seuil d'extinction est S−τ. Cette opération est un croisement exact entre l'adresse, le renforcement et l'oubli. Elle n'implique pas que plusieurs adresses distinctes soient stockées simultanément dans un unique état (la phase et la polarité sont globales).

## 3. Lecture de toute adresse, y compris S=1 (D)

Une autre construction ne dépend pas de la marge de renforcement. Prendre un motif plein uniforme a^L, forces S, résilience nulle et adresse inconnue (t,s). Pour tester l'adresse (u,v), effacer par le motif a^L, forces/résilience S, adresse (u,−v).

À l'adresse cible, z=−K et la perte par occurrence est exactement S : le motif disparaît. Sinon z>−K et la perte est au plus S−1 : toutes les occurrences survivent. Pour rendre l'indicateur indépendant des coordonnées restantes, élever le résultat à la puissance d'écho 2K (sur ce secteur, motif uniforme présent ou vide, résilience nulle, l'écho est associatif), puis faire un écho par a^L de forces 1, résilience nulle, phase 0, signe positif. La puissance ramène phase à 0 et signe à +1 ; le masque final normalise les forces. Le résultat est vide exactement pour l'adresse cible, et un motif plein de forces 1 sinon. Aucune lecture externe de phase/polarité n'intervient dans cette construction ; le choix de l'adresse testée est fixé dans les constantes. Les puissances utilisent le partage de sous-expressions. Une chaîne binaire pour l'exposant 2K requiert au plus floor(log2(2K))+popcount(2K)−1 échos, auxquels s'ajoutent l'effacement et l'écho de normalisation. Il s'agit d'une borne constructive, pas d'un minimum. Ce test s'applique à tous les S admissibles, contrairement au test par renforcement puis F_τ.

## 4. Dynamique périodique de rétention (D)

Appliquer un cycle T=F_d après une impulsion au seuil τ, avec adresse cible alignée et motif uniforme plein de force initiale h_0∈[1,S]. Tant que le motif n'est pas vide,
    h_(n+1)=max(0,min(S,h_n+c)−d),
    r_(n+1)=max(0,clamp(r_n+τ−H)−d).
Les lois impliquent ces récurrences exactement : L confirmations, gain de force c, friction H, puis oubli. L'étude s'arrête à la PREMIÈRE extinction, car une impulsion ultérieure pourrait réinitialiser un motif vide.

- Si 0≤d≤c et d<S, pour n≥1, h_n=min(S−d,h_0+n(c−d))>0. Pour d<c, le point fixe S−d est atteint en temps fini. Pour d=c, la force après la première impulsion est min(S−d,h_0) et reste constante.
- Si c<d<S, poser h_1=max(0,min(S,h_0+c)−d). Pour n≥1 jusqu'à la première extinction, h_n=max(0,h_1−(n−1)(d−c)). Le nombre exact de cycles avant extinction est 1 si h_1=0, sinon 1+ceil(h_1/(d−c)).
- Si d≥S, l'extinction a lieu au premier cycle.

Sur une adresse non cible non vide, chaque impulsion au seuil est rejetée. Pour d>0 le seuil de première extinction est donc ceil(h_0/d) cycles. Pour 1≤d≤min(c,S−1), le motif cible persiste tandis qu'un non-cible atteint le vide en un temps fini. ATTENTION : après sa première extinction, un non-cible peut être réinitialisé à l'adresse de l'impulsion ; ne pas assimiler cette dynamique à un filtre permanent qui maintiendrait indéfiniment tous les non-cibles au vide. L'obstruction de la congruence du vide est précisément pertinente. Aucune rétention autonome infinie sans apport répété n'est démontrée.

Au profil officiel (B,L,K,S)=(36,6,8,1000), τ=250,c=63,H=500. Il existe 16 adresses discriminables. Une impulsion transforme la force cible 250 en 313, et n'affecte pas les autres adresses. Après F_250, la cible conserve une force 63. Douze impulsions saturent la cible à 1000 ; le supplément maximal de seuil d'extinction est 750. Sous cycles alignés, d=63 maintient la force initiale 250, alors que d=64 conduit à extinction en exactement 250 cycles depuis h_0=250. Pour un non-cible, d=63 entraîne une première extinction en quatre cycles. Ces chiffres sont des unités abstraites de la dynamique entière, pas des performances ou des temps physiques.

## 5. Contrôles V

verify_phase_retention.js : oracle de mots décorés repris de verify_packed_lattice.js, sélection par tri, LCS, appariement et effacement positionnel ; 216 profils (L=1,2,6 ; K=2,3,4,5,7,8,12,13 ; S=1,2,3,4,5,8,17,63,1000). B n'influence pas ce secteur à symbole unique. 2916 adresses, 17496 impulsions de renforcement, 46224 vérifications de rétention, 2916 effacements unitaires, 51840 paires d'adresses (extrema d'interférence) et 51840 lectures normalisées, 1224 contrôles de déplacement de phase sous preuve saturée admise et positive, 3000 cas de récurrence périodique, 121224 cycles effectivement exécutés. L'exhaustivité concerne les couples d'adresses dans les profils testés, et non tous les motifs de l'espace E. Les deux premiers essais du banc ont échoué : hypothèse initiale erronée d'aliasation antipodale, puis réutilisation involontaire de la force finale comme condition initiale d'un autre délai. Les deux problèmes sont corrigés ; aucune assertion échouée lors du rejeu final.

countercheck_phase_retention.js : oracle scalaire séparé, sans réemploi des opérations du premier banc, avec distance cyclique calculée par différences modulaires. 18 échelles S=1,2,3,4,5,6,7,8,9,16,17,31,32,63,64,127,128,1000. 3226 cas de récurrence, 24857 étapes, dont 2745 cas d'extinction et 481 cas persistants (classification par première extinction), 902016 couples phase/polarité pour K=2..33 et 851904 tests de survie sélective S≥2. Les petits S sont parcourus intégralement pour h_0 et d ; les grands S utilisent des valeurs frontières. Le second oracle vérifie les calculs scalaires et les prédictions d'interférence, pas toutes les lois de l'assemblage. Toutes les assertions ont réussi.

Résultats : results/annexe_circuits/phase_retention.json et phase_retention_countercheck.json. Les deux bancs sont inscrits au manifeste ci/fep-replays.json (20 certificats JS, en plus de Python/Rust). Exécutions dans le moteur JavaScript disponible. Pas de nouveau run GitHub Actions, Rust ou RemoteOps pour ce lot ; pas de mesure physique. Les protections obligatoires et l'autorisation auto-merge restent actives ; quota quotidien de trois PR déjà atteint, aucun nouveau merge. L'antériorité des constructions FEP demeure à établir. Manuscrit et équations inchangés.

## 6. Suite scientifique

Étudier la sélectivité sous impulsions d'évidence supérieure au seuil, notamment la capture de phase, les bassins d'attraction, les transitions sous impulsions alternées et l'oubli intervenant entre elles. Le but est de distinguer les propriétés de rétention sélective, les régimes dissipatifs et les effets dus à une réinitialisation. Ces orientations ne constituent pas encore des résultats.
