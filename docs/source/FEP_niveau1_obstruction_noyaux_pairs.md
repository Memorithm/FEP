# FEP — Obstruction universelle des noyaux pairs aux rangs K−5 et K−6

Complément indépendant au contre-exemple de Claude dans la PR #18. Référentiel ZEKRITI TAREK, release 1.0, niveau 1. Aucune loi modifiée.

## Théorème (D)

Pour tout K=2m≥16, les ensembles de coupures manquantes C_5={0,1,4,6,m+3} et C_6=C_5∪{m+5} définissent deux noyaux circulaires admissibles, de rangs K−5 et K−6 respectivement, qui ne sont noyaux d'aucune transformation de M_K. La conjecture P de la PR #12 est donc fausse à chacun de ces deux rangs pour tout K pair≥16, et non seulement pour les quatre modules calculés dans la PR #18.

## Preuve

Les deux ensembles C comportent exactement une paire de coupures consécutives, {0,1} (indices modulo K). Les fibres correspondantes comprennent donc un unique triplet {0,1,2}, les autres étant des doublets ou singletons. Dans un mot réalisant ce noyau, chaque préfixe doit avoir un noyau qui le raffine, puisque toute fusion est irréversible. Le premier générateur est nécessairement T_1.

Posons P_1=T_(m+1)∘T_1. La loi de phase donne T_1(0)=T_1(1)=T_1(2)=1, T_1(x)=x−1 pour 3≤x≤m, T_1(m+1)=m+1, et T_1(x)=x+1 modulo K pour m+2≤x≤K−1. P_1 contracte le triplet {0,1,2} et fixe le reste.

À rang K−2, le seul successeur de T_1 qui conserve le rang est P_1 ; le seul de P_1 qui conserve le rang est T_1 (théorème 17.3). Une transition qui fait perdre exactement un rang fusionne deux blocs voisins. Elle doit avoir exactement un trou dans son triplet. Pour T_1, les trous sont m et m+2 ; les centres possibles sont m−1,m,m+2,m+3, et les nouvelles coupures manquantes correspondantes sont m−1,m,m+1,m+2. Pour P_1, les trous sont 0 et 2 ; les centres  K−1,0,2,3 donnent respectivement K−2,K−1,2,3. Ces listes se déduisent directement des valeurs de T_1 et P_1 ci-dessus. Aucune de ces huit coupures n'appartient à C_5 ou C_6 lorsque m≥8.

Une transition qui fait perdre deux rangs fusionne trois blocs voisins. Si le bloc du milieu est singleton, les deux nouvelles coupures manquantes sont consécutives ; aucun C cible n'admet de nouvelle paire consécutive. Si le bloc du milieu est le triplet {0,1,2}, les nouvelles coupures sont K−1 et 2, toutes deux exclues des C cibles. Le bloc du milieu ne peut être d'un autre type car les noyaux de T_1 et P_1 ont un seul bloc non singleton.

Ainsi aucun successeur de rang inférieur n'est compatible avec le noyau cible. Par induction sur la longueur du mot, tous les préfixes compatibles restent dans {T_1,P_1}, de rang K−2. Les deux noyaux cibles sont impossibles.

Enfin des images des rangs K−5 et K−6 sont effectivement atteintes : il existe des transformations de rangs K−3 et K−4 (PR #13 et #15) ; pour chacune, au plus 3h centres ont un triplet rencontrant l'un de ses h trous, h=3 ou 4. Comme K≥16>3h, on peut choisir un triplet entièrement occupé, dont la contraction fait perdre exactement deux rangs. On obtient une image atteinte au rang cible. Les noyaux admissibles absents contredisent donc P. □

## Portée et contrôle

Pour K=16, le noyau C_6 est exactement le contre-exemple de Claude, qui possède quatre doublets en plus du triplet. C_5 fournit une obstruction au rang K−5. Cette preuve ne dépend pas du programme dynamique de la PR #18 et s'étend à tout module pair≥16. Elle ne réfute pas la conjecture révisée P′ sur les noyaux déjà présents aux rangs inférieurs, ni ne prouve son seuil proposé.

Le vérificateur indépendant contrôle les transitions des deux transformations, les deux noyaux et l'existence des images cibles pour tous K pairs de 16 à 512. Les contrôles finis ne constituent pas la preuve universelle.

Reproduction : `node verification/FEP_6.0_monoides/verify_even_kernel_obstruction.js`. Résultats dans `results/FEP_6.0_monoides/verify_even_kernel_obstruction.txt`.

Source : [PR #18 de Claude](https://github.com/Memorithm/FEP/pull/18). La PR #18 reste distincte et ses autres résultats ne sont pas audités par ce contrôle. PDF cumulatif inchangé.
