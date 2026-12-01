# FEP — Fibres exactes de l'écho : inversion de la résilience et comptage des motifs

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1, 2026-12-01. Source normative : manuel §§1.1–1.2, 2.1, 3.1–3.2 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Coefficients du profil de référence ; paramètres entiers. Suite de PR54 (oubli et effacement). Aucune loi modifiée. D = démonstration ; V = vérification finie exacte. Relecture indépendante requise.

## 1. Décomposition d'une fibre

Fixer l'entrée droite b=(v,r_b,t_b,s_b,h_b) et une sortie y=(m,r_y,t_y,s_y,h_y). On compte exactement les états résidents a tels que a⊗b=y. La phase et la polarité résidentes sont imposées :
t_a=t_y−t_b mod K, s_a=s_y s_b.
L'interférence z est donc connue une fois pour toutes. Cette réversibilité des deux coordonnées suppose que l'entrée droite b est connue ; elle ne vaut pas pour l'inversion simultanée des deux opérandes.

Pour chaque symbole, la j-ième occurrence appariée du motif de sortie correspond à la j-ième occurrence du même symbole dans v. Si cette occurrence manque dans v, ou si la force de sortie excède celle de la force entrante correspondante, la fibre est vide. Sinon, le nombre de forces antérieures compatibles avec la force de sortie h est 1 si h<h_bj, et S−h_bj+1 si h=h_bj, par la loi du minimum. Noter W le produit de ces nombres sur toutes les occurrences de m. Ce facteur ne dépend pas du choix du mot résident ayant m comme mot commun : l'appariement ordinal fixe les mêmes indices de v. Les occurrences résidentes non appariées ont chacune S choix de force. Ces choix sont indépendants de la résilience.

## 2. Inverse exact de la composante de résilience (D)

Pour une longueur résidente l et une LCS ell avec v, le nombre c de paires appariées vaut |m|. Le score rationnel du manuel donne un multiplicateur N/D avec

N = r_b [2K(l+|v|)+(8K+z)(c+ell)],
D = S 10K(l+|v|),

si l+|v|>0 ; sinon N=r_b, D=5S. Le résultat scalaire est min(S,floor(N r_a/D)). Poser P(r_y;N,D) le nombre de résiliences r_a dans 0..S qui produisent r_y.

Si N=0, P=S+1 pour r_y=0 et P=0 sinon. Si N>0, les antécédents entiers forment l'intervalle

[ ceil(r_y D/N), min(S, ceil((r_y+1)D/N)−1) ]

pour r_y<S. Pour r_y=S, la borne supérieure est simplement S. Un intervalle vide donne zéro. Ceci provient de l'inégalité définissant le plancher, avec une borne supérieure ouverte avant arrondi, et de la saturation. On compte donc les fibres scalaires exactement, y compris les valeurs de sortie inaccessibles. □

## 3. Histogramme structurel comprimé (D)

Pour v,m fixés, noter H(l,ell) la somme des poids S^(l−c) de tous les mots résidents u de longueur l tels que comm(u,v)=m et LCS(u,v)=ell. Aucun état de force ou de résilience n'est énuméré pour ce calcul.

La programmation dynamique maintient une couche par longueur de préfixe résident, avec deux coordonnées :
- k : nombre d'occurrences de m déjà produites ;
- R : ligne de programmation dynamique de la LCS du préfixe avec v.

Le préfixe m[0:k] détermine les nombres d'occurrences déjà appariées pour chaque symbole. En ajoutant une occurrence s au résident, si le nombre d'occurrences déjà appariées de s est inférieur à sa multiplicité dans v, elle doit produire exactement le symbole suivant de m ; sinon la transition est impossible. Si le symbole a déjà épuisé sa multiplicité dans v, ou s'il est absent de v, il ne produit pas de symbole dans m et ajoute S choix de force. La ligne R est mise à jour par la récurrence LCS scalaire du manuel. Les mots qui atteignent le même couple (k,R) à longueur fixée ont les mêmes possibilités de prolongement ; leurs poids peuvent être additionnés. Les symboles absents de v sont équivalents pour l'appariement et la LCS et peuvent être regroupés en une seule transition de multiplicité B−|support(v)|.

À chaque longueur l<=L, additionner les poids des états de k=c par valeur finale ell=R[|v|]. L'initialisation est le préfixe vide, k=0, ligne nulle et poids 1. Chaque mot est compté une seule fois dans la récurrence étendue à tous les symboles ; les poids représentent les choix indépendants des forces non appariées. L'agrégation des symboles absents est exacte, car ils ont tous la même transition et le même nombre de choix de force. On obtient

|{a:a⊗b=y}| = W sum_{l,ell} H(l,ell) P(r_y;N(l,ell),D(l)).

La formule inclut les motifs répétés et les antécédents de longueur différente. Le score doit conserver la LCS réelle : l'ordre des mots ne peut pas être remplacé par le seul recouvrement multiensemble. □

