# Journal des versions

## Niveau 1 — partie IV du manuel cumulatif (4 décembre 2026, Claude)

Aucune loi modifiée. FEP 6.0 release 1.0 inchangé.

- Manuel cumulatif niveau 1 : 44 pages (32 inchangées + partie IV, chapitres 19 à 21).
- Chapitre 19 : intégration des PR #51 à #59 (convergence à entrée fixe, période de l’écho, fibres des quatre transformations, horizon d’oubli, consolidation contre oubli, robustesse).
- Chapitre 20 : intégration de la PR #81 (plongement de $T_{2BK-1}$, non-résolubilité universelle, mot NC¹-complet).
- Chapitre 21 : intégration de la PR #82 ; piste calcul booléen close.
- Relecture indépendante : `verification/relecture_independante/` (noyau Python réécrit depuis le manuel, trois programmes, tous PASS).

## Niveau 1 — compléments du 30 novembre 2026 (Claude, après la PR #15)

Aucune loi modifiée.
- **Antiassociativité universelle** : théorème démontré dans la PR #16 (GPT 6.2). Contre-vérification indépendante ajoutée (même sous-algèbre ternaire, 101 415 paires d'arbres).
- **Conjecture P réfutée (V)** : échec aux rangs K−5 et K−6 dès K = 16. |M_K| exact pour K = 16, 18, 20, 22 par un programme dynamique noyau × image, recoupé par énumération directe. Les cardinaux prédits de la PR #12 sont corrigés. La conjecture révisée P′ est formulée. La PR #22 étend la réfutation à tout K pair ≥ 16.
- **Information historique (V, C)** : la dissociation Catalan / spectre borné est générique pour les lois antiassociatives finies. ν_n exact pour n ≤ 8 (f_4) , n ≤ 7 (L, implication), n ≤ 8 (NAND) ; la famille 2^(n−2)−1 de la PR #16 est optimale sur {0,1,2}^n pour n ≤ 7. Conjecture ν_n(4) = binom(n−1, 2), démontrée ensuite dans la PR #23.

## 1.0, niveau 1 (30 novembre 2026)

Aucune loi modifiée. Manuel cumulatif `docs/FEP_Release_1.0_Niveau_1_manuel.pdf` (32 pages) : les 22 pages du niveau 0 inchangées, puis deux chapitres de recherche établis indépendamment et recoupés.

### Chapitre 15 — spectre ponctuel exact (GPT 6.2, PR #4)
- Théorème 15.1 : pour n ≥ 6, σₙ(K) = 1 (K = 2, 3), 2 (K = 4), min(K, 2n−2) (K impair ≥ 5), min(K, 2n−3) (K pair ≥ 6). La conjecture 13.1 est démontrée.

### Chapitre 16 — voies 2 à 7 (Claude)
- Antiassociativité démontrée pour K > 8n (preuve esquissée, à relire) et vérifiée pour tout K ≥ 4 quand n ≤ 8. La conjecture 10.3 garde le statut C.
- Confirmation SMT indépendante du théorème 15.1 pour n ≤ 8 ; recalcul de ses témoins sur 531 cas sans écart.
- ν₄ = 1 / 2 et ν₅ = 2 / 3 (K impair / pair) ; encadrements pour n = 6, 7.
- Le noyau complet ⊕ distingue les 14 (n = 5) et 42 (n = 6) parenthésages sur une seule entrée.
- Six familles d'identités de f_K jusqu'à quatre feuilles (xx = x, (xy)x = x, x(xy) = xy, …).
- Entrée générique : |Sp| = n − 1 exactement ; information sur l'arbre ≈ 2 bits à n = 8.
- κ est un isomorphisme vers des lois miroirs explicites ⊕̃, ⊗̃.

## 1.0 — FEP 6.0 (29 novembre 2026)

Première version de publication.

### Loi modifiée
- **Conjugaison κ** : la polarité est désormais conservée (`σ ↦ σ`, au lieu de `σ ↦ −σ` en 5.0).
  κ devient un morphisme de l’écho ⊗ sur les motifs sans répétition (théorème 5.3).
  L’ancienne conjugaison reste nommée κ₅. Assemblage, écho, effacement et encodage sont inchangés.

### Nouveaux résultats
- Théorème de stabilisation : σₙ(K) et le spectre associatif sₙ(f_K) ne dépendent que de la parité de K dès que K > 2n(2n−1).
- La conjecture paire de 5.0 est démontrée (assistée par ordinateur) : σ₄(K) = 4 pour tout K pair ≥ 6.
- σ₅(K) exact pour tout K : 8 (K impair ≥ 11), 6 (K pair ≥ 6), 7 (K = 7, 9).
- σ₆(K) calculé pour K ≤ 48 (10 impair, 9 pair) ; conjecture pour tout K.
- Position dans la théorie des spectres associatifs (Csákány–Waldhauser) ; s₄(f_K) = 5 pour tout K ≥ 4.
- Conjecture (statut C) : s_n(f_K) = C_{n−1} pour tout K ≥ 4 et tout n ≥ 2 (antiassociativité), vérifiée pour n ≤ 5 et petits K seulement.

### Rédaction
- Noyau réécrit : constantes nommées (τ, ϱ, φ₀, ω), arrondis explicites, fonction de pas unique u_K.
- Notations désambiguïsées (annexe C) ; statut explicite de chaque énoncé (D, DA, V, C).
- Chapitre « Dépendance aux paramètres » ; extensions (factoriel, tours d’exposants, réseaux) en annexe.

## FEP 5.0
Version de référence précédente (scripts `verification/FEP_5.0_*`).
