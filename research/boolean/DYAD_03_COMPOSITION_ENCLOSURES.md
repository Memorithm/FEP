# FEP-DYAD 03 — Composition certifiée des lois et profondeur d'intrication

Note de recherche non normative, prolongeant [DYAD-02](DYAD_02_ADAPTIVE_ARITHMETIC.md). Objectif : déterminer ce qui reste exact lors de compositions des lois de résilience, et distinguer le raffinement d'une expression de l'évaluation entière avec arrondis intermédiaires.

## 1. DY7 — Modèle d'expressions à coefficients rationnels

On étudie la composante de résilience normalisée dans [0,1], à motifs, phases et coefficients de sélection fixés à chaque noeud. Le modèle continu de référence est donné par les opérations

    F(x,y;f) = clamp(x+y-f,0,1), 0<=f<=1,
    E(x,y;A) = clamp(A*x*y,0,1), A>=0,
    J(x,y) = sqrt(x*y),
    C(c) = 1-c, 0<=c<=1.

Pour les lois du manuel, f=ell/(2L), A=alpha/S et c=2*d/K sous les hypothèses de DYAD-02. Les coefficients sont des rationnels fixes. Une expression est un arbre fini dont les feuilles sont des rationnels dans [0,1], dont les noeuds utilisent ces quatre opérations. Cette restriction écarte les changements de motifs, les sélections de branches dépendantes de la résilience, les variations de phase dues au calcul lui-même, et toute modification des coefficients entre résolutions.

A résolution entière M, on représente x par X/M, avec 0<=X<=M. La version quantifiée étudiée arrondit les feuilles par défaut, puis applique aux registres entiers :

    F_M(X,Y;f)=clamp(X+Y-floor(M*f),0,M),
    E_M(X,Y;A)=clamp(floor(A*X*Y/M),0,M),
    J_M(X,Y)=isqrt(X*Y),
    C_M(c)=M-floor(M*c).

Pour l'écho, la formule coïncide avec celle du manuel lorsque le facteur d'accord entier vaut M*A ; si M*A n'est pas entier, elle est une extension rationnelle explicitement proposée et non une exigence normative. La comparaison des résolutions présuppose cette même valeur normalisée A. Les autres formules reprennent les lois de résilience de DYAD-02.

## 2. Obstruction à la projection d'une composition (D)

DYAD-02 établissait la projection exacte par arrondi dirigé d'une loi isolée lorsque ses entrées sont exactement dilatées. Cette propriété ne se transmet pas aux compositions par simple application de l'arrondi du dernier noeud.

Prendre S=2 et l'expression

    H=F(E(1/2,1/2;1),1;1/2).

A résolution S, les entrées de l'écho sont (1,1), et son résultat entier est floor(1*1/2)=0. L'assemblage donne clamp(0+2-1,0,2)=1, soit 1/2 normalisé.

A résolution 2S=4, les entrées de l'écho sont (2,2), et son résultat entier vaut 1. L'assemblage donne clamp(1+4-2,0,4)=3, soit 3/4 normalisé. La projection par plafond prescrite pour un assemblage isolé donne ceil(3/2)=2, différent du résultat grossier 1.

Toutes les entrées et tous les coefficients sont exactement représentables à ces deux résolutions. En particulier, ce contre-exemple ne dépend pas de l'extension rationnelle du coefficient d'écho. L'échec provient exclusivement de la troncature intermédiaire. Il ne contredit pas les théorèmes de DYAD-02. Une projection unique au dernier noeud ne suffit donc pas en général.

## 3. DY7a — Algèbre d'intervalles dyadiques emboîtés (D)

A résolution M, représenter une valeur réelle x par un intervalle entier [l,u] signifiant l/M<=x<=u/M. Les deux extrémités sont dans [0,M]. Pour une feuille rationnelle x, prendre l=floor(M*x), u=ceil(M*x). Pour les deux entrées d'un noeud, noter leurs intervalles [l_x,u_x], [l_y,u_y]. On définit les opérations suivantes (le clamp ci-dessous est à valeurs dans [0,M]) :

    F:
      l=clamp(l_x+l_y-ceil(M*f)),
      u=clamp(u_x+u_y-floor(M*f)).
    E:
      l=clamp(floor(A*l_x*l_y/M)),
      u=clamp(ceil(A*u_x*u_y/M)).
    J:
      l=isqrt(l_x*l_y),
      u=ceil_sqrt(u_x*u_y).
    C:
      l=M-ceil(M*c),
      u=M-floor(M*c).

