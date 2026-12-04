# Piste « calcul booléen » — close

Décision de l'auteur, 04/12/2026, après la PR #82.

La question posée le 30/11 (« le noyau FEP calcule-t-il nativement ? ») a reçu sa réponse dans `RECHERCHE.md` :

- **Complétude fonctionnelle (preuve analytique).** Sur l'encodage fixe C_b, l'écho réalise XOR en une opération, et les huit fonctions binaires non affines s'obtiennent par un même gabarit à quatre opérations (effacement, écho, assemblage, écho). Le noyau ⊕, ⊗, ⊖ est donc fonctionnellement complet pour tous les profils entiers admissibles.
- **Minima exacts (vérification finie).** Sur le profil minimal B=2, L=1, K=2, S=1, les coûts minimaux des 16 fonctions binaires sont [0,4,4,1,4,1,1,4,4,2,0,4,0,4,4,0], confirmés par un second oracle Python indépendant.
- **Hérité.** La forme normale algébrique et la transformée de Möbius sont classiques ; la parité et la majorité sont des formules connues.

Ce qui reste ouvert (minima sur d'autres profils ou encodages, circuits avec partage) n'est pas poursuivi. Les constructions de type circuit qui ont suivi (#83, #84) sont rangées dans `research/annexe_circuits/`, hors manuel et gelées.

Le résultat de #82 est intégré au manuel cumulatif niveau 1.
