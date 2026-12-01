# FEP — Fibres exactes d'oubli temporel et d'effacement ciblé

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1, 2026-12-01. Source normative : manuel 6.0, §§1.1–1.2, 2.1, 4.1–4.2 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Coefficients et lois inchangés. Paramètres entiers admissibles B,L,K,S. Étude individuelle des transformations, non de leurs interactions. D = démonstration ; V = vérification finie exacte. À relire indépendamment.

## 1. Information sur l'état et information historique

Pour une application T:E→E, la fibre de y est T^(-1)({y}), et son cardinal f_T(y) mesure le nombre de candidats à un état antérieur si T et y sont connus. Une fibre vide signifie que y n'est pas accessible par T ; un singleton signifie que l'antécédent est unique. Une fibre de cardinal supérieur à 1 représente une perte de distinction irréversible par toute continuation déterministe identique. Ce cardinal n'est pas l'entropie de Shannon sans distribution de probabilité ; log2 |im T| est la capacité maximale de distinction par la sortie, non une entropie moyenne. Le chapitre sur l'information historique (parenthésages) traite d'un autre problème : distinguer des histoires de calcul plutôt que des états résidents. Ne pas les confondre.

## 2. Fibres de l'oubli F_d (D)

Poser D=min(d,S) et y=(m,r,theta,sigma,h), l=|m|. L'image de F_d est exactement constituée des états de forces <=S−D et de résilience <=S−D. En effet, chacune de leurs forces survivantes est relevée de D, et r>0 est relevé de D ; pour r=0, choisir r initial nul. Si D=S, il n'y a aucune occurrence survivante. Le même raisonnement couvre d=0 et d>S.

Pour un état admissible de cette image, définir c_r=D+1 si r=0, et c_r=1 sinon. Alors

|F_d^(-1)(y)| = c_r sum_{j=0}^{L−l} binom(l+j,j) (BD)^j.

Preuve : les l occurrences survivantes, ordonnées comme dans y, ont chacune une force initiale h_i+D, unique. Si j occurrences disparaissent, choisir leurs positions parmi l+j, puis chacune des j occurrences possède B choix de symbole et D choix de force positive. La reconstruction est injective en ces données, même avec des symboles répétés : la force initiale <=D ou >D détermine sans ambiguïté les positions disparues. La phase et la polarité sont imposées par y. La résilience initiale est unique si r>0, et peut prendre les valeurs 0..D si r=0. Additionner sur j. La fibre vaut zéro hors image. □

Corollaire : pour y de longueur L dans l'image, le motif décoré antérieur est unique. L'oubli ne détruit donc pas nécessairement toute distinction ; la réversibilité locale dépend de la longueur et de la résilience. Pour d>0, B>=2, et une sortie de longueur <L, la fibre contient au moins deux motifs décorés distincts. Pour une sortie de longueur L, elle est singleton exactement si r>0 (ou d=0).

## 3. Image, partitions et capacité (D)

Le cardinal de l'image est

I_d=2K(S−D+1) sum_{j=0}^L [B(S−D)]^j.

