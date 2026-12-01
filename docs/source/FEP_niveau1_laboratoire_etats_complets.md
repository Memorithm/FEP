# Laboratoire des états complets — programme de recherche autonome

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1. Source normative : [manuel 6.0, chapitres 1–4](FEP_6.0_manuel.src.html), blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Les coefficients sont ceux du profil de référence ; B,L,K,S varient dans les expériences finies. Aucune nouvelle loi. Les phases non entières sont des axes distincts : ce moteur discret ne les prétend pas résolues. L'extension de déplacement PR29 reste expérimentale et hors de ce noyau.

## Priorités et gouvernance

Le laboratoire étudie les opérations individuelles, les états non saturés, la perte d'information (fibres), la consolidation et l'effacement. Smith/ordre32 reste un calcul secondaire, séparé ; aucune extension vers l'ordre 64 sans décision de l'auteur. Les interactions des briques et les applications IA sont différées. Les résultats finis portent V ; une preuve analytique D doit être rédigée avec ses hypothèses ; DA exige une réduction finie démontrée et un certificat exact ; C reste conjectural. Une preuve nouvelle doit être contrôlée indépendamment et située dans la littérature avant d'être proposée au manuel. La publication ne suit pas le nombre de tâches achevées. Le manuel unique demeure le livrable scientifique ; les résultats détaillés sont des preuves annexes. Ne jamais intégrer une modification de loi sans décision explicite de l'auteur.

## Premier résultat analytique D : convergence de l'assemblage à entrée fixe

Fixer un état entrant b. Pour x, noter H(x)=somme des forces, rho(x)=distance cyclique à la phase de b. Dans T(x)=x⊕b, H ne décroît jamais : confirmations augmentent les forces (ou saturent) ; la sélection conserve les L plus fortes, résidentes prioritaires à égalité. Si une candidate remplace une résidente, sa force est strictement supérieure à celle de la résidente écartée, et toute place nouvelle ajoute une force positive. Si H est inchangé, le motif et toutes ses forces sont donc inchangés. La distance rho ne croît jamais : l'initialisation prend la phase de b, sinon un pas autorisé rapproche de b d'un cran ou laisse la phase inchangée. La polarité reste fixe après initialisation, laquelle ne peut se produire sans augmentation de H.

La partie décorée, la phase et la polarité de T(x) ne dépendent pas de la résilience résidente r. Si elles ne changent pas en un pas, elles restent donc fixes aux pas suivants. La liste V d'évidences de consolidation et son cardinal sont alors constants ; la résilience évolue par r↦clamp(r+c), avec c entier constant (ou c=0 si V vide). Cette suite atteint un point fixe en au plus S pas. Avant ce plateau, chaque pas structurel augmente l'entier H+floor(K/2)−rho, compris entre 0 et LS+floor(K/2). Ainsi toute trajectoire à entrée fixe atteint un point fixe en au plus LS+floor(K/2)+S pas. Aucun cycle de période >1. Ce résultat porte sur l'assemblage complet, sans saturation supposée. Il utilise les constantes et les règles de sélection du manuel, pas la seule loi de phase.

Pour l'effacement à entrée fixe, chaque pas non trivial diminue H d'au moins une unité (si tous les delta sont nuls, l'état reste inchangé). La convergence en au plus LS pas est donc immédiate. L'oubli temporel reste l'action de monoïde déjà démontrée au manuel. Les cycles observés pour l'écho sont des résultats finis V, pas une classification universelle de sa dynamique.

## Moteur réutilisable

Le noyau JS implémente les quatre opérations avec arithmétique entière bornée, en distinguant admission, appariement, tri et consolidation. L'énumérateur couvre exactement E pour chaque profil admis (plafond 2000 états). Pour chaque opération binaire et chaque entrée droite b, le moteur construit le graphe fonctionnel x↦op(x,b). Il compte les cycles, les points fixes, la période de chaque état et sa profondeur transitoire, les tailles de fibres et le cardinal image. Une collision signifie deux états résidents différents produisant la même sortie avec la même entrée ; elle perd cette distinction dans toute continuation déterministe identique, mais n'est pas une mesure d'information de Shannon sans distribution. Les témoins de collision et les extrêmes sont enregistrés avec leur profil. Les opérations ne sont pas modifiées pour obtenir des résultats.

L'exécution initiale (dans le moteur de calcul disponible, pas sur le Dell) couvre 4 profils, 12 tâches et 2365848 évaluations exhaustives de couples. Les contrôles de fermeture, de masse, de distance, du potentiel structurel et de convergence passent ; 5 exemples de noyau et 1440 cas d'action de l'oubli passent. Résultats complets dans results/full_state/initial.json. La cinquième configuration est disponible pour l'exécution autonome. Le vérificateur indépendant Python déjà présent est utilisé pour les fixtures d'assemblage et d'écho ; il ne couvre pas l'effacement, qui reste à faire relire indépendamment. Les tests de fixtures sur le runner ne sont pas encore observés lors de cette publication.

Le pilote découpe en tâches profil/opération avec checkpoints atomiques SHA-256 liés au noyau. Une interruption peut faire rejouer la tâche active, jamais déclarer une tâche incomplète terminée. Ne pas lancer deux pilotes sur le même état sans verrou externe. Une modification du noyau impose un nouvel état. Les profils et opérations sont extensibles par PR avec tests ; le plafond protège la mémoire. Pas de génération automatique de théorèmes ni de modifications de lois.

```bash
node research/full_state/runner.cjs selftest
node research/full_state/runner.cjs slice ./state 3
node research/full_state/runner.cjs status ./state
node research/full_state/runner.cjs fixtures ./state | python3 research/full_state/oracle_check.py
```

Le choix d'utiliser JS et l'oracle Python existant évite de réécrire prématurément le moteur en Rust. Un port Rust pourra être comparé à ces références. L'antériorité du résultat de convergence n'est pas établie ; ne pas le présenter comme une nouveauté bibliographique. PDF cumulatif inchangé à ce stade : une consolidation éditoriale contrôlée reste nécessaire.
