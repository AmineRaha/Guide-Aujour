# Interpréter un mouvement entre deux entités

Dans cet exemple fictif, un poste passe de A à B le 1er avril. Aucun autre mouvement n’intervient pendant la période.

| Entité | Avant | Mouvement | Après |
| --- | ---: | ---: | ---: |
| A | 12 | −1 | 11 |
| B | 8 | +1 | 9 |

Le total reste de **20 postes**. A perd un poste et B en reçoit un. Une vérification limitée au total masquerait le changement de répartition.

!!! note "Périmètre du calcul"
    Ce résultat suppose que le tableau couvre les deux entités. Si vous filtrez sur A seule, vous verrez une diminution de 1.

[Contrôler les deux états](procedures.md)
