# Piste 3 — Classification complète de l'couplage soustractif croisé et stabilité des cycles

4 décembre 2026 (Europe/Paris). Référentiel FEP 6.0 Release 1.0, niveau 1, §§2–4, source normative docs/source/FEP_6.0_manuel.src.html, blob ea0f39f7e582f126d4e7230a8c987fccc951596e. Prolongement de RETENTION_RETROACTION.md, §§1–6. Paramètres B≥2, L≥2, K≥2, S≥1 entiers, constantes de référence. Deux symboles distincts, ordre fixe, phase 0, signe positif, résilience 0. Une force nulle correspond à l'absence du symbole. D = démonstration ; V = contrôle fini. Le manuscrit et les lois restent gelés.

## 1. Carte native et hypothèses (D)

Noter g=S−floor(S/(2L)), c=ceil(g/4), d le délai d'oubli commun, θ le seuil commun. Supposer
    0<d<c, θ>d, θ+c−1≤S.
Définir, en notation scalaire, R(h,b)=h si b=0, min(S,h+c) si b=1 et h>0, g si b=1 et h=0. Poser F(h,b)=max(0,R(h,b)−d).
La carte étudiée est
    (a,b) → (F(a,[b<θ]), F(b,[a<θ])).
Elle est réalisée exactement sur le secteur des deux forces par les deux gardes basses Q_low de RETENTION_RETROACTION.md §2, calculées sur le même état initial, deux assemblages, F_d, puis un écho par le masque complet canonique. Elle coûte au plus 12 opérations (2×4 + 2 + 1 + 1), avec constantes et copies gratuites. L'exécution du circuit n'inspecte pas un bit par une condition externe. Les deux forces, leur ordre, le motif, la phase, le signe et la résilience sont contrôlés, pas uniquement les deux indicateurs de seuil.

Le haut est h≥θ, le bas h<θ. Les hypothèses assurent θ≤S−d, et g>d. Poser
    I=[ℓ,ℓ+c−1], ℓ=θ−d>0,
    r=gcd(c,d), q=c/r.
Le symbole r dans cette note est un pgcd, pas la résilience du résident, qui est fixée à zéro. Chaque valeur dans I est positive. Sur I, la rétroaction négative individuelle est la translation x→x−d mod c après le changement de coordonnée x=h−ℓ (voir RETENTION_RETROACTION.md §5).

## 2. Régions d'exclusion et réduction aux rotations (D)

Si une seule voie est haute, elle reçoit la consolidation et l'autre ne la reçoit pas. La première reste haute, converge vers S−d (c>d) ; la seconde reste basse, décroît vers 0. Ces régions sont invariantes et conduisent aux deux points fixes distincts (S−d,0) et (0,S−d).

Tant que les deux voies sont dans la même catégorie, leurs commandes coïncident et chacune suit la même carte négative individuelle N(h)=F(h,[h<θ]). Si une catégorie différente apparaît à une étape ultérieure, la région d'exclusion s'applique définitivement. Sinon, toutes deux entrent en temps fini dans I : la convergence scalaire de N vers I est démontrée dans RETENTION_RETROACTION.md §5, y compris depuis h=0. Cette réduction ne remplace pas le circuit natif ; c'est une analyse de sa trajectoire. Les forces dans I ne s'annulent jamais.

## 3. Blocs synchronisés : classification exacte (D)

Écrire c=rq, d=rp, avec gcd(p,q)=1. Dans I, écrire de manière unique h=ℓ+rj+e, 0≤j<q, 0≤e<r. Le seuil haut/bas est déterminé exclusivement par j : la catégorie basse équivaut à j<p, car h<θ ⇔ rj+e<d. La translation par −d modulo c transforme j en j−p mod q et conserve e.

Deux voies de même j ont donc toujours la même catégorie, même si leurs restes e diffèrent. Elles restent synchronisées, et l'état complet revient après exactement q itérations, puisque la rotation sur j a ordre q. Pour chaque couple ordonné de restes (e_0,e_1), les q valeurs de j forment un cycle distinct.

Deux voies de j différents ne peuvent rester synchronisées indéfiniment. Supposons le contraire. Comme j−np parcourt toutes les classes modulo q, l'indicatrice du bloc {0,...,p−1} serait invariante sous la translation non nulle j_1−j_0. Or ce bloc propre, non vide et consécutif sur le cercle possède une seule frontière de type 0→1 (entrée dans le bloc). Une translation conservant son indicatrice doit fixer cette frontière, donc être nulle modulo q. Contradiction. Une différence de catégorie survient au plus tard dans les q états successifs, après quoi l'une des deux exclusions devient invariante.

**Théorème.** Sous les hypothèses du §1, la carte d'couplage soustractif croisé possède exactement
    2 points fixes,
    r² cycles distincts de période minimale q,
    cr états sur les cycles non triviaux.
Toute condition initiale (a,b)∈{0,...,S}² converge vers l'un de ces attracteurs. Aucun autre cycle n'est possible : toute trajectoire rejoint soit une région d'exclusion, soit deux rotations dans I, et les rotations non synchronisées rejoignent une région d'exclusion. Comme q>1, les cycles sont distincts des points fixes. La période concerne toutes les composantes FEP dans ce secteur, pas un simple score. Les attracteurs sont ceux de la carte fixe avec constantes, non ceux de l'algèbre entière sous toute composition possible.

## 4. Bassin diagonal exact et sensibilité (D)

