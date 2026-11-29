# Journal des versions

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
