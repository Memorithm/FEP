# FEP × Boole A8 — Optimalité locale d'ordre quatre en module impair

Note non normative prolongeant [A7](FUSION_A7_ORDER_FOUR_LOCAL_UPPER.md). On conserve les minima c(K,q), g(K,q), Delta(K,q)=g-c, en nombre de générateurs élémentaires.

## 1. Théorème (DA)

Pour tout entier impair K>=7,

    g(K,4)=c(K,4),
    Delta(K,4)=0.

Pour K=7, la longueur commune vaut six ; pour tous les impairs K>=9, elle vaut ceil(K/2). La classe 1 modulo 4 était déjà résolue dans A6. La nouveauté est la classe 3 modulo 4 : une construction optimale à rang huit, donc à deux cycles de quatre points, la résout sans imposer le rang quatre.

## 2. Construction optimale de rang huit (DA)

Écrire K=4t+3, t>=5. Noter [a..b] le bloc de cibles consécutives, réduit modulo K. Le mot

    W=[2t+2..3t] (3t+2) 0 0 [t..2t-2] (2t)

a (t-1)+1+2+(t-1)+1=2t+2=ceil(K/2) lettres. Son image exacte, par ordre croissant, est

    I=(0,1,2,2t-3,2t-1,2t,2t+1,4t).

Sa restriction à I est la rotation de deux crans, d'ordre 8/gcd(8,2)=4. Explicitement, les deux cycles sont

    (0,2,2t-1,2t+1),
    (1,2t-3,2t,4t).

L'image est donc entièrement périodique, et le mot est directement un élément d'un groupe local d'ordre quatre, de neutre sa quatrième puissance. Le mot lui-même est local ; la quatrième puissance n'est pas nécessaire comme étape de stabilisation. La borne inférieure d'A6 prouve son optimalité.

Cette réalisation montre que la recherche de mots locaux de rang égal à l'ordre est une restriction substantielle. Nous ne prouvons toutefois pas ici qu'un mot de rang quatre à la même longueur serait impossible pour cette classe.

## 3. Certificat paramétrique exact

La preuve des images utilise le moteur affine d'A7, avec coupures entières exactes. Pour toute entrée x, les paramètres entiers (t,x) satisfont t>=5 et 0<=x<K. Les expressions sont propagées à travers les deux blocs consécutifs (formule d'A4 §2.1) et les quatre lettres isolées. Les comparaisons strictes sont transformées en inégalités entières à marge un, et chaque réduction modulo K vérifie d'abord les bornes -2K<=expression<3K. Les divisions par PGCD de la partie linéaire et arrondis inférieurs du terme constant conservent exactement les solutions entières. L'élimination de Fourier-Motzkin fournit des conséquences nécessaires ; toute contradiction obtenue exclut les paramètres entiers de la cellule. Ce filtre n'est pas présenté comme un solveur entier complet.

Le certificat vérifie les bornes et l'ordre strict des huit points de I, puis propage une entrée arbitraire x. Pour chaque cellule finale, il exclut toutes les régions de sortie complémentaires à I par infaisabilité. Enfin, il rejoue symboliquement chacun des huit points d'I et vérifie que sa sortie est le point d'index décalé de deux modulo huit. Ces contrôles suffisent à établir l'égalité de l'image avec I et la permutation prescrite, sans borne supérieure sur t.

Le résultat est DA : la borne inférieure est analytique (A6), la construction est certifiée uniformément par le calcul paramétrique exact. Les certificats antérieurs restent inchangés.

## 4. Petits modules et conclusion

Pour K=15 (t=3), le même mot avec les deux cibles centrales remplacées par -2,-1 a rang huit et ordre quatre, en huit lettres. Pour K=19 (t=4), remplacer les deux cibles centrales par 0,2 donne un mot de rang huit et ordre quatre, en dix lettres. Ces deux cas sont rejoués directement.

Pour K=7,11, les témoins locaux d'A3 ont respectivement six et six lettres, égales aux minima cycliques d'A6. Pour K=9,13 et tous les K=1 mod 4 supérieurs, A6 donne déjà une construction locale optimale. Toutes les valeurs impaires admissibles sont donc couvertes. □

## 5. Rejeu et portée

Résultat exécuté : 1898 tests de faisabilité, 13080 combinaisons d'élimination, 1302 embranchements, 445 contrôles de couverture, 151 contrôles de sorties, 106 cellules de couches comptées avec multiplicité. Rejeu numérique de 73 modules K=15,19,...,303 : 5840 lettres, rang huit et permutation d'ordre quatre vérifiés. Zéro assertion échouée.

Rejeu : node verification/boolean/verify_order_four_odd_local.js. Certificat : results/boolean/order_four_odd_local.json. La construction à rang huit résout la métrique locale pour tous les modules impairs admissibles. La classification exacte des modules pairs demeure ouverte en général, avec la borne universelle 0<=Delta<=1 d'A7. La recherche exploratoire des formes normales paires a été effectuée mais n'a pas donné de preuve universelle dans ce travail. Aucun résultat de performance IA ni transfert externe. Référentiel normatif inchangé ; relecture indépendante et antériorité bibliographique non établies.
