# FEP-DYAD 12 — Densité d'ambiguïté et nouveaux intervalles de dimensions exactes

Prolongement non normatif de DYAD-10 et DYAD-11. On conserve les spectres V_t issus du produit complet de t tranches P={a dans {0,1}^7: |a|=0 mod 3}, la dimension affine à fonctions booléennes libres et la constante gratuite. Le verrouillage des espaces colonnes, l'invariant de non-affinité sur chaque fibre et le théorème des deux états de DYAD-11 sont utilisés sans modification. Les bases factorielles de DYAD-10 et les bases réduites de DYAD-11 conviennent toutes deux.

## 1. Théorème (D)

Pour tout t>=1,

    r_R(V_t)=7t,
    max(ceil(log2(t+3))-1, ceil(log2(3t+2))-2)
       <= Delta(V_t)=r_D(V_t)-7t
       <= floor(log2(t))+1.

En particulier, pour j>=3 et

    floor((4*2^(j-1)-2)/3)+1 <= t <= 2^j-1,

on a r_D(V_t)=7t+j. Les cas t=1,2,3 sont également exacts par DYAD-11. Sur chaque tranche dyadique 2^(j-1)<=t<2^j, l'intervalle de nouveaux cas exacts représente asymptotiquement deux tiers de la tranche. Les autres cas restent encadrés à une unité près. Cette affirmation concerne les cas certifiés par ces bornes, pas la proportion de spectres quelconques de dimension fixée.

## 2. Borne de densité d'ambiguïté (D)

Dans la décomposition de DYAD-11, C_j(a)=ell_j(a)+u_j dot g(a), les ell_j sont des formes affines additives sur les blocs. On fixe éventuellement certains blocs, et tous les autres varient indépendamment sur P. Soit S l'ensemble des états correctifs effectivement réalisés sur le domaine résiduel, s=|S|. Soit une colonne réductrice, c'est-à-dire ell_j non constante et u_j dot g non constant sur S. Poser E=Im(ell_j), v=|E|. Un état z est compatible avec une valeur e dans E si e+u_j dot z appartient à {0,1}. Cette compatibilité est une condition nécessaire, non une affirmation que toute paire compatible est effectivement réalisée.

Chaque état est compatible avec au plus deux valeurs de E ; chaque valeur de E est compatible avec au moins un état. Donc 2<=v<=2s. Noter A l'ensemble des valeurs compatibles avec au moins deux états. Le double comptage donne

    |A| <= 2s-v.

Une valeur e hors de A détermine g de façon unique. Si v>s, une telle valeur existe. Il ne peut alors y avoir un bloc libre inactif pour ell_j : en choisissant un contexte réalisant e et laissant ce bloc varier, g serait constant sur sa fibre, ce que l'invariant de DYAD-11 exclut. Donc tous les m blocs libres sont actifs. Si les formes locales ont des images E_i, chacune a au moins deux valeurs, et le lemme de somme d'ensembles donne m<=v-1.

Si aucune forme locale n'a exactement deux valeurs, chacune en possède au moins trois. On obtient v>=2m+1 et m<=floor((v-1)/2)<=s-1.

Sinon, considérer un bloc dont la forme locale prend exactement deux valeurs a<b. L'ensemble des décalages D provenant de la constante et des autres blocs possède au moins m valeurs, par indépendance et la borne de somme d'ensembles, valable également lorsque m=1 (un décalage). Pour chaque d de D, au moins une des deux valeurs a+d,b+d doit appartenir à A. Sinon, sur la fibre correspondante, l'état g est déterminé par les deux valeurs de la forme locale. Chacune de ses composantes est alors affine en cette forme locale, donc affine dans les sept coordonnées du bloc, en contradiction avec l'invariant. Une valeur ambiguë z peut couvrir au plus deux décalages, d=z-a ou d=z-b. Il en résulte

    m <= |D| <= 2|A| <= 2(2s-v).

Combiné à m<=v-1, cela donne 3m<=4s-2. Ainsi, dans tous les cas de forte densité v>s,

    m <= floor((4s-2)/3).

Ce résultat borne directement le nombre de blocs libres, sans procéder à une réduction d'état.

## 3. Budget global (D)

On démontre pour tout domaine résiduel que le nombre m de blocs libres est borné par

    U(1)=0, U(2)=1, U(s)=floor((4s-2)/3) pour s>=3.

Les cas s=1,2 sont établis dans DYAD-11. En l'absence de colonne réductrice, l'argument terminal de DYAD-11 donne m<=floor((s-1)/2). Si une colonne réductrice a v>s valeurs, le §2 donne directement la borne U(s).

