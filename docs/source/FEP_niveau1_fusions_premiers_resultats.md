# FEP — Fusions : synchronisation, noyau de l'écho, enroulement et échelle booléenne

Référentiel ZEKRITI TAREK, FEP 6.0 release 1.0, niveau 1. Lois inchangées : seule la loi de phase f_K(a,b)=a+u_K(b−a) mod K et le facteur de phase de l'écho z=s_a s_b (K−2D) sont utilisés. On note T_b(x)=f_K(x,b) et M_K le monoïde de transition (chapitre 17). D = démonstration ; DA = démonstration s'appuyant sur un certificat ou un théorème classique cité ; V = vérification finie ; C/O = conjecture/ouvert. Hérité/propre : chaque résultat applique des outils classiques à FEP ; l'antériorité de l'énoncé exact pour f_K reste à établir.

Rejeu : `python3 verification/fusions/verify_fusions.py` (sortie : `results/fusions/verify_fusions.txt`, environ 3 s).

## 1. Synchronisation : le plus court mot de réinitialisation vaut ⌊K/2⌋ (D)

Un mot w est de réinitialisation si T_w est constante. Fusion avec la théorie des automates synchronisants (borne de Černý (K−1)²).

**Théorème 1.** Pour tout K≥3, la longueur minimale d'un mot de réinitialisation de M_K est ⌊K/2⌋.

*Borne inférieure.* Pour S⊂Z/K, soit L(S) la longueur du plus petit arc contenant S. Chaque T_b déplace chaque point d'au plus 1. Si un arc A de longueur ℓ contient T_b(S), l'arc A élargi d'une unité de chaque côté contient S. Donc L(S)≤L(T_b(S))+2. Comme L(Z/K)=K−1 et L({x})=0, il faut au moins ⌈(K−1)/2⌉=⌊K/2⌋ lettres.

*K impair, K=2μ+1.* Il n'y a pas d'antipode : T_0 rapproche de 0 d'un pas tout point x≠0 et fixe 0. Après μ lettres T_0, tout point est en 0.

*K pair, K=2μ, μ≥3.* Mot 0 1 0^(μ−3) 1, de longueur μ (pour K=4 : 0 1).
- Après T_0, l'image est Z/K privé de μ−1 et μ+1 (§17.5).
- L'antipode de 1 est μ+1, absent. T_1 rapproche donc tous les points restants de 1. Les plus éloignés de 1 sont μ et μ+2, à distance μ−1 ; après T_1, tout point est à distance ≤μ−2 de 1, donc dans l'arc [3−μ, μ−1].
- Cet arc ne contient pas μ, antipode de 0. Les μ−3 lettres T_0 rapprochent chaque point de 0 d'un pas jusqu'à l'atteindre : le côté négatif (distance ≤μ−3) arrive en 0, le côté positif (distance ≤μ−1) arrive dans {0,1,2}.
- T_1 envoie {0,1,2} sur 1. □

V : BFS exacte sur les parties pour K=3..16 ; témoins pour K=3..200.

Remarque. La convergence est linéaire, à un pas par lettre, et très loin de la borne quadratique de Černý. La borne inférieure ne dépend que du déplacement unitaire, donc vaut pour toute loi à pas 1.

## 2. L'écho comme noyau défini positif : spectre exact (D)

Avec D la distance circulaire, c(D)=K−2D. Pour θ=2πD/K, c(D)/K=1−θ/π : c'est la probabilité de collision du hachage par hyperplan aléatoire (SimHash, Charikar 2002) et le noyau arc-cosinus d'ordre 0 (Cho–Saul 2009). Le facteur de phase de l'écho est s_a s_b · c(D).

**Théorème 2.** Les valeurs propres de la matrice circulante C=(c(j−i))_(i,j∈Z/K) sont, pour j≠0 :
- K=2μ : λ_j=(1−(−1)^j)/sin²(πj/K), c'est-à-dire 2/sin²(πj/K) pour j impair et 0 pour j pair ;
- K=2μ+1 : λ_j=2 sin²(πjμ/K)/sin²(πj/K) ;
et λ_0=Σc vaut K²/2 (K pair) ou (K²+1)/2 (K impair).

*Preuve.* Soit Δ²c(D)=c(D+1)−2c(D)+c(D−1), et ĉ(j)=Σ_D c(D)ω^(jD), ω=e^(2iπ/K). On a ĉ[Δ²c](j)=(ω^j+ω^(−j)−2)ĉ(j)=−4 sin²(πj/K) ĉ(j). La fonction tente c est affine par morceaux sur Z/K :
- K pair : Δ²c vaut −4 en 0, +4 en μ, 0 ailleurs ; sa transformée vaut −4+4(−1)^j.
- K impair : Δ²c vaut −4 en 0 et +2 en ±μ (car c(μ)=c(μ+1)=1, c(μ−1)=3), 0 ailleurs ; sa transformée vaut −4+4cos(2πjμ/K)=−8 sin²(πjμ/K).
On divise par −4 sin²(πj/K), non nul pour j≠0. □

**Corollaire.** Pour K impair, pgcd(μ,K)=1 car K−2μ=1 ; donc sin(πjμ/K)≠0 et C est définie positive. Pour K pair, C est semi-définie positive de rang μ+1 : toutes les fréquences paires non nulles sont annulées. La dichotomie pair/impair de FEP (antipode, chapitres 17 et 18) se retrouve dans le spectre de l'écho.

