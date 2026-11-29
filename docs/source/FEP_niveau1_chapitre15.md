# FEP — Niveau 1 : théorème du spectre ponctuel

Auteur du référentiel : ZEKRITI TAREK. Base : FEP 6.0, release 1.0, chapitres 7, 10–14. Le noyau est inchangé.

## Énoncé (chapitre 15, théorème 15.1)

Pour tout n >= 6 :
- K = 2 ou 3 : sigma_n(K) = 1 ;
- K = 4 : sigma_n(K) = 2 ;
- K impair >= 5 : sigma_n(K) = min(K, 2n-2) ;
- K pair >= 6 : sigma_n(K) = min(K, 2n-3).

Q1 et Q2 sont résolues dans le secteur saturé. L'antiassociativité fonctionnelle générale (Q3) et le nombre exact de séparation (Q4) restent ouverts. La nouveauté bibliographique n'est pas établie.

## Preuve

**Majoration.** Normaliser a1=0 par rotation. Le relevé entier de chaque résultat est la somme des pas {-1,0,1} le long du chemin de la première feuille à la racine. Il appartient à [-(n-1),n-1]. Seul le peigne gauche a profondeur n-1 ; les deux extrémités ne peuvent donc coexister. La cardinalité est au plus 2n-2, même après projection modulo K.

**Obstruction paire.** Supposer K=2mu et que le relevé n-1 est atteint. Le peigne gauche effectue tous ses pas dans le sens positif, donc a2 appartient à [1,mu-1]. Atteindre -(n-2) requiert un arbre différent de profondeur gauche n-2, avec tous ses pas négatifs. Ses sous-arbres droits sont tous des feuilles sauf exactement un, de deux feuilles. Si ce dernier n'est pas le premier, le premier pas est positif. S'il est le premier, sa valeur f(a2,a3) appartient à [0,mu], et le premier pas n'est jamais négatif. Contradiction. Par réflexion, -(n-1) exclut +(n-2). Si aucune extrémité n'est réalisée, deux entiers manquent également. D'où la borne 2n-3 pour K pair, n>=3. Les bornes K et Catalan sont immédiates.

**Graines.** La récurrence exacte S(i,i)={a_i}, S(i,j)=union des f(x,y) sur toutes les coupures i<=t<j, x dans S(i,t), y dans S(t+1,j), fournit les témoins suivants. Pour mu=floor(K/2), les suites commençant par 0 puis les valeurs mu+t sont :
- pair n=6 : t=(1,0,-1,-2,0), spectre [-5,3], K>=12 ;
- impair n=6 : t=(1,0,0,-1,-3), spectre [-5,4], K>=15 ;
- impair n=7 : t=(1,0,-1,-2,-3,0), spectre [-6,5], K>=15.

Pour mu>=10, les sous-arbres ne contenant pas la première feuille restent dans les décalages [-3,1], avec opération x+sgn(y-x). Les autres combinent un relevé x et un décalage t avec pas sgn(x-t) si K est pair, +1 si t<=x et -1 sinon si K est impair. Il n'y a pas de retour modulo dans le calcul de la différence mu+t-x car |x|<=5. La récurrence donne les listes de spectres des préfixes :

| graine | n=2 | n=3 | n=4 | n=5 | n=6 | n=7 |
|---|---|---|---|---|---|---|
| paire | -1 | -2,0 | -3,[-1,1] | -4,[-2,2] | [-5,3] | — |
| impaire à 6 feuilles | -1 | -2,1 | -3,-2,[1,2] | -4,-3,[0,3] | [-5,4] | — |
| impaire à 7 feuilles | -1 | -2,1 | -3,[0,2] | -4,[-1,3] | -5,[-2,4] | [-6,5] |

Les exceptions de raccordement mu<10 se contrôlent par la même récurrence modulaire (K=12,14,16,18 pour la graine paire et K=15,17,19 pour les graines impaires). Les cas spéciaux : K=10, (0,6,5,4,3,5) donne tous sauf 4 ; K=11, (0,6,5,4,7,4) donne tous sauf 5 ; K=13, (0,7,6,7,5,4) donne 0..4 et 8..12, et (0,7,6,5,4,8,6) donne tous sauf 6. Répéter la dernière feuille du témoin à K=10,11 ou du témoin à 7 feuilles à K=13 ajoute le résidu manquant. Les témoins à 6 feuilles pour K=5,6,7,8,9 sont respectivement (0,0,0,1,2,4), (0,0,1,2,3,4), (0,0,2,3,4,5), (0,2,3,4,5,5), (0,3,4,5,4,6), donnant tous les résidus. K=2,3 sont les projections gauche et droite. Pour K=4 le bit faible est celui de la dernière feuille, et (0,1,2) réalise deux sorties.

**Induction.** Par idempotence, dupliquer la dernière feuille b conserve toutes les anciennes sorties, et la coupure juste avant la nouvelle feuille ajoute f(x,b) pour chaque ancienne sortie x. Pour K pair>=12, la graine à 6 feuilles finit par mu. Pour 6<=n<=mu, l'intervalle [-(n-1),n-3] grandit à [-n,n-2] en répétant mu : les deux extrémités s'éloignent d'une unité. À n=mu+1, on obtient K-1 résidus, puis le dernier (mu-1) à n=mu+2. Pour K impair>=15, partir de la graine à 7 feuilles finissant par mu. Pour 7<=n<=mu, [-(n-1),n-2] grandit à [-n,n-1]. À n=mu+1 on obtient K-1 résidus, puis le dernier (mu) à n=mu+2. Les spectres pleins persistent par duplication. Avec les majorations, cela prouve l'énoncé pour tous K et n>=6.

## Conséquences

À n>=6 et K suffisamment grand, le déficit (2n-1)-sigma_n vaut 1 (impair) ou 2 (pair). Pour q entrées séparant les s_n fonctions distinctes, sigma_n^q >= s_n. Substituer C_(n-1) à s_n exige l'antiassociativité, encore conjecturale. À K fixé, sous cette hypothèse, la minoration de q est linéaire en n, de coefficient log(4)/log(K) pour K>=5, ou log(4)/log(2) pour K=4.

## Reproductibilité

Lancer `python3 verification/FEP_6.0_niveau1_spectre.py`. Les vérifications finies complètent la preuve constructive et ne la remplacent pas. Le PDF de la release 1.0 n'est pas modifié par ce commit ; ce texte est la source scientifique du complément.