La racine supérieure entière ceil_sqrt(P) vaut isqrt(P) si P est un carré, isqrt(P)+1 sinon. Les divisions rationnelles et les racines entières se calculent exactement sans flottants. Les récurrences à reste de DYAD-02 peuvent raffiner les bornes des coefficients.

**Théorème d'enveloppe.** Pour tout arbre fini du domaine du §1 et toute résolution M, l'intervalle de sortie contient simultanément la valeur continue exacte et la valeur normalisée de l'évaluation entière à résolution M.

Preuve par induction. Pour les feuilles et C, les deux valeurs sont encadrées par les arrondis opposés. Les trois autres fonctions sont croissantes en chacun des arguments sur [0,1], pour f et A fixés. Pour la valeur continue, appliquer cette monotonie aux deux intervalles enfants puis arrondir les extrémités vers l'extérieur. Pour l'évaluation entière, appliquer les mêmes bornes aux registres enfants, en tenant compte du fait que les arrondis employés dans F_M, E_M et J_M sont compris entre les arrondis inférieur et supérieur prescrits. Les opérations de saturation sont croissantes et conservent l'encadrement. La preuve vaut aussi pour un DAG fini sans cycle, par ordre topologique. Elle n'exige pas l'indépendance des deux branches : des sous-expressions communes peuvent rendre l'intervalle moins serré, mais jamais invalide. □

**Théorème d'emboîtement.** A l'échelle 2M, les bornes l',u' satisfont l'>=2l et u'<=2u à chaque noeud. Donc les intervalles normalisés sont emboîtés.

En effet, chaque formule est la composition d'une fonction monotone sur des bornes normalisées, d'une saturation éventuelle et d'un arrondi vers l'extérieur sur la grille. Par induction, les entrées fines sont incluses dans les entrées grossières. L'arrondi inférieur sur la grille fine est au moins l'arrondi inférieur sur la grille grossière, car cette dernière est incluse dans la première ; l'arrondi supérieur vérifie l'inégalité inverse. Cela établit l'inclusion au noeud. Pour F, le signe négatif du coefficient f explique précisément l'inversion des arrondis. □

Aucune égalité des évaluations entières projetées n'est déduite de l'emboîtement. Les deux valeurs entières peuvent être différentes, comme au §2.

## 4. DY7b — Exposant de convergence gouverné par la profondeur d'intrication (D)

Noter w_T(M)=(u-l)/M la largeur normalisée de l'intervalle d'un sous-arbre T. Pour M>=1 :

    feuille ou C: w_T <= 1/M;
    F: w_T <= w_X+w_Y+1/M;
    E: w_T <= A*(w_X+w_Y)+2/M;
    J: w_T <= sqrt(w_X+w_Y)+2/M.

Pour F, la différence entre les deux arrondis de M*f vaut au plus un. La saturation est 1-lipschitzienne. Pour E, sur [0,1], |xy-x'y'|<=|x-x'|+|y-y'| ; le coefficient A multiplie cette borne, et les deux arrondis extérieurs ajoutent au plus deux unités de grille. Pour J, utiliser sqrt(b)-sqrt(a)<=sqrt(b-a) pour 0<=a<=b, puis la même borne sur le produit. Les arrondis extérieurs ajoutent au plus deux unités de grille. Ces majorants ne supposent aucune borne positive inférieure sur les résiliences.

Définir h_T comme le nombre maximal de noeuds J sur un chemin de la racine de T à une feuille. Pour les feuilles et C, h_T=0. Pour F et E, h_T=max(h_X,h_Y). Pour J, h_T=1+max(h_X,h_Y). Fixer les constantes récursives

    B_feuille=B_C=1,
    B_F=B_X+B_Y+1,
    B_E=A*(B_X+B_Y)+2,
    B_J=sqrt(B_X+B_Y)+2.

**Théorème.** Pour tout arbre fini fixé,

    w_T(M) <= B_T * M^(-1/2^h_T).

Preuve par induction. Pour M>=1, remplacer les deux exposants enfants par le plus petit (celui correspondant à leur profondeur maximale), ce qui ne diminue pas le majorant. Dans les noeuds F et E, additionner les bornes et absorber le terme en 1/M. Dans J, la racine carrée divise l'exposant par deux et le terme 2/M est encore absorbé. □

