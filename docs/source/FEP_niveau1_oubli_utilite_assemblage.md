# FEP — Quotient observationnel de l'assemblage et horizon exact d'oubli

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0 niveau 1, 2026-12-01. Manuel §§1.1–1.2, 2.1–2.2, 4.2 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Profil de coefficients de référence, B>=2, L>=1, K>=2, S>=1 entiers, tau=ceil(S/4). Suite de la PR54. D : démonstration ; V : vérification finie ; relecture indépendante requise. Aucune modification de loi.

## 1. Définition d'une utilité opérationnelle limitée

Deux entrées droites b,b' sont équivalentes pour l'assemblage si, pour tout état résident a, a⊕b=a⊕b'. Cette relation ne suppose aucune distribution et ne définit pas la valeur sémantique ou future d'une information. Elle concerne exclusivement une application de la loi d'assemblage à une entrée droite ; elle ne prétend pas préserver les interactions entre opérations. La notion générale est le noyau d'une application (ici de l'application qui associe à b sa translation droite). Aucune revendication de nouveauté bibliographique.

## 2. Quotient exact des entrées droites (D)

Pour b=(v,r,t,s,h), poser e_j=min(r,h_j). Supprimer de la suite ordonnée (v_j,e_j) toutes les positions où e_j<tau. Noter W(b) la suite restante. Définir la signature U(b)=(W(b),t,s) si W(b) est non vide, et une unique signature inactive ∅ sinon.

Théorème : b et b' sont équivalentes pour l'assemblage si et seulement si U(b)=U(b').

Suffisance : lorsque le résident est vide, les évidences sont e_j ; sinon elles sont floor(e_j (K+z)/(2K)), avec facteur compris entre 0 et 1. Une occurrence supprimée dans W ne peut donc être admise par aucun résident. Pour les autres, la phase et la polarité déterminent le même facteur, et la suite ordonnée des évidences détermine tous les appariements, la sélection, la friction, la consolidation et le résultat. Les indices absolus des occurrences supprimées n'interviennent pas : les règles d'ordre et de départage ne dépendent que de l'ordre relatif. Une signature inactive ne peut déclencher aucune modification.

Nécessité : choisir un résident vide, de résilience nulle et de phase/polarité fixées. Pour une signature non vide, toutes ses occurrences sont admises, aucune ne rencontre une résidente et leur nombre est <=L. La sortie contient exactement W(b) sous forme de motif décoré, avec les phases et polarités de b. Pour la signature inactive, la sortie est le résident vide. Ainsi ce seul résident sépare toutes les signatures. □

Toutes les signatures non vides sont réalisables en choisissant r=S, des forces dans tau..S et les symboles désirés. Leur nombre, y compris la signature inactive, est

C_0=1+2K sum_{l=1}^L [B(S−tau+1)]^l.

Le nombre de signatures effectivement disponibles après un oubli de durée d est

C_d=1+2K sum_{l=1}^L [B max(0,S−tau+1−d)]^l.

En effet l'image de F_d a toutes ses forces et résiliences <=max(0,S−d) par PR54. Chaque signature compatible est réalisable dans cette image. La capacité de distinction des traductions droites actuellement disponibles est log2 C_d ; elle ne mesure ni la reconstruction de la signature originelle ni l'entropie moyenne.

## 3. Horizon exact de récupération de la signature originelle (D)

Supposons que l'observateur connaît d. Pour d<tau, la signature U(b) se reconstruit exactement à partir de y=F_d(b).

Si r_y=0 alors r_b<=d<tau et b est inactive. Sinon r_b=r_y+d ; chaque occurrence survivante avait exactement la force h_y+d. Toute occurrence disparue avait force <=d<tau ; elle ne pouvait jamais être admise avant oubli. Reconstituer les évidences et appliquer le seuil tau restitue donc U(b). Les phases et polarités n'ont pas changé. Formellement ker F_d est inclus dans ker U pour 0<=d<tau.

Réciproquement, dès d>=tau, prendre deux états de mêmes phase/polarité : un état vide de résilience nulle et un état à un symbole, de force et résilience tau. Leurs signatures sont distinctes mais leurs images par F_d sont égales. Ainsi

ker F_d ⊆ ker U si et seulement si d<tau.

C'est une borne exacte, pas une approximation probabiliste. Pour le profil officiel B=36, L=6, K=8, S=1000, tau=250, l'horizon maximal universel est d=249, soit 24 pas usuels de 10. À d=250, une distinction utile à l'assemblage peut être irrécupérable. Pour tau=1 seul d=0 est universellement sûr.

Critère local au-delà de cet horizon, pour y dans l'image de F_d : U est constant sur la fibre de y si et seulement si |m_y|=L et r_y>0. Dans ce cas la fibre est singleton (PR54). Si r_y>0 mais |m_y|<L, on peut ajouter dans un antécédent une occurrence disparue de force tau, qui serait admissible avant oubli. Si r_y=0 et y est non vide, choisir r_b=0 ou tau avec les forces survivantes relevées : la première signature est inactive et la seconde active. Si r_y=0 et y est vide, le témoin précédent convient. Ces constructions valent aussi pour d>=S, où seul le cas vide est possible. □

## 4. Récupérabilité n'est pas invariance du comportement (D)

Il ne faut pas conclure que a⊕F_d(b)=a⊕b, même pour d<tau. Au profil officiel, b=("0",1000,0,+1,(250)) admet son symbole face à un résident vide ; F_1(b)=("0",999,0,+1,(249)) ne l'admet plus. La signature originelle demeure décodable, mais le comportement effectif a changé. La restauration décrite au §3 est une opération d'observation mathématique, pas une nouvelle loi ou un renforcement autorisé de l'état. Si l'observateur ignore d, l'énoncé de reconstruction ne s'applique pas.

Il n'existe pas d'horizon universel strictement positif qui protège toutes les distinctions pertinentes aux trois opérations. Dès d=1, deux entrées b=("0",0,0,+1,(1)) et b'=("",0,0,+1,()) sont confondues par l'oubli, mais un résident portant "0" distingue leurs échos, même avec résilience résultante nulle. Pour l'effacement, prendre b=("0",1,0,-1,(1)) et b'=("",0,0,-1,()), résident a=("0",1000,0,+1,(1)) au profil officiel : le premier efface le symbole, le second laisse a intact. Ces témoins persistent pour d>=1 par l'action de monoïde de l'oubli. Ils ne concernent pas une utilité sémantique, mais une différence de sortie de la loi. Ils démontrent que la fenêtre de protection de l'assemblage ne doit pas être généralisée.

## 5. Contrôle du calcul informationnel sous distribution uniforme

En reprenant la formule de fibres de PR54, pour chaque longueur l de sortie, le nombre de motifs décorés est [B(S−D)]^l, D=min(d,S). La taille de la fibre est F_l=sum_j binom(l+j,j)(BD)^j, multipliée par D+1 pour r_y=0, et par 1 pour chacune des S−D résiliences positives. Sous distribution uniforme sur les états initiaux, la perte conditionnelle H(X|F_d(X)) est la somme sur les fibres non vides de |fibre|/|E| log2 |fibre|. Le taux de récupération unique est le nombre d'états appartenant aux fibres singletons divisé par |E|. Toutes les cardinalités sont BigInt, et seuls les logarithmes et rapports sont approchés.

Pour B36,L6,K8,S1000 : d=10, perte 0.7010801749 bit et taux unique 93.1108348854 % ; d=100, 9.1286948686 bits et 47.7805808167 % ; d=500, 50.5628154838 bits et 0.7804478508 % ; d=1000, 100.7815220509 bits et 0 %. Ces résultats recoupent les calculs présentés précédemment. Ils ne décrivent pas une distribution réelle d'utilisation.

Pour l'assemblage seul, log2 C_0≈92.335618 bits et log2 C_10≈92.219582 bits. La différence est une réduction de capacité des signatures effectives, non une perte irréversible de signature originelle : celle-ci reste décodable à d=10.

## 6. Qualification V et intégration

Le noyau forgetting_utility_core.cjs expose la signature, sa reconstruction pour d<tau, le nombre de classes, et le calcul d'entropie sous l'hypothèse uniforme. Il ne modifie pas le noyau officiel et ne doit pas être utilisé comme validateur d'admission.

Le vérificateur a effectivement exécuté six profils (les cinq du laboratoire, plus B2,L1,K3,S8 pour un seuil tau>1). Il compare pour chaque résident et entrée droite la sortie à celle du représentant de sa signature ; il contrôle que la sortie du résident vide distingue les classes. Il regroupe ensuite les antécédents oubliés par fibre pour chaque d=0..S+1 et contrôle le critère local, le seuil universel et le nombre de signatures post-oubli. Résultats :
- 3 524 716 comparaisons d'assemblage ;
- 3 878 contrôles par résident vide ;
- 23 116 évaluations d'oubli ;
- 4 796 restaurations exactes avant l'horizon ;
- 26 contrôles de domaines au-delà de l'horizon ;
- trois témoins de limitation au profil officiel ;
- toutes les assertions réussies.

Reproduction : `node research/full_state/verify_forgetting_utility.cjs`. Résultats : results/full_state/forgetting_utility.json.

La démonstration analytique ne dépend pas de l'énumération des six profils. Aucun oracle tiers nouveau ni workflow CI exécuté pour ce lot ; qualification distante et relecture indépendante ouvertes. Manuel PDF inchangé, aucune extension de loi, aucun changement des checkpoints. Le choix de définir d'abord une utilité par les translations droites d'assemblage est méthodologique ; il ne remplace ni l'étude des fibres des autres opérations ni une définition de pertinence fondée sur une tâche. Les résultats justifient un examen ultérieur de la consolidation, notamment de la durée de protection des occurrences proches du seuil, sans modification prématurée de l'oubli.
