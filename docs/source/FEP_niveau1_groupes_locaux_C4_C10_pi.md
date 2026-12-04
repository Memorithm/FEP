# FEP — Groupes locaux C4 et C10 à π

Référentiel ZEKRITI TAREK, FEP 6.0 niveau 1. Extension expérimentale à pas unitaire, dans la continuité de la PR91. Noyau normatif inchangé.

## 1. Résultats

Soit alpha=1/pi et T_b(x)=x+u(b-x) sur Z, où u(d) vaut +1 si 0<frac(d alpha)<1/2, -1 si 1/2<frac(d alpha)<1, et 0 aux frontières. Deux mots U,V de translations, donnés explicitement dans le vérificateur, ont été construits.

* U (52 lettres) satisfait U^8=U^4 sur Z et possède le cycle (14,24,21,15).
* V (76 lettres) satisfait V^21=V^11 sur Z et possède simultanément les cycles (-12,-28,-31,-15,-6) et (-59,-56).

Ces identités sont globales, pas seulement vérifiées sur les cycles témoins.

Lemme : si une transformation W satisfait W^(t+p)=W^t, alors pour tout n>=t ses puissances se répètent modulo p. Si les périodes de cycles témoins ont un ppcm égal à p, les p puissances consécutives W^E,...,W^(E+p-1), avec E>=t multiple de p, sont distinctes et forment un groupe cyclique d'ordre p, de neutre idempotent W^E. La fermeture et les inverses suivent de la réduction des exposants modulo p à partir de E ; la distinction suit des cycles témoins.

Pour U, E=4, p=4 ; pour V, E=20, p=10, ppcm(5,2)=10. Ainsi C4 et C10 sont des groupes locaux du monoïde. Le sous-groupe engendré par V^22 dans le groupe de neutre V^20 est C5. Le neutre de chacun est distinct de l'identité globale, car la première translation est non injective.

## 2. Certificat global

La procédure de PR91 est réemployée avec un contrôle indépendant de chaque nouveau mot. Une trajectoire de L lettres partant de x a la forme x+s, |s|<=L. La décision d'une lettre b a pour seules frontières dans t=frac(x alpha) les phases frac(j alpha+h/2), j=b-s et h=0,1. Pour vérifier W^(t+p)=W^t on prend L=(t+p)*longueur(W), et tous les j entre min(b)-L+1 et max(b)+L-1. Le déplacement cumulé est constant sur les cellules ouvertes par induction sur les lettres. Pour alpha irrationnel seules les frontières h=0 appartiennent au registre minimal.

L'encadrement strict 3183098861837906/10^16 < 1/pi < 3183098861837907/10^16 est certifié à nouveau par les bornes entières de vingt termes de la série alternée de Machin. Vérifier la stabilité des quotients de réduction et l'ordre strict aux deux extrémités garantit la constance de la combinatoire sur tout l'encadrement. Les signes sont alors calculés exactement au représentant rationnel médian, aux milieux des cellules et aux frontières admissibles. Les déplacements entiers ne sont jamais réduits modulo un dénominateur : le registre demeure Z.

Le certificat compare les déplacements aux puissances t et t+p pour chaque cellule et chaque frontière admissible. Il vérifie séparément les cycles d'indices. Le test supplémentaire du cycle de période 2 de V explore les indices -1000..1000 et vérifie exactement le premier témoin trouvé.

Ces identités et cycles valent aussi pour tout alpha irrationnel du même encadrement strict, donc pour les copies réciproques de pi sous l'unité, et leurs opposés. Ils ne constituent pas une singularité spécifique à pi.

## 3. Résultats exécutés

| Mot | Lettres | Identité | Intervalle d'indices des frontières | Cellules ouvertes | Points admissibles |
|---|---:|---|---|---:|---:|
| U | 52 | U^8=U^4 | [-511,509] | 2042 | 1021 |
| V | 76 | V^21=V^11 | [-1692,1695] | 6776 | 3388 |

13227 comparaisons exactes, toutes réussies. Les trois cycles témoins sont certifiés. Les mots ont été sélectionnés lors d'une exploration pseudo-aléatoire reproductible (MT19937, graines 761209 et 89173), filtrée sur les grilles 113/355 et 33102/103993 ; seules les identités certifiées sur Z sont retenues. Le filtre rationnel n'est pas une preuve et ses sorties ne sont pas revendiquées exhaustives.

Reproduction : node verification/FEP_6.0_niveau1_voies/verify_pi_local_cyclic_four_ten.js

## 4. Limites

Il n'est pas démontré que tous les C_n existent, que les ordres sont non bornés, ni que les mots sont de longueur minimale. Le produit de groupes locaux de neutres différents n'est pas automatiquement un groupe local : l'existence de C3 et C4 ne suffit pas à déduire C12. Aucune priorité bibliographique n'est revendiquée. Relecture indépendante et qualification distante requises.

Sources internes : [PR91](https://github.com/Memorithm/FEP/pull/91), [PR90](https://github.com/Memorithm/FEP/pull/90), [rigidité des modules réels](FEP_niveau1_rigidite_modules_reels.md). Choix méthodologique : recherche de témoins suivie d'un certificat exact global ; aucune modification des lois ou du PDF.
