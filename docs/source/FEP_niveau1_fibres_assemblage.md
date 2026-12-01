# FEP — Fibres exactes de l'assemblage par masques de rétention

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1, 2026-12-01. Manuel §§1,2.1–2.3 ; suite des fibres d'oubli, d'effacement et d'écho. D = démonstration ; V = vérification finie exacte. Paramètres entiers et coefficients du profil de référence. Aucune modification de loi.

## 1. Problème et séparation des coordonnées

Fixer l'entrée droite b et une sortie y=(m,r,t,s,h). Compter les résidents a tels que a⊕b=y. Contrairement à l'écho, la phase résidente peut être écrasée par une initialisation ou déplacée d'un cran ; la sélection peut effacer des occurrences pourtant confirmées.

Un résident vide admet toutes les évidences brutes >=tau, sans appariement. Si aucune n'est admise, la loi est l'identité et il existe un unique antécédent vide de y si y est vide. Sinon, toutes les candidates tiennent dans L places. Le motif décoré de sortie est imposé, ainsi que la phase/polarité de b ; les 2K phases/polarités initiales sont possibles. La résilience initiale est comptée par l'inverse scalaire décrit ci-dessous.

Un résident non vide conserve sa polarité et sa phase est dans {t,t−1,t+1} modulo K. Dédupliquer cet ensemble, notamment K=2. Il ne peut produire un motif vide car son pool contient au moins une occurrence de force positive et L>=1. Fixer l'une de ces phases suffit à calculer toutes les évidences modulées et leur admission.

## 2. Masques structurels et candidats (D)

Pour une longueur résidente l de 1 à L, choisir un masque M de positions résidentes retenues. Noter k=|M|. La restitution officielle écrit d'abord les résidentes retenues dans leur ordre initial : leurs symboles et forces finales sont donc exactement les k premières positions de y. Les |m|−k autres positions de y doivent être les candidates retenues.

Pour chacune des positions résidentes non retenues, énumérer son symbole parmi le support de b et une classe de symboles absents de b, de multiplicité B−|support(b)|. Cette dernière classe est exacte : ces symboles ne peuvent être confirmés et leur identité n'apparaît pas dans la sortie. Les symboles des résidentes retenues restent imposés par y, y compris s'ils sont absents de b. Ainsi chaque squelette compte des mots originaux disjoints et son poids est le produit des multiplicités des classes.

La confirmation par rang ordinal des occurrences admises détermine alors les gains c_i (zéro ou ceil(e/4)), les évidences confirmées, et la liste des candidates. Cela ne dépend d'aucune force résidente. Le nombre d'occurrences de sortie doit être min(L,l+nombre de candidates). Si la sortie n'est pas pleine, aucune résidente ne peut être écartée. Parmi les candidates, celles retenues sont nécessairement les |m|−k premières dans leur propre ordre de priorité (force décroissante, indice croissant). Leur restitution doit coïncider exactement avec le suffixe décoré de y. Cette condition ne suffit pas à elle seule : la frontière de sélection commune avec les résidentes est contrôlée ensuite.

## 3. Facteurs indépendants des forces (D)

La priorité totale du pool est (force décroissante, résidente avant candidate, indice croissant). Pour les résidentes retenues, H_i est imposée par y. La loi de renforcement est H_i=min(S,h_i+c_i). Le nombre de forces antérieures est 1 si H_i<S et H_i>c_i ; zéro si H_i<S et H_i<=c_i ; min(S,c_i+1) si H_i=S.

Toutes les occurrences déclarées retenues ont maintenant un rang relatif connu. Noter w la dernière d'entre elles dans l'ordre de priorité. Une candidate non retenue doit être strictement après w ; sinon rejeter le squelette. Chaque résidente i non retenue doit également être strictement après w. Cela impose H_i<=M_i, où M_i=H_w−1 si w est une candidate ou si w est une résidente d'indice supérieur à i ; M_i=H_w sinon. Le nombre de forces antérieures satisfaisant cette borne est S si M_i>=S, et max(0,M_i−c_i) sinon.