## 4. Cas fermés et bornes (D)

Si m est vide, le mot résident ne contient aucun symbole de v. Pour tout l, l'appariement et la LCS valent zéro ; le score est 1/5, y compris le cas des deux mots vides. En posant q_v=|support(v)|, la formule devient

P(r_y;r_b,5S) sum_{l=0}^L [(B−q_v)S]^l.

Si |m|=L, tous les mots résidents compatibles sont égaux à m, car il ne reste aucune place pour une occurrence non appariée. Le comptage se réduit au produit W P pour l=L et ell=LCS(m,v), sous réserve de compatibilité des multiplicités. La récupération unique de l'état équivaut alors exactement à W=1 et P=1.

Pour tout b,y, la phase et la polarité étant imposées, la fibre ne dépasse pas

M=(S+1) sum_{l=0}^L (BS)^l = |E|/(2K).

Ce maximum global, sur tous les couples (b,y), est atteint avec une entrée b de motif vide et résilience nulle et une sortie vide de résilience nulle, de phase/polarité quelconques. Tous les résidents du secteur phase/polarité imposé par y et b donnent alors cette sortie. Il ne faut pas interpréter ce maximum comme une perte moyenne.

## 5. Exemples exacts du profil officiel

B=36,L=6,K=8,S=1000. Fixer b=("012345",1000,0,+1,(1000,...,1000)). Pour les sorties suivantes, de phase 0, polarité +1 :

| motif de sortie | r_y | forces | cardinal de la fibre |
|---|---:|---|---:|
| vide | 0 | — | 3645121504050135004500150005 |
| "0" | 0 | 1000 | 475524030793571373183003 |
| "012345" | 1000 | toutes 1000 | 91 |
| "012345" | 999 | toutes 1000 | 1 |

Dans les deux dernières lignes, le motif et toutes les forces résidentes sont imposés. Le gain scalaire est 11/10. Une sortie saturée à 1000 correspond à r_a de 910 à 1000 ; une sortie à 999 impose r_a=909. Une seule unité de différence en sortie peut donc correspondre à un changement de 91 à un antécédent. Ce phénomène relève du plancher et de la saturation, et non de la disparition du motif.

Le maximum global M est 2179019646659518319953332037001. Autre exemple : b=y=("000111",1000,0,+1,(10,20,30,40,50,60)) ; le cardinal exact est 73874884030045124481. Les forces plafonnées par l'entrée peuvent provoquer une grande ambiguïté alors que le motif intégral et la résilience saturée subsistent.

## 6. Implémentation et qualification V

Le module research/full_state/echo_fibres_core.cjs expose scalarCount, histogram, prepare et count. Il sépare le calcul de l'histogramme, réutilisable pour v,m,B,L,S fixés, du comptage des forces et de la résilience. Les poids, préimages scalaires et résultats sont des BigInt ; la construction des petits coefficients du score suppose les paramètres bornés du laboratoire. Les chaînes de symboles utilisent des caractères unitaires de l'alphabet officiel. Le code suppose des états valides ; son contrôle local n'est pas un validateur complet. La table est comprimée par les lignes LCS ; aucune borne polynomiale en L, ni mesure d'accélération, n'est revendiquée.

Le vérificateur a réellement exécuté :
- 37 800 contrôles du comptage scalaire par balayage direct ;
- 2 681 992 évaluations directes de l'écho sur cinq profils exhaustifs, et autant de fibres calculées indépendamment ;
- 2 960 contrôles de conservation du nombre d'états par entrée droite ;
- 2 399 088 fibres vides et 47 192 singletons dans les couples (entrée droite, sortie) de ce domaine ;
- les exemples du profil officiel et le cas fermé à motif plein répété.

Toutes les assertions réussissent. Les compteurs de fibres vides et singletons ne sont pas des probabilités sous distribution uniforme des états résidents. L'algorithme inverse utilise des transitions distinctes de l'algorithme direct, mais n'est pas une revue tierce de la loi. Les petites configurations ne prouvent pas à elles seules le résultat général ; celui-ci découle des arguments des §§1–4.

Reproduction : `node research/full_state/verify_echo_fibres.cjs`. Résultats : results/full_state/echo_fibres.json.

Le choix du comptage inverse plutôt que d'une nouvelle classification des cycles répond à la nécessité d'équilibrer les axes de recherche. Aucune loi, aucun checkpoint et aucun PDF modifiés. Le nouveau module n'a pas encore fait l'objet d'une qualification RemoteOps ni d'une relecture indépendante. La nouveauté dans la littérature n'est pas établie ; les ingrédients (préimages de fonctions monotones, programmation dynamique LCS et comptage pondéré) ne sont pas revendiqués comme inventions. Suite : fibres de l'assemblage et consolidation des résultats dans le manuel.
