# FEP × ITD–TDI — banc de développement

Comparer les deux politiques sur tous les arbres de 4 à 7 feuilles et tous les mots ternaires finissant par 2. Les deux minimisent le déséquilibre. Le bras 0 départage par code croissant. Le bras 1 maximise d'abord le nombre d'arêtes survivantes coupées. Les actions sont fixées avant l'étiquetage. Pour chaque question ex æquo, future_cost est la somme minimale des profondeurs restantes sur les deux enfants (prior uniforme), en autorisant ensuite toute question. La récurrence de Bellman ajoute la taille de l'ensemble au coût de ses enfants. L'élagage utilise la longueur externe minimale d'un arbre binaire plein. Les mots terminant par 0 s'obtiennent par réflexion et ceux terminant par 1 sont constants.

Chaque ligne CSV représente un choix sur un état effectivement visité. Le regret compare le choix au meilleur ex æquo sur cet état. La somme des regrets se lit comme diagnostic local, distinct du nombre total d'interrogations. extra_edge_checks compte les comparaisons d'arêtes du départage, hors calcul des étiquettes. Aucune parité de temps CPU n'est revendiquée.

Depuis la racine FEP, avec Rust 1.89 et Python 3.11+ :

    d=research/reconstruction/symbiose
    rustc --edition=2021 -O "$d/bench.rs" -o /tmp/fep-symbiose
    /tmp/fep-symbiose >/tmp/choices.csv 2>/tmp/summary.txt
    diff "$d/results.txt" /tmp/summary.txt
    sha256sum /tmp/choices.csv

Empreinte attendue du CSV (16 397 choix) : c8b9d106eaac912fc8640e967c5e4c6d83c4709c7f75f079ed5c66780d049ecb.

Pour le pont ITD, utiliser un checkout de Memorithm/itd-simulator au commit 384c18e085f682ff90674461693cf8b3ea338978 :

    PYTHONPATH=/chemin/vers/itd-simulator python3 "$d/adapter.py" /tmp/choices.csv >/tmp/steps.jsonl
    wc -l /tmp/steps.jsonl

Le pont construit les objets ITD-33.1 et leurs paires ordonnées. Les 2 460 étapes portent une origine FEP synthétique et le rôle Development. Le bras C2 décrit le type de contrôle simulé. Le rang caché sert au rejeu hors ligne. Les coûts futurs restent dans le CSV d'évaluation. Aucun snapshot d'exécution natif TDI, entraînement ni évaluation finale dans cette expérience.
