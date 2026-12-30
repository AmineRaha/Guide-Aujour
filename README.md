# Guide Aujour

Portail MkDocs en français. Le dépôt et les fichiers publiés sont publics.

## Travailler sous Windows

Avec Python 3.12, lancez dans PowerShell à la racine du dépôt :

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m mkdocs serve
```

Ouvrez http://127.0.0.1:8000/ et modifiez [docs/glossaire/index.md](docs/index.md). Utilisez un titre de niveau 2 (`## Terme`) pour chaque définition. Le menu latéral reprend automatiquement les titres dans leur ordre d’apparition.

Les pages courantes masquent la barre latérale avec `hide` dans leur en-tête. Pour un guide pas à pas, omettez ce bloc et utilisez des titres de niveau 2 pour les étapes.

## Publication

Dans Settings > Pages > Build and deployment, choisissez GitHub Actions. Chaque envoi sur main reconstruit le site. Pour relancer manuellement, ouvrez Actions > Publier le guide > Run workflow. Les dates de révision proviennent de Git lors de la publication.
