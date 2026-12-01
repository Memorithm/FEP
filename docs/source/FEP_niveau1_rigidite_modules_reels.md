# FEP — Rigidité des modules réels, copies réciproques de π et frontières rationnelles

Référentiel ZEKRITI TAREK, FEP 6.0, release 1.0, niveau 1.
Recherche sur l'extension expérimentale à pas unitaire des PR #61–63. D = démonstration ; V = contrôle fini. Le noyau officiel et les autres axes restent inchangés.

## 1. Paramètre intrinsèque du registre engendré (D)

Pour K réel non nul, poser M=|K|, α=frac(1/M)∈[0,1). Le registre minimal H_M=Z mod M s'encode par les indices entiers i, représentant i mod M. Le quotient d'indices est I_α=Z si α est irrationnel et Z/pZ si α=r/p réduit ; pour α=0, p=1. La phase physique normalisée de i vaut frac(iα).

La loi de phase saturée, dans les indices, est

    F_α(i,j)=i+u_α(j−i),
    u_α(d)=ε(frac(dα)),

où ε(t)=+1 pour 0<t<1/2, −1 pour 1/2<t<1, 0 aux deux frontières. Pour α=0 et α=1/2, F est la projection gauche. Pour les autres α, les trois valeurs de u sont réalisées, et l'image de chaque translation gauche L_i est exactement {i−1,i,i+1}.

Deux modules M,M' vérifiant frac(1/M)=frac(1/M') définissent donc la même table dans les indices, finie ou infinie. Cette égalité ne compare pas les longueurs physiques non normalisées.

## 2. Calibration exacte du paramètre par les changements de direction (D)

Supposons α≠0,1/2. Posons s=u_α(1)∈{−1,+1} et β=min(α,1−α)∈(0,1/2). Pour k entier positif ou nul, définissons le signe corrigé

    w_k = s u_α(k), si u_α(k)≠0 ;
          +1, si k représente 0 ;
          −1, sinon (antipode).

Il est déterminable à partir de la seule loi, après le choix d'un indice voisin comme +1. En effet, sur un registre fini de p phases, k représente zéro si p divise k ; sur un registre infini, seulement si k=0. L'autre zéro possible de u est l'antipode. Le sens de l'indexation peut être inversé sans changer la suite u : la réflexion inverse simultanément les arguments et les résultats des déplacements.

On a exactement w_k=(−1)^floor(2kβ), y compris aux frontières par la correction ci-dessus. Comme 0<2β<1, deux planchers consécutifs diffèrent de 0 ou 1. Si C_N compte les changements de signe entre w_0,w_1,...,w_N,

    C_N=floor(2Nβ),
    C_N/(2N) ≤ β < (C_N+1)/(2N).

Ceci résulte du télescopage des différences de planchers, sans hypothèse d'équidistribution. La limite C_N/(2N) est β et le signe s indique si α=β ou α=1−β. Le paramètre α est donc identifiable à partir de la suite des directions.

Dans le cas rationnel α=r/p réduit, C_p=2 min(r,p−r). Une seule traversée de p indices et la valeur de s suffisent à reconstruire exactement r. Dans le cas irrationnel, les N premières directions donnent une enceinte rationnelle de largeur 1/(2N), pas une identification finie exacte d'un réel quelconque.

## 3. Théorème de rigidité : isomorphismes et morphismes surjectifs (D)

Pour deux paramètres α,α', un isomorphisme des magmas de phase existe si et seulement si α=α'. Plus fortement, tout morphisme surjectif vers un registre de phase non trivial de cette famille est un isomorphisme.

Preuve. Les registres de taille 1 et 2 sont des projections gauches ; un registre non dégénéré a chaque translation gauche de cardinal image 3. Si la cible possède deux éléments, un morphisme vérifie h(F(i,j))=h(i), donc h(i+1)=h(i) pour tout i dès que la source est non dégénérée. Il est constant et ne peut être surjectif. Les petites sources ne peuvent atteindre une cible plus grande ; le cas de deux éléments des deux côtés est trivial.