Il reste 2<=v<=s. Le procédé de réduction de DYAD-10 fixe au plus v-1 blocs et laisse au plus h états, où h=s-1 pour v=2, et h=floor(2s/v) pour v>=3. En effet, si v=2, au moins une des deux valeurs exclut un état, car u_j dot g est non constant et la somme de deux ensembles d'au moins deux valeurs ne peut être incluse dans {0,1}. Si v>=3, choisir une valeur compatible avec au plus floor(2s/v) états par double comptage. Fixer les blocs actifs à un profil réalisant la valeur choisie ; le domaine restant est un produit complet non vide. Dans les deux cas, 1<=h<s. U est croissante, donc l'induction donne m<=v-1+U(h).

Il suffit de vérifier v-1+U(h)<=U(s). Pour v=2, la pente 4/3 et les deux cas de base assurent 1+U(s-1)<=U(s). Pour s=3,4 et v>=3, h=2 et v-1+U(2)=v<=U(s). Pour s>=5, v>=3, h>=2, on peut majorer U(h) par floor((4h-2)/3). L'inégalité voulue découle de

    3(v-1)+4h <= 4s.

Puisque h<=2s/v, il suffit que 3(v-1)<=4s*(v-2)/v. Pour v=3 ou 4, cela découle de s>=5 (respectivement 6<=4s/3 et 9<=2s). Pour v>=5, utiliser s>=v : le membre droit est au moins 4(v-2), lequel est >=3(v-1). La démonstration par induction est complète.

## 4. Conséquences dimensionnelles (D)

Dans une représentation dyadique minimale à 7t+k fonctions, le verrouillage donne un état correctif g de dimension au plus k, donc s<=2^k. Par l'invariant, s>=2 pour t>=1. Le §3 implique

    t<=floor((4*2^k-2)/3), donc 3t+2<=2^(k+2).

En particulier k>=ceil(log2(3t+2))-2. Conserver également la minoration de DYAD-11, qui est utile aux petites dimensions. Le témoin entier de DYAD-10 reste valable et donne k<=floor(log2(t))+1. Cela établit le §1 sans supposer que les fonctions correctives sont locales, indépendantes ou additives.

Les intervalles exacts découlent du seuil 3t+2>2^(j+1) (exclusion de k=j-1) et de t<=2^j-1 (majoration k<=j). Exemples : [5,7], [11,15], [21,31], [43,63], [85,127], [171,255]. Le nombre de cas certifiés exacts dans chacune de ces tranches est 2^j-1-floor((2^(j+1)-2)/3), de rapport tendant vers 2/3 avec la taille 2^(j-1) de la tranche.

## 5. Vérification (V)

Rejeu : node verification/boolean/verify_dyadic_ambiguity_density.js.
Certificat : results/boolean/dyadic_ambiguity_density.json.

Le vérificateur examine s=3..2048, toutes les valeurs possibles de v=2..2s et les coûts abstraits de réduction. Il calcule indépendamment le budget récursif résultant de ces inégalités. Pour la forte densité, il contrôle les deux majorants floor((v-1)/2) et min(v-1,2(2s-v)). Il vérifie la couverture de décalages par un ensemble ambigu sur un petit domaine entier ; l'argument du §2 est analytique et couvre les réels. Enfin, il compare les bornes DYAD-11 et DYAD-12 pour t=1..4096 et contrôle les seuils des intervalles jusqu'à j=20.

PASS_EXACT : 2096127 cas de faible densité, 2098173 cas de forte densité, 2046 budgets récursifs, 1536 contrôles de couverture de décalages, 2731 dimensions exactes certifiées sur t=1..4096, dont 2708 nouvellement déterminées par rapport à DYAD-11. Zéro assertion échouée.

Ce banc ne parcourt pas les matrices alternatives ni les grands spectres. Les dimensions exactes reposent sur les preuves analytiques et les lemmes antérieurs. On ne déduit pas la formule exacte pour les valeurs restantes de t, ni une borne optimale du budget abstrait sur tous les états effectivement réalisables. Le choix de compter les compatibilités nécessaires (plutôt que les paires réalisées) est méthodologique ; il laisse potentiellement une marge de raffinement. Aucune revendication d'originalité bibliographique, de gain d'inférence, de réduction effective du nombre de portes ou de transfert logiciel externe. Référentiel normatif FEP inchangé. Relecture indépendante requise.

Intégration : #106 fusionnée au SHA 1e72b63d2ce2822771cd60d3f83ce975ec137e39, #107 redirigée vers main et en cours de qualification au moment de ce développement. Branche empilée sur c22e3f91a1550abbef2f38a0d66c1306b50525aa pour préserver la CI de #107.