C'est le cardinal de l'espace des états avec échelle résiduelle S−D, y compris S−D=0 où seuls les états vides de résilience nulle restent. Les images sont emboîtées strictement pour 0<=d<S, puis constantes à 2K. Le monoïde F_{d+e}=F_e F_d du manuel entraîne que les partitions en fibres s'agrègent : si F_d(x)=F_d(x'), alors F_{d+e}(x)=F_{d+e}(x'). Pour d<S, cette agrégation est stricte entre d et d+1 : deux états vides de même phase/polarité, de résiliences d et d+1, se distinguent sous F_d mais se confondent sous F_{d+1}. Pour d>=S, la partition finale distingue exactement phase et polarité.

La capacité de distinction de la sortie est log2 I_d bits : maximum de l'entropie de sortie sur les distributions d'entrée, obtenu en choisissant un antécédent par sortie et une distribution uniforme sur ces représentants. La diminution de cette capacité par rapport à d=0 n'est pas la quantité moyenne d'information perdue pour une distribution donnée.

Profil officiel B=36, L=6, K=8, S=1000 (et non B=10 utilisé uniquement dans certains exemples des notes précédentes). Pour le pas usuel d=10, la capacité passe de 104.78152205 à 104.68004003 bits, tandis qu'une sortie vide, de résilience nulle et de phase/polarité fixées, possède exactement 24011303762005571 antécédents. Ces deux mesures sont différentes : une faible diminution de capacité globale peut coexister avec une fibre particulière très grande. Cette fibre n'est pas revendiquée comme fibre maximale. À d=1000, I_d=16, capacité 4 bits. Les cardinalités sont calculées exactement par BigInt, seuls leurs logarithmes sont approchés.

## 4. Fibres de l'effacement ciblé (D)

Fixer l'entrée b=(v,r_b,theta_b,sigma_b,h_b) et T_b(x)=x⊖b. L'effacement conserve phase et polarité ; tout antécédent d'une sortie y possède ces deux coordonnées. On peut donc calculer z une seule fois à partir de y et b. Poser q=|v| et, pour q>0 et z<0, c_j=floor(min(r_b,h_bj)(−z)/K). Si q=0, z>=0 ou tous les c_j sont nuls, la transformation est l'identité sur le secteur phase/polarité considéré, et la fibre de y vaut 1.

Sinon, les antécédents inactifs ont un motif ne commençant pas par v ; ils sont conservés sans changement. Ils apportent exactement un antécédent si y ne commence pas par v, zéro sinon. Tout antécédent actif possède exactement v comme préfixe de longueur q, suivi d'un suffixe quelconque ; il subit une perte de force strictement positive puisque au moins un c_j>0 et toutes les forces initiales sont positives.

Pour compter les préfixes actifs, traiter les q occurrences de v dans l'ordre. Utiliser une table C_j(k,s), où j est le nombre de positions du préfixe traitées, k le nombre de survivantes déjà appariées aux k premières occurrences de y et s la perte totale de force. Initialiser C_0(0,0)=1, autres cases nulles. Pour chaque position j suivante, deux possibilités disjointes :

- disparition : la force initiale est h=1..c_j ; ajouter C aux cases (k,s+h) ;
- survie : le symbole doit être celui de la prochaine occurrence de y, et sa force initiale est h_y[k+1]+c_j<=S ; ajouter C à (k+1,s+c_j).

À la fin, les k premières occurrences de y sont les survivantes du préfixe et les l−k restantes sont le suffixe intact. Il n'y a qu'un suffixe possible, et la capacité impose q+l−k<=L. La perte de résilience est floor(s/q) avant écrêtage. Pour une résilience de sortie r, noter R(r,e)=min(e,S)+1 si r=0, 1 si r>0 et r+e<=S, 0 sinon. La fibre exacte est donc

f_T(y)=1_{y ne commence pas par v} + sum_{k admissibles,s} C_q(k,s) R(r,floor(s/q)).

Le raisonnement compte des états antérieurs et non des choix redondants : un préfixe de forces détermine ses positions disparues et survivantes ; la longueur du suffixe est déterminée par k ; la résilience est indépendante de la sélection des occurrences. Les secteurs inactif et actif sont disjoints. La récurrence est valable avec des symboles répétés et des seuils c_j nuls. □

## 5. Implémentation réutilisable

Le moteur information_fibres_core.cjs expose forgetCount, eraseCount et size. Les cardinalités sont des entiers BigInt. L'effacement emploie la convolution d'une ligne de DP par une fenêtre de c_j unités ; une somme glissante permet de traiter chaque ligne en temps linéaire en D_b=sum c_j, au lieu de multiplier par c_j. Deux couches de table suffisent. Pour q>0 et D_b>0, complexité en opérations arithmétiques O(q(min(q,l)+1)(D_b+1)) et mémoire O((min(q,l)+1)(D_b+1)). Les coûts binaires dépendent de la taille des entiers. Aucune mesure de vitesse réelle n'est revendiquée. Le moteur suppose des états valides du manuel ; son contrôle local de dimensions/forces/résilience n'est pas un validateur complet d'alphabet, phase ou polarité. Il ne faut pas l'exposer comme interface d'admission.

Exemple de référence : b=("aaa",1000,0,-1,(1000,500,250)), y=("",0,0,+1,()). La fibre a exactement 36604166668 éléments. Le préfixe actif doit être entièrement supprimé et il ne peut y avoir de suffixe. L'état vide lui-même est inactif et compte pour 1. Il s'agit d'une fibre particulière, non d'une moyenne ni d'un maximum.

## 6. Qualification (V)

Le vérificateur a effectivement exécuté cinq profils complets du laboratoire (90,360,504,630,1376 états). Il compare les fibres d'oubli à une table des sorties directes ; il compare les fibres d'effacement à l'implémentation officielle du laboratoire (règle du manuel §4.1), en balayant chaque entrée droite et chaque sortie possible, y compris les fibres vides. Les sommes des fibres sont égales au cardinal de l'espace d'états.

- 13936 fibres d'oubli vérifiées pour d=0..S+1.
- 2681992 évaluations directes d'effacement et autant de fibres calculées indépendamment.
- 2983 contrôles de masse et/ou de cardinal image.
- 75624 fibres d'effacement vides et 44456 fibres de cardinal >1 sur le domaine testé.
- Toutes les assertions ont réussi.

Les deux compteurs de fibres d'effacement portent sur les couples (entrée droite, sortie), et non sur des sorties distinctes tous profils confondus. L'algorithme de comptage inverse est indépendant de l'algorithme direct, mais l'implémentation directe de l'effacement n'a pas encore été relue par un oracle tiers. La preuve générale est analytique ; les petits profils ne prouvent pas à eux seuls l'universalité. Aucune revendication d'antériorité bibliographique. Aucun changement de loi ni de noyau full_state, aucun changement des checkpoints existants. PDF cumulatif inchangé. Le choix de l'oubli et de l'effacement avant les autres opérations est une décision de méthode : leur structure permet un comptage inverse exact. Prochaine priorité : fibres d'écho et assemblage, puis synthèse des invariants propres au noyau.

Reproduction : `node research/full_state/verify_information_fibres.cjs`. Résultats : results/full_state/information_fibres.json.