Ces contraintes sont indépendantes entre les forces antérieures : w est fixé par la sortie et les candidates retenues, et l'ordre relatif des occurrences non retenues ne joue aucun rôle. Leur produit donne exactement le nombre de vecteurs de forces compatibles avec le squelette. Les conditions de cardinal et de frontière garantissent que les occurrences retenues sont exactement les premières du tri total. Elles couvrent l'éviction d'une résidente confirmée ainsi que toutes les égalités de force.

## 4. Inverse de résilience et somme (D)

Le multiensemble V contient les évidences confirmées, même si leurs résidentes sont évincées, et les forces des candidates retenues. Pour n=|V|>0, poser g=floor(sum V/n)−floor(S n/(2L)), sinon g=0. Le déplacement de phase est celui de la loi officielle, uniquement si n>0 et z>0 ; vérifier que la phase obtenue est t.

La résilience initiale x produit r=clamp(x+g). Le nombre P(r,g) de solutions x dans 0..S est :
- r=0 : max(0,min(S,−g)+1) ;
- r=S : max(0,S−max(0,S−g)+1) ;
- 0<r<S : 1 si 0<=r−g<=S, zéro sinon.

Multiplier le produit des facteurs de force par P et par le poids des symboles absents, puis sommer sur les longueurs, phases et masques, et ajouter la contribution vide du §1. Chaque résident possède une unique phase, longueur, mot et masque déterminé par le tri. Les classes de symboles absents partitionnent exactement les mots non observés ; le comptage ne double donc aucun résident. La récurrence ne suppose pas de saturation et traite la consolidation sans évidences (identité) aussi bien que les cas actifs. □

## 5. Résultats au profil officiel

B=36,L=6,K=8,S=1000. Fixer b=("666666",1000,0,+1,(1000,...,1000)). Toutes les sorties ci-dessous ont phase 0, polarité +1 :

| motif | résilience | forces | cardinal de fibre |
|---|---:|---|---:|
| 666666 | 1000 | toutes 1000 | 955630956187015459418620250912 |
| 066666 | 1000 | toutes 1000 | 203829346543570438582336670 |
| 012345 | 1000 | toutes 1000 | 1 |
| vide | 0 | — | 0 |

La résilience et les forces maximales ne garantissent donc ni l'unicité de l'histoire résidente ni une perte systématique : avec la même entrée et les mêmes niveaux, une sortie peut avoir une fibre singleton ou une fibre immense. La cardinalité n'est pas une probabilité ni une entropie moyenne. La possibilité d'une reconstruction unique suppose que l'entrée droite est connue.

## 6. Qualification et portée

Le module assembly_fibres_core.cjs expose count, scalar, forceExact et forceBelow. Le calcul de cardinalité est exact en BigInt ; les petits coefficients utilisent les entiers Number dans les limites du laboratoire. Le comptage énumère des squelettes de longueur bornée et non les forces/résiliences initiales. Le regroupement des symboles absents réduit le domaine mais la complexité reste combinatoire en L et en support de b. Le code suppose des états valides et des paramètres bornés (masques binaires pour L<=6) ; il n'est pas une interface de production. Aucune accélération mesurée n'est revendiquée.

Le vérificateur a réellement exécuté 788616 évaluations directes d'assemblage et autant de comptages inverses exhaustifs sur quatre profils du laboratoire, 1584 contrôles de conservation de masse, 1546 contrôles indépendants de l'inverse de résilience, et les quatre exemples du profil officiel. Toutes les assertions ont réussi. L'inverse emploie des arguments distincts du tri direct ; aucune relecture tierce de la preuve n'est encore établie. Les quatre profils sont un choix de qualification bornée, pas une preuve par énumération de l'universalité. Aucune revendication bibliographique. Aucun changement de loi, du noyau full_state, des checkpoints ni du PDF.

Reproduction : `node research/full_state/verify_assembly_fibres.cjs`. Résultats : results/full_state/assembly_fibres.json.

L'ensemble des quatre transformations possède maintenant une méthode de comptage inverse exacte à entrée droite connue (durée connue pour F_d). La prochaine priorité est la synthèse des mécanismes distincts de perte et la consolidation éditoriale du manuel, pas la multiplication indéfinie des profils.
