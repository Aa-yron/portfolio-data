# portfolio-data

Portfolio d'Ayron Ridel, étudiant en Bachelor Data/IA à Ynov Rouen, réalisé en HTML, CSS et JavaScript, sans framework.
Il présente mon parcours, de la maintenance industrielle à l'informatique, et un projet d'analyse de données ouvertes.

## Jeu de données : accidents corporels de la route, 2024-2025

Source : ONISR, sur data.gouv.fr, sous Licence Ouverte. Détails, colonnes et valeurs de contrôle dans [DONNEES.md](DONNEES.md).

Questions :
1. Comment les accidents se répartissent-ils selon la **météo**, et cette répartition varie-t-elle avec la saison ?
2. Comment se répartissent-ils selon le **jour de la semaine**, et à quelle heure se forment les écarts ?
3. Comment se répartissent-ils entre le **jour et la nuit**, et cette part varie-t-elle selon le mois ?

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page principale : accueil, compétences, parcours, projets, contact |
| `accidents.html` | Page du projet data : les trois facteurs, graphiques et limites |
| `css/style.css` | Styles des deux pages (couleurs en variables, responsive) |
| `script.js` | Menu mobile, animations, frise chronologique, graphiques |
| `exploration.ipynb` | Exploration du jeu de données avec pandas |
| `DONNEES.md` | Description du jeu de données et choix final |
| `PROMPTS.md` | Journal des prompts utilisés avec l'IA |

## Relancer l'exploration

1. Télécharger les fichiers « caractéristiques » 2024 et 2025 depuis data.gouv.fr (liens dans `DONNEES.md`)
   et les placer dans `data/brut/` sous les noms `caract-2024.csv` et `caract-2025.csv`.
   Ce dossier n'est pas versionné.
2. Créer l'environnement et installer les librairies :

   ```bash
   python -m venv .venv
   source .venv/bin/activate        # Windows : .venv\Scripts\activate
   pip install pandas matplotlib jupyter ipykernel
   ```

3. Ouvrir `exploration.ipynb`, choisir le noyau `.venv` et exécuter toutes les cellules.
