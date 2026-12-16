# Matrice de vérification

Les états ci-dessous sont à remplir après une exécution réelle. La présence d'un comportement dans le code ne prouve pas à elle seule son résultat dans un navigateur ou sur une VM.

| Vérification                          | État initial                       | Preuve | Résultat après correction |
| ------------------------------------- | ---------------------------------- | ------ | ------------------------- |
| Inscription et connexion              | À vérifier sur MySQL               |        |                           |
| Création de projet et ajout de membre | À vérifier sur MySQL               |        |                           |
| Tâches et commentaires                | À vérifier sur MySQL               |        |                           |
| Conversations et messages             | À vérifier sur MySQL               |        |                           |
| Téléversement et ouverture            | À vérifier sur MySQL et navigateur |        |                           |
| SQLi recherche                        | À vérifier sur MySQL               |        |                           |
| IDOR projet et conversation           | À vérifier sur MySQL               |        |                           |
| Usurpation d'expéditeur               | À vérifier sur MySQL               |        |                           |
| Élévation de rôle et accès admin      | À vérifier sur MySQL               |        |                           |
| Tentatives répétées de connexion      | À vérifier sur MySQL               |        |                           |
| CSRF depuis une autre origine         | À vérifier dans le navigateur      |        |                           |
| XSS stockée                           | À vérifier dans le navigateur      |        |                           |
| Capture du trafic privé               | À vérifier dans les VM             |        |                           |

## Environnement de réalisation

La création du projet a rencontré un refus d'écriture dans le dossier du Bureau. Les sources ont été préparées dans le dossier de travail autorisé. Le registre npm était inaccessible depuis la session. Les deux binaires MySQL disponibles localement ont échoué à l'initialisation par un signal SIGSEGV, avant la création des tables. Les vérifications nécessitant MySQL doivent donc être exécutées dans un environnement où le serveur démarre.

## Vérifications réalisées sur les sources livrées

- Compilation React réussie avec Vite 8.3.8 et les dépendances disponibles en cache.
- Vérification de syntaxe réussie pour les 51 fichiers JavaScript du backend, de la base et des tests.
- Vérification des imports locaux réussie, aucun fichier référencé manquant.
- Tests HTTP non exécutés. `npm test` s'arrête au chargement de `express-session`, indisponible localement après l'échec de l'installation npm. Le serveur MySQL et l'écoute réseau rencontrent également les obstacles décrits ci-dessous.
- Interface non contrôlée dans un navigateur, l'ouverture d'un serveur local étant refusée avec `EPERM` par cette session.

Les vérifications fonctionnelles et la reproductibilité des scénarios restent à consigner après lancement dans l'environnement de laboratoire.
