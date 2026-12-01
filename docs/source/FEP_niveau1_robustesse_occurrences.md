# FEP — Robustesse des occurrences : confirmation partielle, concurrence et oubli

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1, 2026-12-01. Manuel §§1, 2.1–2.3 et 4.2 (blob ea0f39f7e582f126d4e7230a8c987fccc951596e). Coefficients du profil de référence. Suite ciblée de PR56. Les lois sont inchangées. D = démonstration ; V = vérification finie ; relecture indépendante requise.

## 1. Trois événements distincts

Une occurrence résidente peut être évincée lors de la sélection, supprimée par oubli lorsque sa force atteint zéro, ou rester présente mais devenir inadmissible comme occurrence entrante face à un motif vide ou aligné. Le dernier événement se produit lorsque min(r,h_i)<tau. L'étiquette d'origine utilisée dans cette note sert uniquement à suivre une occurrence pendant le calcul ; elle n'est pas ajoutée à l'état FEP. Les répétitions ne doivent pas conduire à confondre deux occurrences du même symbole.

## 2. Certificat exact de sélection (D)

Fixer un résident non vide a et une entrée b. Après appariement selon le manuel, noter H_i=min(S,h_i+c_i) la force de la résidente i, avec c_i=ceil(e/4) si elle est confirmée, zéro sinon. Soit A_i le nombre de résidentes dont H_j>H_i, plus celles dont H_j=H_i et j<i. Soit C_i le nombre de candidates non appariées dont l'évidence est strictement supérieure à H_i. Les indices sont dans l'ordre initial des résidentes.

La résidente i est retenue si et seulement si A_i+C_i<L.

En effet, le tri officiel ordonne les forces par ordre décroissant, privilégie les résidentes à égalité, puis l'ordre d'origine. Le rang exact de i vaut donc 1+A_i+C_i. Pour une candidate de force e, le nombre de résidentes qui la précèdent est le nombre des H_j>=e ; les autres candidates la précèdent si leur force est supérieure, ou égale avec un indice entrant antérieur. Ces deux critères déterminent exactement la sélection sans devoir trier la totalité du pool.

Si i est retenue, après un oubli F_d, elle subsiste si et seulement si H_i>d. Elle reste admissible comme occurrence entrante face à un résident vide ou aligné si et seulement si H_i>=tau+d et r_1>=tau+d, où r_1 est la résilience juste après assemblage. Ces conditions ne garantissent pas l'admission sous une interférence quelconque.

En particulier, une confirmation ne suffit pas à garantir la rétention : elle augmente H_i mais la sélection reste compétitive.

## 3. Pire cas de résilience sous plafond d'évidence (D)

Fixer une borne entière E entre 0 et S telle que, pour toute occurrence entrante, min(r_b,h_bj)<=E. Le plafond porte sur l'évidence brute, avant modulation de phase. Pour E<tau, toute entrée est intégralement rejetée. Pour E>=tau, toute évidence admise est au moins tau. Le nombre n d'évidences confirmées ou de candidates retenues est <=L. Par conséquent, lorsqu'une consolidation a lieu,

g>=tau, phi=floor(S n/(2L))<=floor(S/2).

Une entrée vide ne change pas la résilience. Le minimum exact de la résilience après assemblage, sur toutes les entrées autorisées, est donc

R_min(r,E)=r si E<tau,
R_min(r,E)=max(0,r+min(0,tau−floor(S/2))) sinon.

La borne est atteinte : si tau−floor(S/2)>=0, prendre l'entrée vide. Sinon prendre une entrée de longueur L alignée avec le résident, dont le préfixe est le motif résident, complétée par L−|m| symboles quelconques, et avec toutes les évidences brutes égales à tau. Toutes les résidentes sont confirmées et les L−|m| candidates occupent les places libres ; n=L et g=tau. Cette construction ne requiert pas de symbole absent. Le minimum est indépendant des forces résidentes.

Au profil officiel S=1000,L=6,tau=250, le pire assemblage admissible peut donc diminuer la résilience de 250 unités (avec plancher à zéro), même si les occurrences sont toutes confirmées. Ce risque est propre à la friction de consolidation, et non à l'oubli.

## 4. Garantie universelle de rétention sous plafond (D)

Supposer maintenant que l'alphabet contient au moins un symbole absent du motif résident. Cette hypothèse est satisfaite pour tout motif du profil officiel B=36,L=6.

Si E<tau, l'assemblage est l'identité. Sinon, une résidente i est retenue pour toute entrée autorisée si et seulement si h_i>=E.

Suffisance : H_i>=h_i>=E et toute candidate a une force <=E ; aucune candidate ne peut précéder i. Au plus |m|−1<=L−1 autres résidentes la précèdent.

Nécessité : si h_i<E et E>=tau, choisir une entrée alignée constituée de L copies d'un symbole absent, toutes d'évidence E. Aucune confirmation, donc H_i=h_i. Les L candidates précèdent i et l'évincent. Le seuil est ainsi exact, non une simple borne pessimiste.