En particulier l'intervalle se contracte vers la valeur continue unique lorsque M=S*2^j tend vers l'infini. La valeur entière normalisée converge vers la même limite, puisqu'elle est contenue dans cet intervalle. Si une tolérance positive est prescrite, l'évaluation par raffinements successifs peut s'arrêter dès que u-l<=M*tolérance (test rationnel exact si la tolérance est rationnelle). Ce test termine pour chaque arbre fini. La certification d'un arrondi final exact à un seuil peut en revanche nécessiter un traitement supplémentaire des cas d'égalité : une tolérance positive ne résout pas toutes les décisions de comparaison exacte.

### 4.1. Optimalité de l'exposant uniforme (D)

L'exposant 2^(-h) ne peut pas être amélioré dans une borne uniforme sur les entrées, même pour une famille simple composée d'un écho neutre et de h intrications.

Prendre S>=2 pair, deux feuilles 1/S et 1/2, et A=1. L'écho continu est 1/(2S), mais l'écho entier à résolution S donne floor(1*(S/2)/S)=0. Composer ensuite h fois J avec une deuxième entrée égale à 1.

L'évaluation entière grossière reste nulle à chaque noeud, tandis que la valeur continue finale est exactement

    x_h(S)=(1/(2S))^(1/2^h).

L'erreur normalisée est donc x_h(S). Pour h fixé et S pair croissant, elle est proportionnelle à S^(-1/2^h). Toute borne uniforme en S de type O(S^(-beta)) avec beta>2^(-h) est impossible sur cette famille. Les valeurs d'entrée varient avec S ; on ne revendique pas ce taux inférieur pour chaque arbre à feuilles rationnelles fixées indépendamment de S.

A l'échelle 2S, le premier écho vaut exactement 1/(2S) normalisé et n'est plus nul. La composition peut donc être très sensible à un bit perdu près de zéro. Les intervalles emboîtés permettent de distinguer cette perte de résolution d'une valeur réellement nulle. Ce phénomène est différent du défaut de localité des monoïdes de phase.

## 5. Qualification et reproductibilité

Rejeu : node verification/boolean/verify_dyadic_composition.js.
Certificat : results/boolean/dyadic_composition.json.

Le certificat exécute sept formes d'arbres sur les 125 triplets de feuilles du quart de grille, aux huit résolutions 4*2^j, j=0..7. Les coefficients rationnels sont fixés. L'évaluation entière est comparée à une implémentation directe indépendante (racine carrée de référence bit par bit, distincte de la dichotomie des bornes). Pour les sous-domaines sans racine, la valeur continue est vérifiée par calcul rationnel exact. Chaque noeud vérifie l'encadrement de sa valeur entière et l'emboîtement avec sa résolution précédente. Le contre-exemple du §2 est rejoué. Pour la famille du §4.1, huit résolutions initiales S=2,4,16,64,256,1024,4096,65536 et cinq profondeurs h=0..4 sont testées à travers seize raffinements. La valeur réelle finale est encadrée indépendamment par les inégalités de puissances entières

    2S*l^(2^h) <= M^(2^h) <= 2S*u^(2^h).

Résultat PASS_EXACT : 875 arbres, 41770 noeuds d'intervalles, 37000 noeuds d'évaluation directe, 36860 contrôles d'emboîtement, 41770 contrôles d'encadrement entier, 7000 comparaisons à l'évaluateur natif, 3000 contrôles rationnels continus, 40 familles profondeur/résolution, zéro assertion échouée.

Les théorèmes d'encadrement, d'emboîtement, de convergence et d'obstruction sont analytiques (D). Les tests finis sont V. Le choix du modèle continu et des coefficients fixes est méthodologique ; les règles de composition des autres registres FEP ne sont pas unifiées ici. Les constantes de convergence sont des majorants analytiques, non des mesures de performance. Aucun transfert externe, aucune modification normative, aucune originalité bibliographique revendiquée.

## 6. Note de recherche différée — poids dyadiques et fonctions booléennes

Consigne de recherche à conserver, formulée par l'utilisateur :

> Les poids dyadiques pondèrent des fonctions booléennes.

Pour un prochain lot, explorer des expressions de la forme sum_i w_i f_i(x), où les f_i prennent leurs valeurs dans {0,1} et les w_i sont des rationnels dyadiques. Distinguer une représentation par bits à poids distincts d'une pondération générale avec signes, recouvrements et retenues. Étudier ensuite les relations possibles avec la friction, l'écho, les formes normales booléennes et les mécanismes de raffinement ci-dessus. Il s'agit d'une orientation explicitement différée : aucune équivalence avec l'algèbre FEP complète n'est démontrée ni revendiquée dans DYAD-03.
