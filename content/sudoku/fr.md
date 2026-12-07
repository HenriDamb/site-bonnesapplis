---
title: Règles du sudoku et techniques de résolution | Bonnes Applis
description: Les règles du sudoku : remplir la grille 9×9 de 1 à 9, une fois par ligne, colonne et bloc. Niveaux, techniques (singleton, paire, X-Wing) et appli gratuite.
h1: Règles du sudoku
appDescription: Le Sudoku, appli gratuite pour iPhone et Android : cinq niveaux de Facile à Diabolique, des indices qui expliquent, aucune limite d'erreurs, sans compte.
---
Le **sudoku** est un casse-tête de logique qui se joue seul, sur une grille de **9 × 9 cases** découpée en neuf **blocs** de 3 × 3. Quelques chiffres sont donnés au départ ; il faut remplir toutes les autres cases avec les chiffres de **1 à 9**, de sorte que chaque **ligne**, chaque **colonne** et chaque **bloc** contienne chaque chiffre **une seule fois**.

Il n'y a aucun calcul à faire : les chiffres ne sont que des symboles, et tout se joue par déduction. Une bonne grille a **une seule solution** et se résout sans jamais deviner. Les grilles faciles demandent de repérer les cases où un seul chiffre est possible ; les plus difficiles demandent des techniques plus fines, décrites plus bas sur cette page.

## Astuces

- **Commencez par les chiffres les plus présents.** Un chiffre déjà placé six ou sept fois ne laisse souvent qu'une place possible dans les blocs qui lui manquent.
- **Balayez bloc par bloc.** Pour chaque bloc, demandez-vous où peut aller chaque chiffre manquant : c'est le singleton caché, la technique la plus utile.
- **Prenez des notes.** Écrivez au crayon les chiffres encore possibles dans les cases difficiles : les paires et les interactions se voient alors d'un coup d'œil.
- **Ne devinez pas.** Sur une grille à solution unique, il y a toujours un raisonnement qui fait avancer ; un chiffre deviné peut fausser toute la suite.

## Questions fréquentes

### Quelle est la règle du sudoku ?

Remplir la grille de **9 × 9** avec les chiffres de **1 à 9**, de façon que chaque ligne, chaque colonne et chaque bloc de 3 × 3 contienne chaque chiffre **une seule fois**. Les chiffres donnés au départ ne bougent pas.

### Un sudoku a-t-il une seule solution ?

Une grille bien faite n'a **qu'une solution**. Dans l'appli Le Sudoku, chaque grille a une seule solution et se résout par la logique, **sans deviner**.

### Comment commencer un sudoku ?

Cherchez les **singletons** : une case où un seul chiffre est encore possible, ou un chiffre qui n'a plus qu'une place dans un bloc, une ligne ou une colonne. Sur une grille facile, cela suffit jusqu'au bout.

### Comment sont classés les niveaux de sudoku ?

Dans l'appli, par les **techniques que la grille demande**, jamais par le nombre de chiffres donnés : **Facile** et **Moyen** avec les singletons, **Difficile** avec les paires et les interactions bloc-ligne, **Expert** avec les triplets, le X-Wing et le Swordfish, **Diabolique** avec des chaînes courtes comme le XY-Wing.

### Qu'est-ce qu'un X-Wing au sudoku ?

Une technique de niveau Expert : un chiffre n'a que deux places possibles dans deux lignes, et ces places tombent dans les deux mêmes colonnes. Le chiffre occupe forcément deux coins opposés de ce rectangle, et quitte donc le reste de ces deux colonnes. Les autres techniques sont détaillées dans « Les techniques », plus bas.

### Peut-on perdre une grille de sudoku ?

Dans l'appli, non : il n'y a **pas de limite d'erreurs**, sauf si vous activez la « Limite de 3 erreurs » dans les Réglages. Les indices sont sans limite.
