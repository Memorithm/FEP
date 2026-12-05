# FEP-DYAD 25 — Port Rust borné du constructeur événementiel

Note non normative prolongeant DYAD-21 à DYAD-24. Ce lot livre un port natif autonome du constructeur, sans dépendance Cargo et sans oracle historique dans la boucle corrective. La qualification native n'est pas encore obtenue : rustc et cargo sont absents de l'environnement isolé de développement ; la résolution DNS de static.rust-lang.org échoue également. Aucun compilateur externe ni machine partagée n'a été utilisé.

## 1. Périmètre du port

Le fichier verification/boolean/verify_dyadic_native_event_constructor.rs contient :
- la graine à quatre couplages et la couverture par paires, avec ordre d'insertion déterministe ;
- le plan événementiel de DYAD-24 par les deux indices circulaires A,B, avec correction de la coupure de face ;
- l'encodage direct DYAD-23, par ensembles de coupures à capacité fixe et intervalles constants ; aucun vecteur dense de coefficients ni parcours du graphe dans le noyau ;
- le filtre par sommes préfixes DYAD-22, partagé entre les domaines ;
- les histogrammes à trois niveaux et le comptage singleton DYAD-21, sans cache ni table par candidat ;
- la correction par espérance conditionnelle exacte, avec le même départage en faveur de zéro en cas d'égalité ;
- la réénumération finale des formes compatibles, qui doit trouver zéro candidat non trivial, et le dénombrement fermé de DYAD-24 par domaine.

Ce n'est pas une nouvelle preuve de rigidité ni un port des grands poids entiers de verrouillage. Le constructeur natif produit les masques de profils ; les théorèmes de rigidité, de dimensions et de localisation et les témoins numériques restent ceux des lots antérieurs.

## 2. Contrat arithmétique et domaine (D)

Le port est explicitement borné à q>=2, 2<=c<=q, n=2q+c<=48. Les masques sont des u64 ; les préfixes, indices et numérateurs sont des i32 ; les coefficients binomiaux et sommes de comptes sont des u128. Il n'y a pas de conversion flottante. Les onze cas de référence ont n<=36.

Dans ce domaine, q<=23 et c<=23. On peut utiliser les bornes plus conservatrices q,c<=24 et n+1<=49. Le nombre de configurations candidates sur tous les domaines est borné par K<=2*49*25^2*25<2^21 (DYAD-19). Un compte individuel est au plus 2^48 ; la somme agrégée est au plus K*2^48. Un produit croisé d'espérances conditionnelles est donc au plus K*2^96<2^117<2^128. Le test de rejet uniforme avec facteur 120 et les produits de coefficients binomiaux restent également dans u128. Les bornes de coefficients |z_i|<=8q+1 assurent que les scores et les sommes de référence tiennent largement dans i32. Ces bornes justifient le choix des types pour cette plage, pas une extension arbitraire au-delà de 48 coordonnées.

Les coupures intermédiaires ont une capacité de 32, les runs une capacité de 11 (DYAD-22/23). Les structures de capacité fixe évitent d'allouer un vecteur de coefficients ou une liste de coupures sur le tas à chaque encodage. Il reste des allocations pour la liste de profils, les préfixes, les candidats, les états correctifs et la sortie JSON. Le port ne revendique donc ni zéro allocation globale ni une borne de RSS mesurée. La table commune de Pascal est de capacité 49*49 coefficients u128. Le comptage sans cache est possible grâce au théorème singleton ; les candidats conservent leurs multiplicités, même si leurs comptes sont identiques.

## 3. Cible indépendante de parité

results/boolean/dyadic_native_event_reference.json est une projection, sans modification de valeurs, du certificat JS déjà exécuté de DYAD-24 au SHA 56485ccc3e180b8fba3a84d9a00150c6e5f35fb1, results/boolean/dyadic_event_enumerator.json. Ce fichier est une référence attendue, et non le résultat d'une exécution Rust. Il conserve les onze cas, les profils dans leur ordre d'insertion, les paramètres, tailles initiales de graine et couverture, nombre de candidats avant correction (dont trois niveaux), nombre de corrections, cardinal final et dénombrements avant/après.

La projection a été relue et comparée à sa source : 132 champs de cas, 1380 profils ordonnés et cinq totaux. Les totaux attendus sont 1380 profils, 104188 configurations initiales, 104188 configurations finales, 54 corrections, 1233 décisions conditionnelles. Le contrat CI exige l'égalité structurelle de chaque cas et chacun de ces totaux, et non uniquement un hash ou le total des cardinaux.

Le manifeste ci/fep-replays.json enregistre le script dans la liste rust existante. ci/replay.py compile déjà les vérificateurs natifs avec rustc --edition=2021 -O et compare les champs déclarés du JSON produit à la section totals du fichier référence. Aucun changement de schéma ni nouvelle dépendance n'est nécessaire. Le port est empilé sur #120 ; sa CI obligatoire sur main dépend de l'intégration des PR précédentes. À la réconciliation des manifestes des branches, conserver aussi la nouvelle entrée rust, en plus des entrées json_replays existantes.

## 4. Rejeu natif et critères

Depuis la racine du dépôt, sur un environnement où rustc est disponible :

    tmp=$(mktemp -d)
    rustc --edition=2021 -O verification/boolean/verify_dyadic_native_event_constructor.rs -o "$tmp/dyad25"
    "$tmp/dyad25" > "$tmp/native.json"
    python3 - "$tmp/native.json" <<'PY'
    import json, sys
    from pathlib import Path
    native = json.loads(Path(sys.argv[1]).read_text())
    reference = json.loads(Path("results/boolean/dyadic_native_event_reference.json").read_text())["totals"]
    assert native.pop("status") == "PASS_EXACT"
    assert native == reference
    print("PASS_NATIVE_EXACT")
    PY

La qualification exige une compilation réussie, l'exécution sans panique ni dépassement de capacité, les vérifications internes de couverture, budgets et rejets, et la comparaison exacte. Le fichier Rust n'a pas été compilé dans ce tour. Les chiffres ci-dessus sont des valeurs attendues de référence, non des compteurs natifs mesurés. Une fois la parité établie, un lot distinct pourra isoler les mesures de temps CPU, allocations et RSS sur une même machine et avec des options de compilation documentées. Aucun benchmark de performances ni transfert externe n'est déclaré ici.

## 5. Intégration et décisions

Choix méthodologiques : Rust standard seul, capacité n<=48, u128 plutôt qu'une bibliothèque de grands entiers, stockage fixe des runs, noyau de comptage direct sans cache, fixture de parité indépendante du programme natif. Aucun changement du référentiel normatif FEP. Le nouveau port nécessite une relecture et une qualification effective ; une erreur de compilation ou de parité reste possible tant que la CI native n'a pas été exécutée.

#116 fusionnée après CI verte (run 47497623766), SHA 32c55d55c46ea997d0947d4bd36929ea62cb0e9c. #117 réconciliée avec main au SHA d1ac345f2cf9e7435ee0b3c96a5cbb37c0bd9aa2, 66 entrées JSON conservées. DYAD-25 empilé sur #120, SHA 56485ccc3e180b8fba3a84d9a00150c6e5f35fb1.