Lorsque la rétention est universelle, la force minimale de i juste après assemblage vaut h_i, puisque la confirmation ne diminue jamais la force, et que l'entrée vide réalise h_i. Après un oubli de durée d>=0, la garantie de présence pour toutes les entrées est donc exactement

(E<tau ou h_i>=E) et h_i>d.

La garantie d'admissibilité de cette même occurrence pour toutes les entrées, après oubli, face à un résident vide ou aligné, est exactement

(E<tau ou h_i>=E), h_i>=tau+d, R_min(r,E)>=tau+d.

Les minima de force et de résilience n'ont pas besoin d'être atteints par la même entrée : l'énoncé est universel sur toutes les entrées. Chaque condition est nécessaire et leur conjonction est suffisante.

Sans plafond plus faible que S, la seule force garantissant la rétention contre toute entrée est S. Cela ne contredit pas les cycles hors saturation de PR56 : ils supposent un calendrier et des entrées contrôlés. Après oubli positif, aucune force n'est égale à S ; il n'existe donc plus de garantie universelle de rétention au prochain assemblage arbitraire, si le motif subsiste et que l'alphabet possède un symbole absent. Ce n'est pas une affirmation de perte inévitable, mais l'existence d'une entrée admissible qui peut provoquer l'éviction.

## 5. Conséquences au profil officiel

Pour un oubli de 10 unités après un assemblage, les conditions exactes de protection d'une occurrence contre toutes les entrées plafonnées sont :

| E | Force initiale minimale | Résilience initiale minimale |
|---:|---:|---:|
| 0 à 249 | 260 | 260 |
| 250 | 260 | 510 |
| 500 | 500 | 510 |
| 900 | 900 | 510 |
| 1000 | 1000 | 510 |

Ces valeurs protègent l'occurrence pour ce seul événement suivi de l'oubli ; elles ne sont pas un invariant de protection indéfinie sous entrées arbitraires. Elles ne concernent que l'admissibilité face à un résident vide ou aligné. Un plafond E<tau signifie absence de toute consolidation, pas absence de l'oubli.

Témoin d'éviction : résident "012345", forces (1000,990,900,800,700,600), résilience 1000, phase 0, polarité +1. Entrée alignée "666666" à évidence 1000. Résultat "066666", toutes forces 1000, résilience 1000. Cinq occurrences ont été évincées ; la résilience maximale n'atteste pas leur conservation.

Témoin de friction : même résident, entrée alignée "012345" à évidence 250 par occurrence. Toutes les occurrences sont confirmées, aucune éviction ; les forces deviennent (1000,1000,963,863,763,663). La résilience diminue pourtant de 1000 à 750, sans aucun oubli. Les deux exemples illustrent l'indépendance des risques de perte de contenu et de perte d'admissibilité.

## 6. Qualification et réutilisation

Le moteur research/full_state/robustness_core.cjs expose inspect, worstResilience et guarantee. Le premier calcule les rangs, forces, appariements, consolidation et sortie à partir de la loi officielle ; les deux derniers fournissent le pire cas et le certificat universel sous plafond. Les états sont supposés valides et les paramètres bornés comme dans le laboratoire ; ce n'est pas une interface de production.

Le vérificateur a effectivement exécuté six profils, dont un profil B=3,L=2 pour vérifier le cas d'un symbole nécessairement absent. Pour chaque résident non vide et toute entrée, il compare la sortie à celle du noyau full_state et la rétention étiquetée à un oracle de tri indépendant. Il agrège ensuite, pour chaque résident, tous les minima d'évidence autorisée, et compare la garantie analytique à l'énumération exhaustive des entrées et des durées d'oubli testées.

- 3 176 088 comparaisons de sorties complètes ;
- 5 758 728 comparaisons de rang/rétention d'occurrences ;
- 67 152 contrôles des garanties universelles sous plafond, sur les résidents ayant un symbole absent ;
- 12 700 contrôles du minimum de résilience ;
- deux témoins du profil officiel et le tableau de seuils.
Toutes les assertions réussissent. Les compteurs décrivent différents contrôles qui peuvent porter sur les mêmes couples ; leur somme n'est pas un nombre d'états indépendants.

Reproduction : `node research/full_state/verify_robustness.cjs`. Résultats : results/full_state/robustness.json.

Le choix d'une borne d'évidence et d'une entrée adversariale est méthodologique ; il ne constitue pas une nouvelle loi, ni une recommandation de limiter artificiellement les évidences. L'absence d'une garantie universelle ne prouve pas une dégradation moyenne dans un contexte réel. Une distribution ou une classe d'entrées pertinentes serait nécessaire. Aucun changement de loi, du noyau full_state, des checkpoints ni du PDF. Relecture indépendante et antériorité non établies, qualification distante non réalisée dans ce lot. La prochaine étude doit revenir aux fibres de l'écho et de l'assemblage, et distinguer leurs pertes exactes des mesures de protection étudiées ici.