V : formule contrôlée pour K=3..80.

Conséquence. Le facteur de phase de l'écho est un produit scalaire dans un espace euclidien de dimension K (μ+1 si K pair), multiplié par les polarités. L'écho est donc une similarité par hachage, comme dans l'attention par hachage (Reformer).

## 3. Automate cellulaire FEP : conservation de l'enroulement pour K impair (D)

Anneau x_0,…,x_(n−1) dans Z/K, mise à jour synchrone x_i ← f_K(x_i, x_(i+1)) (règle droite) ou x_i ← f_K(x_i, x_(i−1)) (règle gauche), éventuellement alternées. Pour K=2μ+1, soit d_i∈[−μ,μ] la différence signée minimale de x_(i+1)−x_i et W=(Σd_i)/K∈Z l'enroulement.

**Théorème 3.** Pour K impair, chacune des deux règles conserve W.

*Preuve (règle droite).* u_K(x_(i+1)−x_i)=sgn(d_i). La nouvelle différence brute est d_i+sgn(d_(i+1))−sgn(d_i). Si d_i>0, elle est dans [d_i−2,d_i]⊂[−1,μ]. Si d_i<0, elle est dans [−μ,1]. Si d_i=0, elle est dans {−1,0,1}. Elle reste dans [−μ,μ] : c'est la nouvelle différence minimale. La somme télescope, Σ_i(sgn(d_(i+1))−sgn(d_i))=0. La règle gauche donne d_i−sgn(d_i)+sgn(d_(i−1)), même argument. □

**Corollaire.** Pour K impair, un anneau d'enroulement non nul ne se synchronise jamais : un état constant a W=0. Le défaut topologique est permanent.

K pair (V) : la différence antipodale d=μ a u_K=0 et un signe ambigu ; la conservation échoue (sur 200 anneaux aléatoires de 30 cellules et 100 pas alternés : 187 ruptures pour K=6, 168 pour K=8, 166 pour K=12).

V : exhaustif pour K=3, 5 (n≤6) et K=7 (n≤5), aléatoire pour K=9, 11, 13, 21 ; 160 428 pas sans rupture.

Fusion : modèle de Kuramoto discret à couplage par signe. Les neurones oscillants de type Kuramoto (AKOrN) utilisent ce type de défaut pour séparer des objets. La classification des attracteurs reste ouverte (O).

## 4. Échelle booléenne de complexité de circuits (DA)

Problème du mot de M_K : l'entrée est un mot en les générateurs T_b, la sortie est T_w. On fusionne avec la théorie algébrique des circuits.

**Théorème 4.**
1. K≤4 : M_K est apériodique, donc le problème du mot est dans AC⁰.
2. K≥5 : tous les groupes locaux sont cycliques (théorème 17.1), donc résolubles. Le problème du mot est donc dans ACC⁰ (Barrington–Thérien 1988).
3. Si M_K contient des groupes Z/p et Z/q pour deux premiers distincts p≠q, il calcule MOD_p et MOD_q : on code chaque bit par e ou g, avec e un idempotent et g un générateur d'un groupe local de neutre e. Par Smolensky (1987), le problème n'est alors dans AC⁰[r^k] pour aucune puissance de premier r^k. En particulier, il n'est pas dans AC⁰.
4. L'algèbre complète réalise T_n (PR #81). Son problème d'évaluation est donc NC¹-complet (Barrington).

Présence de deux premiers distincts :
- K impair ≥5 : groupes locaux de tous ordres 1..K−2 (chapitre 18, D), donc Z/2 et Z/3.
- K pair, 6≤K≤16 : Z/2 et Z/3 (V ; énumération complète pour K=6 et 8, témoins explicites pour K=10..16).
- K pair, 18≤K≤22 : un groupe d'ordre (K−4)/2 (rang K−4, DA, K≥16) et l'ordre maximal connu (14, 15, 17 pour K=18, 20, 22 ; V, chapitre 17) donnent {2,7}, {2,3,5}, {3,17}.
- K pair ≥24 : le groupe d'ordre (K−4)/2 suffit dès que (K−4)/2 n'est pas une puissance de premier ; sinon O.

V : K≤4 apériodique, périodes {1,2,3} pour K=5 et 6, {1,…,5} pour K=7 et 8.

Lecture : un même objet donne trois niveaux de suivi d'état. Pour K≤4, la loi de phase est dans AC⁰. Pour K≥5, elle est dans ACC⁰ mais hors de tout AC⁰[p^k]. L'algèbre complète est NC¹-complète. C'est un banc d'essai gradué pour les réseaux de suivi d'état (transformers, SSM).

## 5. Questions ouvertes

- Deux premiers distincts dans les ordres des groupes de M_K pour tout K pair (cas restant : (K−4)/2 puissance de premier).
- Temps de synchronisation d'un mot aléatoire, et décroissance du rang.
- Attracteurs et défauts de l'automate cellulaire, réseaux de Kauffman avec la loi f_K.
- Antériorité : automates circulaires et à orientation préservée (Eppstein 1990, Ananichev–Volkov), Kuramoto discret, automates cellulaires cycliques.
