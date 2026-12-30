# Guide Aujour

Portail MkDocs en français. Les cas sont fictifs. Le dépôt et les fichiers publiés sont publics.

## Travailler sous Windows

Avec Python 3.12, lancez dans PowerShell à la racine du dépôt :

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m mkdocs serve
```

Ouvrez http://127.0.0.1:8000/ puis modifiez les fichiers de docs/. Pour ajouter une fiche, copiez modeles/fiche.md dans docs/, donnez-lui un nom court et ajoutez son chemin sous nav dans mkdocs.yml. Vérifiez les libellés et utilisez uniquement des données fictives et des captures autorisées et anonymisées avant tout commit.

## Publication

Dans Settings > Pages > Build and deployment, choisissez GitHub Actions. Chaque envoi sur main reconstruit le site. Pour relancer manuellement, ouvrez Actions > Publier le guide > Run workflow. Les dates de révision proviennent de Git lors de la publication.
