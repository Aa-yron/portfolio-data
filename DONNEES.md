# Mon jeu de données

## Accidents corporels de la circulation routière, 2024-2025

- **Source** : Observatoire national interministériel de la sécurité routière (ONISR), sur data.gouv.fr :
  [Bases de données annuelles des accidents corporels de la circulation routière](https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025).
  Fichiers « caractéristiques » :
  [2024](https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025?resource_id=83f0fb0e-e0ef-47fe-93dd-9aaee851674a&tab=data)
  et [2025](https://www.data.gouv.fr/datasets/bases-de-donnees-annuelles-des-accidents-corporels-de-la-circulation-routiere-annees-de-2005-a-2025?resource_id=e5a1c21d-17cb-4ee0-b85f-8e34aba4d309&tab=data).
- **Licence** : Licence Ouverte (Etalab).
- **Taille** : 109 495 lignes, une ligne par accident (54 402 en 2024, 55 093 en 2025), 15 colonnes.
  Deux fichiers CSV de 6,2 Mo et 6,3 Mo, séparateur `;`.
- **Colonnes utiles** :
  - date : `jour`, `mois`, `an`, et l'heure `hrmn` ;
  - catégorie : `lum` (luminosité : plein jour, aube ou crépuscule, nuit avec ou sans éclairage) et `atm` (météo : normale, pluie légère, pluie forte, brouillard…) ;
  - valeur : le **nombre d'accidents**, obtenu en comptant les lignes par groupe (le fichier ne contient pas de mesure chiffrée).
- **Qualité** : aucun doublon, aucune valeur manquante dans les colonnes utiles. Seule l'adresse (`adr`, non utilisée) a 4 % de trous.
  Les codes sont traduits avec la notice officielle du jeu de données.
- **Questions** :
  1. Comment les accidents se répartissent-ils selon la **météo**, et cette répartition varie-t-elle avec la saison ?
  2. Comment se répartissent-ils selon le **jour de la semaine**, et à quelle heure se forment les écarts ?
  3. Comment se répartissent-ils entre le **jour et la nuit**, et cette part varie-t-elle selon le mois ?

  Le fichier recense des accidents, pas la circulation : il dit quand les accidents surviennent, pas combien
  de véhicules roulaient. Les questions portent donc sur la répartition des accidents, pas sur un risque par conducteur.

- **Valeurs de contrôle** (calculées dans `exploration.ipynb`, pour vérifier les graphiques) :

  | Question | Valeur de contrôle |
  |---|---|
  | 1. Météo | 13,6 % des accidents sous la pluie ; 6,5 % en août, 21,3 % en décembre |
  | 2. Jour de la semaine | 172,9 accidents par jour le vendredi, 128,0 le dimanche |
  | 3. Jour et nuit | 27,9 % des accidents de nuit ; 15,1 % en juin, 48,7 % en décembre |

## Choix final (validé le 12/11/2026)

- **Jeu retenu** : accidents corporels de la circulation routière, fichiers « caractéristiques » 2024 et 2025.
- **Pourquoi** :
  - source officielle sous licence ouverte, mise à jour chaque année ;
  - données propres : aucune ligne à retirer pour les colonnes utiles ;
  - assez de lignes pour que les répartitions soient stables d'une année à l'autre ;
  - les trois questions se calculent directement avec les colonnes date, luminosité et météo.