Supposons donc les deux registres non dégénérés. Pour tout morphisme surjectif h, la surjectivité donne

    h({i−1,i,i+1})={h(i)−1,h(i),h(i)+1}.

Les trois images sont distinctes. En particulier, h(i+1)−h(i) est +1 ou −1. Le signe ne peut changer au pas suivant, sinon h(i+2)=h(i), en contradiction avec les trois images distinctes autour de i+1. Sur les indices, h est donc nécessairement de la forme h(i)=c+ηi, η∈{−1,+1}, avec réduction modulo la taille de la cible si celle-ci est finie. Pour une source finie, la taille p' de la cible divise p ; une source finie ne peut atteindre une cible infinie.

Translations et réflexions étant des automorphismes, normaliser h par c=0,η=1. La condition de morphisme exige alors

    u_α(d) ≡ u_α'(d) dans le registre cible, pour tout d.

Les trois valeurs −1,0,+1 sont distinctes dans ce registre. Si la cible est finie de taille p' et que la source est infinie, d=p' donne u_α'(d)=0 mais u_α(d)≠0, impossible car α est irrationnel. Si la source finie a p>p', le même choix exige que p' soit antipodal dans la source : nécessairement p=2p'. Comme le numérateur réduit r de α est impair, u_α(1+p')=−u_α(1), tandis que u_α'(1+p')=u_α'(1)≠0, contradiction. Il reste les deux registres infinis ou les deux registres finis de même taille ; les suites u coïncident et la section 2 impose α=α'. Réciproquement, l'égalité des paramètres donne l'identité comme isomorphisme.

Conséquences : le groupe d'automorphismes de la phase est exactement constitué des i↦c±i. Pour p≥3, c'est le groupe diédral d'ordre 2p (y compris p=3) ; pour le registre infini, c'est le groupe diédral infini. Pour p=2 le groupe est S₂ et pour p=1 il est trivial. Aucun quotient surjectif non trivial de cette famille n'est propre. Attention : les congruences dont les quotients ne sont pas dans cette famille et les morphismes non surjectifs ne sont pas classifiés ici.

## 4. Une infinité de copies exactes de π sous 1 (D)

Le paramètre de π est α_π=1/π. Tous les modules positifs de même phase intrinsèque sont exactement

    M_j = 1/(j+1/π) = π/(1+jπ), j entier ≥0.

Leurs opposés donnent les mêmes magmas. Pour j≥1, 0<M_j<1, et M_j→0. Ils sont irrationnels (si M_j était rationnel, π=M_j/(1−j M_j) le serait). Le théorème de rigidité exclut tout autre module de la même famille comme isomorphe à π. Ces copies conservent notamment les spectres fonctionnels et ponctuels, tous les cycles et toutes les identités de phase. Elles n'identifient pas π au cercle physique d'un autre rayon.

Plus généralement, la classe positive de tout α∈(0,1) est {1/(j+α):j≥0}. Pour α=0, prendre j≥1. Tout module non nul a donc des copies arbitrairement proches de zéro ; pour un α rationnel r/p réduit, cela redonne les modules p/(r+jp). Cette récurrence ne signifie pas que les limites à K=0 existent.

Au niveau complet, adopter explicitement l'extension des chapitres 2–4 définie par les rapports normalisés z/M et les mêmes planchers mathématiques. Pour deux modules de même α, l'application phase i mod M ↦ i mod M', avec identité sur motif, forces, résilience et polarité, est alors un isomorphisme simultané pour l'assemblage, l'écho, l'effacement, l'oubli et la conjugaison. Elle se prolonge au couplage et aux projections. Preuve : le rapport de distance d_M/M vaut min(frac((i−j)α),1−frac((i−j)α)) et est identique des deux côtés ; tous les seuils, scores et pas sont donc identiques ; l'addition et la négation de phases sont également préservées. Les formules se ferment sur le registre engendré. Les autres paramètres B,L,S,τ,φ₀,varrho,ω_i sont maintenus égaux.

Ce résultat est une qualification analytique de cette extension, pas une modification normative du référentiel. Il ne concerne pas la distance physique non normalisée ni les extensions optionnelles qui utilisent directement M. Il ne prétend pas classifier les isomorphismes arbitraires de l'état complet qui mélangeraient les registres.

## 5. Frontières rationnelles du noyau complet : stabilité locale finie (D)

On conserve le profil de coefficients FEP-6.0-ref, avec S,L entiers positifs (les autres paramètres restent fixés). Soit un calcul fini composé de n feuilles d'états, dont les indices de phase initiaux satisfont |i|≤H, H entier non négatif. Les opérations sont assemblage, écho, effacement, oubli, conjugaison ; les couplages suivis d'une projection se ramènent à ces opérations. Utiliser des indices relevés dans Z même aux paramètres rationnels, sans réduction canonique après chaque opération. Les résultats représentent les classes exactes de phase ; un relèvement n'est pas nécessairement canonique ni unique.

L'écho additionne les indices ; l'assemblage ajoute au plus une unité à l'indice résident, ou prend celui de l'entrée lors d'une initialisation ; l'effacement et l'oubli conservent l'indice, la conjugaison l'oppose. Par induction sur le terme, tout indice intermédiaire a valeur absolue au plus nH+n−1. Posons D=max(1,2(nH+n−1)), de sorte que toutes les différences d'indices ont magnitude ≤D.

Définissons Q=4 S² L D. L'ensemble rationnel fini des fractions réduites a/b∈[0,1], b≤Q, contient **toutes les frontières possibles des décisions discrètes** dans ce calcul, pour toutes ses entrées respectant les bornes précédentes. Plus précisément, sur tout intervalle ouvert entre deux de ces fractions consécutives, le résultat relevé (indice entier, motif, forces, résilience, polarité) est constant à entrées et arbre fixés.

Preuve. Pour une différence d≠0, les ruptures de frac(dα) et de la distance normalisée δ=min(frac(dα),1−frac(dα)) sont aux points où dα est entier ou demi-entier, de dénominateur réduit ≤2|d|. Sur chaque intervalle ainsi obtenu, δ=a±dα, avec a entier. Le rapport d'interférence γ=z/M=σ_aσ_b(1−2δ) est donc affine de pente entière ±2d. Son signe ne change qu'aux mêmes frontières. Pour d=0 toutes ces expressions sont constantes.

Pour une occurrence d'évidence brute v=min(r_b,h_bj), l'évidence e=floor(v(1+γ)/2) est le plancher d'une expression à pente entière de magnitude v|d|. Ses franchissements d'entiers ont un dénominateur réduit ≤v|d| : la constante affine est entière car γ a une constante entière impaire. L'initialisation vide est indépendante de α. Pour l'effacement, la perte avant minimum est floor(v max(0,−γ)), à pente de magnitude ≤2v|d| et constante entière, donc les seuils ont dénominateur ≤2S D.

Pour l'écho avec N=|u|+|v|>0, C=c+ell≤N≤2L et R=r_a r_b≤S², le scalaire avant plancher est

    R (2N+(8+γ)C)/(10 S N).

Sur un intervalle géométrique il s'écrit (A+Bα)/(10 S N), avec A,B entiers, |B|=2R C |d|≤4 S² L D. Lorsqu'il franchit un entier, α=(10 S N k−A)/B, donc le dénominateur réduit ne dépasse pas Q. Si B=0 il est constant, y compris au seuil exact. Le cas N=0 est indépendant de la phase.

Ces ruptures couvrent toutes les décisions : seuil d'admission, confirmation, sélection et départages, renforcement, restitution, friction et moyennes ne dépendent ensuite que des quantités entières déjà fixées. Saturer ou prendre un minimum avec une force entière ne crée aucune nouvelle rupture. Une fois les résultats des sous-termes fixés dans l'intervalle, le même argument s'applique au nœud suivant. L'induction prouve la proposition.

Ce résultat est une borne suffisante, potentiellement très surestimée ; les fractions de dénominateur ≤Q ne sont pas toutes des transitions effectives. Aux frontières rationnelles, les décisions exactes peuvent différer et doivent être calculées explicitement. Les sorties physiques et les scores non arrondis ne sont pas en général constants sur les cellules. Pour les rationnels dans une cellule, l'identification de classes n'affecte pas les comparaisons entre indices relevés d'écart ≤D : une identification non triviale exigerait un dénominateur ≤D, exclu dans la cellule.

Conséquences : tout α irrationnel possède un voisinage où un calcul fini borné est exactement stable au niveau des registres discrets relevés. Pour un α irrationnel calculable, on dispose d'un procédé d'évaluation exacte : raffiner son enceinte rationnelle jusqu'à pouvoir isoler le côté de chaque seuil rationnel rencontré ; une égalité possible quand le coefficient de α est nul se décide arithmétiquement. Cette procédure termine sur tout calcul fini, mais n'a pas de borne uniforme de précision sur tous les irrationnels. Un réel arbitraire non calculable n'est pas un format d'entrée algorithmique.

En particulier π n'a pas de singularité de seuil propre sur un calcul fini de ce profil. Les modules M_j ci-dessus ont exactement la même coordonnée α ; ils ne sont pas seulement stables dans un voisinage, mais identiques pour tous les calculs décrits. L'étude des limites en arité et en résolution S demeure distincte.

## 6. Qualification (V)

Vérificateur JavaScript exécuté :
- 1258 profils rationnels non dégénérés, 108128 préfixes de calibration et 7830744 comparaisons de tables avec les copies réciproques.
- 197120 comparaisons de scalaires (évidence, perte avant minimum, résilience d'écho) pour des représentants physiques distincts, y compris les deux polarités et des valeurs proches des seuils.
- 392836 applications entre petits registres énumérées exhaustivement (tailles ≤6) : 106 morphismes surjectifs, dont 94 à cible non triviale, tous conformes à la classification.
- 6608 candidats de revêtement cyclique de tailles ≤32 contrôlés.
- 10000 préfixes de calibration de π, avec encadrement strict certifié par l'identité de Machin et les bornes alternées d'arctangente en rationnels BigInt. Aucun appel à une valeur flottante de π. C_10=6, C_100=63, C_1000=636, C_10000=6366.
- 12020 cellules de Farey pour S=1..3, L=1..2, D=1..2 ; 12436820 comparaisons de vecteurs de décisions entre deux points rationnels intérieurs par cellule.
- Toutes les assertions ont réussi.

Les tests scalaires ne constituent pas une énumération de toutes les transformations d'états complets ; leur extension aux termes complets repose sur la preuve de la section 5. Les entiers JS des tests finis sont dans leur plage exacte ; les bornes de π sont calculées en BigInt.

Reproduction : `node verification/FEP_6.0_niveau1_voies/verify_noninteger_module_rigidity.js`.

Sources internes : [manuel 6.0](FEP_6.0_manuel.src.html), §§1–4 et 7.1 ; [registres et bassins](FEP_niveau1_modules_non_entiers_pas_unitaire.md), [spectres](FEP_niveau1_spectre_modules_non_entiers.md). Pas de revendication d'antériorité bibliographique.

Restent ouverts : classification fonctionnelle rationnelle hors des régimes de la PR63, spectres ponctuels des irrationnels, congruences hors famille, recherche des frontières effectives (plutôt que la grille suffisante), évaluation physique via RemoteOps, relecture indépendante. Aucun changement du PDF, du noyau officiel ni des checkpoints.
