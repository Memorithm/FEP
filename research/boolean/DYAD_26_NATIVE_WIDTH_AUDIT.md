# FEP-DYAD 26 — Audit exhaustif du plan événementiel borné à 48 coordonnées

Note non normative prolongeant DYAD-25. Le port Rust du constructeur est livré par #121, mais n'est pas encore qualifié par une compilation ou une exécution native. Le présent lot vérifie indépendamment les formules de sa fonction plan sur l'intégralité du domaine de paramètres annoncé. Le banc est en JavaScript et ne constitue pas un résultat d'exécution Rust, ni un benchmark du constructeur complet.

## 1. Périmètre et méthode

Pour tous les entiers q>=2, 2<=c<=q, n=2q+c<=48, examiner le bloc et chacune de ses n faces nulles. Pour chaque domaine, énumérer toutes les arêtes actives possibles du cœur M1/M2, incluant l'absence d'arête et excluant celles qui touchent une cible supprimée. La transcription de la fonction plan du fichier Rust DYAD-25 utilise les deux événements circulaires, la fermeture éventuelle de la coupure de face, et les arêtes supplémentaires forcées. L'oracle indépendant reconstruit le graphe du cœur, propage les niveaux relatifs depuis une source par parcours et rejette toute contradiction. Il examine ensuite toutes les cibles supplémentaires survivantes. Il ne fait pas appel à la formule des différences clairsemées.

La numérotation locale h=f mod q pour une face du cœur correspond aux deux références contiguës du constructeur ; la face d'une cible supplémentaire est identifiée séparément. Vérifier exactement pour chaque couple la cohérence ou l'incohérence, puis les deux indices des arêtes supplémentaires forcées. Pour chaque domaine, comptabiliser les prolongements possibles : deux signes pour un prolongement forcé unique, ou deux signes pour chacun des m+1 prolongements optionnels lorsque m cibles supplémentaires survivent. Comparer au dénombrement fermé DYAD-24 :

    C(q,m,eps) = 2*(q*q + eps + m*(m+(q-m)^2+eps))

où eps vaut 1 pour le cycle entier et 0 pour le chemin. Les valeurs sont des entiers exacts dans les limites de Number. Ce banc compte les configurations ; il ne construit pas les vecteurs de coefficients, les intervalles ni tous les profils correctifs pour ces 169 paramètres.

## 2. Résultats effectivement exécutés (V)

| Contrôle | Nombre |
|---|---:|
| Couples de paramètres (q,c) | 169 |
| Domaines bloc/face | 5838 |
| Couples d'arêtes comparés | 1426650 |
| Couples incohérents | 35376 |
| Couples cohérents | 1391274 |
| Couples cohérents avec arête forcée | 805182 |
| Couples cohérents sans arête forcée | 586092 |
| Configurations cohérentes dénombrées (signes compris) | 8367330 |
| Dénombrements fermés comparés | 5838 |
| Maximum de configurations pour un couple de paramètres | 178160 |

PASS_EXACT : zéro assertion échouée.

Frontière n=48 :

| q | c | Configurations bloc et faces |
|---:|---:|---:|
| 16 | 16 | 50210 |
| 17 | 14 | 61840 |
| 18 | 12 | 90530 |
| 19 | 10 | 126200 |
| 20 | 8 | 158770 |
| 21 | 6 | 178160 |
| 22 | 4 | 174290 |
| 23 | 2 | 137080 |

Ces comptes portent sur la phase avant filtrage. Ils ne mesurent ni le nombre de candidats finalement retenus, ni le cardinal des blocs, ni la mémoire consommée. La borne de sécurité u128 démontrée dans DYAD-25 n'est pas remplacée par ce maximum empirique.

## 3. Rejeu

    node verification/boolean/verify_dyadic_native_width_audit.js

Certificat : results/boolean/dyadic_native_width_audit.json. Le manifeste enregistre ce rejeu JSON sans changer les vérificateurs Rust. Le banc a été exécuté deux fois avec les mêmes résultats. La qualification native complète reste subordonnée à l'exécution de #121 ; les onze blocs de référence n<=36, et non les 169 paramètres, constituent le test Rust prévu par DYAD-25. Les cas à n=48 ne sont ici qualifiés que pour la planification et le dénombrement.

## 4. Intégration, choix et limites

#121 a été réconciliée avec main en conservant 69 certificats JavaScript et deux entrées Rust, puis redirigée vers main au SHA 58280fa5207e43a49ecadd2e860c19337a997934. Cela permet sa qualification hébergée (run 47501652219) avant la fusion de toutes ses dépendances. Aucun merge anticipé de la pile. #118 fusionnée après CI verte (run 47501325754), SHA f5c63461c831d41a59c3dc79ab19e6fee5a0d02a ; #119 réconciliée au SHA 8f076888ddedc1b401b27deae4b42a7288a5ee0b et redirigée vers main. Le présent lot est empilé sur le SHA réconcilié de #121 pour ne pas modifier sa CI en cours.

Choix méthodologiques : oracle de parcours indépendant, contrôle de tous les paramètres et faces autorisés, séparation du banc de largeur et de la qualification de la compilation. La compilation et le constructeur Rust complet à n=48 restent à qualifier. Aucun chronométrage CPU, comptage d'allocations, mesure RSS, matériel partagé, gain IA ou transfert externe. Référentiel normatif FEP inchangé.
