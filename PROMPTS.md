### 2026-11-11 - <Page du cv>
- Outil : GitHub Copilot Chat
- Objectif : créer un portfolio sur un site
- Prompt : "génère un fichier index.html pour faire un portfolio à partir de mon texte"
- Résultat : accepté


### 2026-11-28 Jeu de donnée
Objectif : recevoir une base de donnée et poser des questions
Prompt : "Trouve une tendance dans les données et résume moi les plus parlantes sous
forme de 3 questions en comparant les données avec leur opposé"
Résultat : accepté

### 2026-12-09 - Refonte du portfolio
- Outil : Claude (Claude Code)
- Objectif : refaire la page du portfolio à partir de mon CV
- Prompt : "Tu es développeur front-end. Je suis étudiant en Bachelor Data/IA et je construis mon portfolio en HTML, CSS et JavaScript, sans framework. Génère un fichier index.html avec 5 sections : Accueil, Compétences, Parcours, Projets, Contact. Utilise des balises sémantiques (header, main, section, footer). Ne mets pas de CSS dans le HTML." (avec mon CV en PDF joint)
- Résultat : accepté, puis corrigé. Le premier rendu n'avait pas de style adapté ("l'affichage est moche") : j'ai demandé un vrai design.
- Ce que j'ai corrigé : le titre ("De la maintenance industrielle à l'informatique"), "en tant que technicien de maintenance", la séparation des projets (formation, entreprise, personnel), l'ajout de deux projets industriels que l'IA ne pouvait pas connaître (machine de découpe de profilés en BTS, automate de bassine de cuisson chez BioViver).

### 2026-12-09 - Frise du parcours
- Outil : Claude (Claude Code)
- Objectif : présenter formations et expériences sur une frise
- Prompt : "Dans parcours : mets une ligne chronologique de bas en haut, avec des périodes qui se séparent sur le côté : à gauche la formation, à droite l'expérience. L'effet de couleur qui avance depuis le bas, et s'arrête en brillant au moment actuel."
- Résultat : accepté après deux corrections.
- Ce que j'ai corrigé : les dates étaient dans les bulles, je les ai fait mettre sur la ligne principale. L'IA avait écrit "à lire de bas en haut" : il faut montrer, pas le dire, c'est le rôle de la lumière. J'ai aussi demandé de réduire la place prise par chaque information, la page était trop longue.

### 2026-12-09 - Reformulation des questions sur les accidents
- Outil : Claude (Claude Code)
- Objectif : rendre les questions du jeu de données honnêtes
- Prompt : "Pour le jeu de données, on va plutôt prendre une approche plus neutre. Demander ce qui est le plus dangereux est trompeur, comme on nuance bien l'absence de nombre de conducteurs. Il vaut mieux se poser la question des risques liés au temps, au jour, à l'écart jour/nuit."
- Résultat : accepté. Chaque facteur est présenté avec un constat, ce qui fait varier la part, et une limite.
- Ce que j'ai corrigé : c'est moi qui ai repéré que les questions "est-il plus dangereux..." n'étaient pas calculables sans données de trafic.

### 2026-12-09 - Notebook d'exploration sur le modèle DVF
- Outil : Claude (Claude Code)
- Objectif : remettre au propre exploration.ipynb
- Prompt : "Je veux que tu t'inspires de la narration et de la présentation de ce fichier [notebook DVF] pour remettre au propre le fichier exploration.ipynb, pour un rendu de projet. Et après cela, vois si tu peux remettre à jour le portfolio en conséquence."
- Résultat : accepté. Notebook en 9 parties (taille, valeurs manquantes, catégories, ordres de grandeur, préparation, trois facteurs, synthèse et limites), exécuté.
- Ce que j'ai corrigé : l'IA avait d'abord commencé à réécrire DONNEES.md, je lui ai précisé que le format s'appliquait au notebook.
- Vérification : chaque chiffre du texte a été comparé aux sorties du notebook (correction : samedi = 151 accidents par jour, et non 152).

<!-- À faire dans Copilot (exercices de la séance 2), à remplir avec mes propres résultats :

### AAAA-MM-JJ - Cartes projets avec exemples (few-shot)
- Outil : GitHub Copilot Chat
- Prompt : "Voici 2 exemples de cartes projet au format que je veux : ... Sur ce modèle exact, génère les cartes pour ces projets : ..."
- Résultat :
- Différences avec le même prompt sans exemples (balises, classes, longueur des descriptions) :

### AAAA-MM-JJ - Plan avant le code
- Outil : GitHub Copilot Chat
- Prompt : "#file:index.html Avant d'écrire du code, explique-moi en 5 points comment tu organiserais la mise en page..."
- Résultat :
- Ce que j'ai corrigé dans le plan :

### AAAA-MM-JJ - CSS du CV
- Outil : GitHub Copilot Chat
- Prompt : "#file:index.html Tu es développeur front-end. Génère le fichier css/style.css de mon portfolio..."
- Résultat :
- Ce que j'ai corrigé :
-->
