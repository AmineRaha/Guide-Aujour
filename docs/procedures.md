# Rapprocher deux états d’effectifs

Pour reproduire [le cas fictif du poste P-042](guide.md), utilisez un état au 31 mars et un autre au 1er avril 2026.

## Contrôle

1. Vérifiez que les deux états couvrent A et B et utilisent la même unité de comptage.
2. Relevez les effectifs avant et après le changement pour chaque entité.
3. Soustrayez l’ancien effectif du nouveau. Vous devez obtenir −1 pour A et +1 pour B dans cet exercice.
4. Comparez les totaux. Ils doivent tous deux être égaux à 20.

## En cas d’écart

```mermaid
flowchart TD
    A{Même périmètre ?} -->|Non| B[Aligner les filtres]
    A -->|Oui| C{Écarts attendus par entité ?}
    C -->|Oui| D[Vérifier le total]
    C -->|Non| E[Revoir les dates et les mouvements]
```

[Examiner les anomalies possibles](anomalies.md)
