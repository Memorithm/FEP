# Reconstruction ternaire par recherche de la coupure à la racine

Note de recherche du 4 décembre 2026 pour FEP 6.0, référentiel de Tarek Zekriti. Le résultat est une démonstration assistée par un certificat fini en entiers exacts. La relecture scientifique reste ouverte.

La [suite sur les interrogations ternaires](QUESTIONS_TERNAIRES_43_20.md) réutilise cette construction, établit les optima jusqu’à onze feuilles et abaisse le coefficient à 43/20.

## 1. Résultat et modèle

Un parenthésage binaire inconnu, fixe, possède n feuilles ordonnées. Une interrogation choisit leurs valeurs dans A = {0,1,2} et renvoie la phase à la racine. Dans le domaine de la [PR 24](https://github.com/Memorithm/FEP/pull/24), notamment pour tout module entier K ≥ 5, la restriction à A est la loi L(a,b) = a + signe(b−a). Le coût est le nombre maximal d'interrogations adaptatives sur un même arbre. Tous les logarithmes sont en base deux.

**Théorème.** Pour n ≥ 2, le coût optimal q(n) vérifie

$$
\lceil\log_2 C_{n-1}\rceil \le q(n) \le \lfloor 23n/10\rfloor.
$$

Pour n ≥ 1024, la majoration démontrée est même $q(n)\le\lfloor 23n/10-2\log_2 n-4\rfloor$. La minoration par le nombre de Catalan vient de la PR 24. La même question y recevait la majoration $2(n-2)+\lfloor(n-2)/2\rfloor$. La constante optimale au premier ordre reste ouverte. L'algorithme ci-dessous compte chaque consultation du parenthésage complet, y compris les consultations servant à examiner un sous-arbre.

## 2. Une question FEP compare la position de la coupure

Soit j le nombre de feuilles du fils gauche. Pour demander si j ≤ t, placer 0 sur les t premières feuilles et 2 sur les autres, avec 1 ≤ t < n. La réponse vaut 1 si j ≤ t et 2 sinon.

En effet, une expression terminée par 2 renvoie 1 ou 2. Plus généralement, une expression terminée par p dans {0,2} renvoie 1 ou p, par induction puisque L(a,1)=1 et L(a,p) appartient à {1,p}. Une expression constante vaut sa constante. Si j ≤ t, le fils gauche vaut 0 et le droit vaut 1 ou 2. Les deux produits valent 1. Si j > t, le gauche termine par 2 et le droit est constant à 2. Le produit vaut 2 dans les deux cas.

Une fois la coupure connue, toute comparaison dans un fils est réalisable en **une** interrogation globale. La réponse locale distingue deux valeurs {1,p}. Si le sous-arbre est à droite, remplir son frère gauche de 1 conserve la réponse, car L(1,y)=y sur A. S'il est à gauche, remplir son frère droit de 2−p envoie 1 sur 2−p et p sur 1. Ce codage est injectif sur les deux réponses. Le répéter jusqu'à la racine n'utilise que les coupures ancestrales déjà connues. Il suffit de décoder la valeur observée.

## 3. Coût fini H(n) et code alphabétique

H(1)=0. Pour n ≥ 2, affecter à la coupure j le coût futur $w_j=H(j)+H(n-j)$. Choisir un arbre binaire de comparaisons de seuil dont les feuilles sont les j dans l'ordre et qui minimise le maximum de $w_j+\text{profondeur}(j)$. Tout nœud de cet arbre teste un seuil autorisé par le §2. Les deux sous-arbres du parenthésage se reconstruisent ensuite successivement. H est le coût minimax de cette stratégie récursive qui détermine d'abord chaque coupure. Il fournit un majorant de q.

Pour un budget entier D, le code de j doit avoir longueur au plus D−w_j. Dans [0,2^D), en unités entières, il lui faut un intervalle dyadique aligné de largeur $2^{w_j}$. Placer les intervalles dans l'ordre, chacun à la première position alignée disponible. Chaque extrémité obtenue est minimale par induction sur j. Inversement, un tel placement définit des mots binaires préfixes dans l'ordre des j. Les embranchements comparent à un seuil et les sommets à un seul fils peuvent être sautés. Un code plus court que D−w_j peut être prolongé à cette longueur dans son propre intervalle. Si E est l'extrémité après le dernier placement, alors $H(n)=\lceil\log_2 E\rceil$. Le certificat recalcule ce résultat jusqu'à n=48 avec une seconde récurrence qui essaie explicitement toutes les coupures de chaque intervalle de candidats.

| n | 8 | 16 | 32 | 64 | 100 | 256 | 1024 | 2048 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| H(n) | 11 | 27 | 62 | 134 | 216 | 572 | 2331 | 4678 |

La minimisation alphabétique du maximum poids + profondeur est un problème classique. Voir Travis Gagie, *A New Algorithm for Building Alphabetic Minimax Trees*, 2009, [DOI](https://doi.org/10.3233/FI-2009-204). L'utilisation de la comparaison ternaire, le relèvement et la majoration ci-dessous sont les parties proposées pour FEP. L'antériorité spécifique à ce modèle d'interrogation reste à établir.

## 4. Certificat fini et prolongement à toute arité

Poser M=1024, N=2048, $c=23/10$ et $U(n)=cn-2\log_2 n-4$. Le calcul en entiers du §3 donne $H(n)\le cn$ pour 1 ≤ n < M et $H(n)\le U(n)$ pour M ≤ n ≤ N. La seconde inégalité est contrôlée sous la forme $2^{10(H(n)+4)}n^{20}\le 2^{23n}$.

Pour n > N, demander d'abord si $j\le\lfloor n/2\rfloor$. Dans la moitié indiquée, identifier $k=\min(j,n-j)$ par un code alphabétique de longueurs $l_k$. Dans la moitié supérieure le sens des comparaisons se renverse. L'arité paire attribue l'égalité à la moitié inférieure. Le coût de la coupure est au plus $1+l_k$.

* Pour k ≥ M, prendre $l_k=1+\lfloor\log_2(k^2)\rfloor$.
* Pour 1 ≤ k < M, partir de la même valeur et la diminuer jusqu'à satisfaire
  $$2^{10(H(k)+1+l_k)}N^{20}\le 2^{23k}(N-k)^{20}.$$
  Puis parcourir les indices en ordre décroissant en remplaçant $l_k$ par $\min(l_k,l_{k+1})$ pour k ≤ M−2. Les inégalités précédentes sont préservées.

Le certificat vérifie que ces longueurs sont positives et croissantes au sens large, y compris à la jonction. La masse de Kraft des 1023 petites tailles vaut exactement $1\,019\,239/1\,048\,576$. La masse de la queue est au plus $\sum_{k=M}^{\infty}1/k^2\le1/(M-1)$ par comparaison intégrale. Le total est inférieur à 1. Comme les longueurs sont croissantes, les intervalles de largeurs $2^{-l_k}$ se rangent dans [0,1) à partir de zéro, sans trou et alignés (toute largeur précédente est un multiple entier de la suivante). Ils donnent le code alphabétique voulu. Chaque préfixe fini suffit à l'algorithme.

**Induction forte.** Supposer les bornes acquises aux tailles inférieures à n > N. Le grand fils a taille n−k ≥ M. Pour k < M, utiliser le coût exact H(k) du petit problème. Son inégalité de code donne

$$
H(k)+1+l_k \le ck-2\log_2\frac{N}{N-k}
             \le ck-2\log_2\frac{n}{n-k}=U(n)-U(n-k).
$$

Pour k ≥ M, la marge disponible après les deux appels récursifs vaut

$$
U(n)-U(k)-U(n-k)=4+2\log_2\frac{k(n-k)}n
              \ge 2+2\log_2 k \ge 1+l_k.
$$

Dans chaque cas le coût total est au plus U(n). Les vérifications finies établissent la base et la validité du code. L'induction couvre toutes les arités ultérieures.

## 5. Reproduction et portée

Depuis la racine du dépôt, avec Python 3 standard, exécuter :

```sh
python3 -B verification/reconstruction/verify_root_split.py
```

Le vérificateur reconstruit chacun des 2 056 parenthésages de 1 à 9 feuilles en ne consultant que l'évaluateur ternaire de l'arbre caché. Il enregistre 20 854 consultations. Il vérifie également chaque position de coupure aux tailles 2048, 2049, 2050, 3073 et 4096, soit 13 311 décodages autour de la jonction des deux stratégies. Ces tests vérifient le comportement de l'algorithme. L'universalité repose sur les lemmes et l'induction du §4. La borne concerne les interrogations et ne garantit pas un temps de calcul linéaire. Le coefficient 2 de la minoration reste la prochaine cible.