Si r=1, les seules rotations synchronisées sont diagonales. Si de plus θ≤g−c, une paire non diagonale ne peut jamais rejoindre la diagonale avant l'exclusion :
- avec les deux forces hautes, la soustraction commune d ne tronque aucune force à zéro (θ>d) ;
- avec les deux forces basses strictement positives, le renforcement c suivi de d est une translation stricte, sans saturation (θ+c−1≤S) ;
- avec une force nulle et l'autre h strictement positive et basse, leurs nouvelles valeurs sont g−d et h+c−d ; elles sont différentes puisque h<θ≤g−c.
Une paire déjà dans une région d'exclusion ne peut rejoindre la diagonale, par invariance de cette région. La diagonale elle-même est invariante et converge vers son cycle de q=c états. Ainsi son bassin contient exactement S+1 conditions initiales, et les deux bassins fixes, échangés par permutation des voies, contiennent chacun S(S+1)/2 états. La classification est exhaustive sur ce secteur à deux forces, pas sur tous les états FEP.

Pour une paire initiale positive dans I, l'ordre strict des forces est conservé tant que les catégories coïncident, puisque les deux forces subissent la même translation non saturée. Pour r=1, une différence d'une seule unité de force entre les voies suffit à provoquer une séparation en au plus q états successifs. La voie de force supérieure devient la voie haute et converge vers S−d, l'autre vers zéro. Une perturbation minimale du cycle diagonal peut donc changer l'attracteur final. Ce résultat déterministe n'implique pas une mesure de robustesse au bruit, d'exposant de Lyapunov ni de chaos. Pour r>1, des différences de force à l'intérieur d'un même bloc de taille r sont au contraire préservées sur le cycle synchronisé ; la frontière des blocs détermine la classe d'évolution. Les restes sont deux variables indépendantes sur le secteur synchronisé.

## 5. Profil officiel : contrôle du nombre d'attracteurs par l'oubli (D/V)

B=36,L=6,K=8,S=1000 ; g=917,c=230. Les deux voies occupent deux symboles du motif, sans nouvel opérateur.

| d | θ | pgcd(c,d) | Points fixes | Cycles | Période | Bassin gauche | Bassin droit | Bassins cycliques réunis | Transitoire max |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 250 | 1 | 2 | 1 | 230 | 500500 | 500500 | 1001 | 999 |
| 7 | 500 | 1 | 2 | 1 | 230 | 500500 | 500500 | 1001 | 340 |
| 10 | 500 | 10 | 2 | 100 | 23 | 496009 | 496009 | 9983 | 100 |

Chaque ligne correspond aux 1002001 conditions initiales du secteur (S+1)², exhaustivement classifiées dans l'oracle scalaire. Les nombres de cycles et leurs périodes découlent du théorème ; les deux premières répartitions de bassins découlent aussi du §4. La troisième répartition et les transitoires maximaux sont des calculs finis, non des formules universelles. Le transitoire est le nombre de pas jusqu'à la première entrée dans un attracteur. Les bassins cycliques réunis de la troisième ligne comprennent les 2300 états périodiques et leurs antécédents. Changer d et garder θ=500, de 7 à 10, fait passer de trois à 102 attracteurs, avec période cyclique de 230 à 23. Il s'agit d'une modification d'un paramètre d'une composition F_d déjà autorisée, pas d'un changement des lois FEP. La théorie des rotations, des bassins et des couplages soustractifs est classique ; aucune revendication d'antériorité sur ces objets abstraits.

## 6. Qualification V

verify_cross_coupling_basins.js : graphe fonctionnel scalaire exhaustif sur 188 cartes (21 couples L,S petits, puis trois cartes officielles), 3248621 conditions initiales, 1239 attracteurs au total, 5342 états périodiques dont 4966 états sur cycles non triviaux. Chaque carte est classifiée par exploration de son graphe fonctionnel ; une seconde classification par catégories et blocs prédit le type de bassin pour chaque état. Les deux approches utilisent la même récurrence scalaire, donc ne sont pas deux implémentations indépendantes du noyau FEP. Les chiffres officiels ci-dessus sont reproduits par le JSON. Les conditions initiales de chaque carte sont exhaustives ; les valeurs L,S,d,θ testées sont sélectionnées. La somme des tailles de bassins est contrôlée et la symétrie des bassins fixes est vérifiée.

countercheck_cross_coupling_basins.js : réutilise l'oracle général du noyau (tri, LCS, appariement ordinal, effacement positionnel) de verify_feedback_retention.js, et reconstruit directement la carte native en 12 opérations. Il ne réutilise pas l'algorithme de graphe fonctionnel. Six profils (L,K,S,d,θ) : (2,3,17,1,5),(2,5,32,2,8),(3,4,63,3,16),(6,8,1000,1,250),(6,8,1000,7,500),(6,8,1000,10,500). 108 cycles non triviaux entièrement parcourus (2790 applications), retour exact des cinq composantes et minimalité des périodes ; 72 conditions initiales transitoires, 4754 pas comparés aux récurrences ; 948 perturbations de force d'une unité menées jusqu'au point fixe prédit. Les 100 cycles du profil officiel d=10 sont tous parcourus sur le noyau complet. Aucune assertion échouée.

Résultats : results/annexe_circuits/cross_coupling_basins.json et cross_coupling_basins_countercheck.json. Les deux bancs JS ont été effectivement exécutés ; ajout au manifeste ci/fep-replays.json (27 certificats JS en plus des vérificateurs Python/Rust). La qualification GitHub Actions et RemoteOps n'est pas déclarée avant exécution réelle. Le ruleset obligatoire 28696735 et l'autorisation auto-merge ont été constatés actifs. Le manuscrit et les lois demeurent inchangés.

## 7. Suite

Étudier les systèmes de plus de deux voies, les graphes de couplage soustractif et additif, la synchronisation partielle et le calcul des basculements. L'étude complète des secteurs non diagonaux à trois voies et plus reste ouverte. Distinguer propriétés analytiques, énumérations finies, et éventuelles applications physiques. Aucun changement de loi ou de manuscrit.
