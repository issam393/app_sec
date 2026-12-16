# Scénarios du laboratoire

Chaque résultat doit être vérifié depuis l'application et enregistré avec le compte, l'état initial, l'effet et la preuve. Les endpoints ci-dessous appartiennent exclusivement à ce laboratoire.

| Scénario                       | Point d'entrée                                 | Emplacement du comportement volontaire         | Résultat à vérifier                                                                                               |
| ------------------------------ | ---------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Observation HTTP               | Navigation normale                             | Routes `/api`                                  | Méthodes, paramètres, cookies et identifiants observables                                                         |
| Injection SQL                  | `GET /api/projects?q=...`                      | `projects.repository.js`, fonction `list`      | La recherche est concaténée dans SQL et permet d'altérer la sélection des données fictives selon les droits MySQL |
| Erreurs SQL détaillées         | Recherche de projets                           | `errorHandler.js`                              | Détails de l'erreur SQL retournés au client                                                                       |
| IDOR projet                    | `GET /api/projects/5` avec Alice               | `projects.service.js`, fonction `details`      | Le projet privé de Bob est accessible                                                                             |
| IDOR modification              | `PATCH /api/projects/:id`                      | `projects.service.js`, fonction `update`       | Une ressource étrangère peut être modifiée                                                                        |
| IDOR messagerie                | `GET /api/conversations/2/messages` avec Alice | `messages.service.js`, fonction `list`         | La conversation privée est accessible                                                                             |
| Usurpation d'expéditeur        | `POST /api/conversations/:id/messages`         | `messages.service.js`, champ `sender_id`       | L'identité fournie par le client est acceptée                                                                     |
| Élévation verticale            | `PATCH /api/users/me`                          | `users.repository.js`, champ `role`            | Un rôle fourni par le client est enregistré                                                                       |
| Autorisation admin absente     | `GET /api/admin/users` avec un utilisateur     | `admin.routes.js`                              | La session est exigée et le rôle n'est pas contrôlé                                                               |
| Authentification faible        | `POST /api/auth/login`                         | `auth.service.js` et comptes fictifs           | Erreurs distinguables et tentatives successives possibles                                                         |
| CSRF                           | `GET /api/users/me/legacy-update?name=...`     | `users.controller.js`, fonction `legacyUpdate` | Une navigation de premier niveau depuis une autre origine modifie le nom de la victime connectée                  |
| XSS stockée                    | Commentaire de projet                          | `CommentList.jsx`, `dangerouslySetInnerHTML`   | Le HTML enregistré est interprété lors de l'affichage                                                             |
| Téléversement de contenu actif | `POST /api/files` puis `/uploads/<nom>`        | `uploadFile.js` et `app.js`                    | Du HTML téléversé est servi sur l'origine de l'application                                                        |
| Fichier public                 | `/uploads/<nom>`                               | `app.js`                                       | Un fichier connu est accessible sans session                                                                      |
| Observation HTTP en clair      | Échanges entre les deux VM                     | Serveur HTTP du laboratoire                    | Le point de capture voit les données des échanges qu'il observe                                                   |

## Précisions de validation

Pour le CSRF, utiliser une autre origine et le même nom d'hôte cible que celui employé lors de la connexion. Le scénario utilise une navigation de premier niveau vers un GET qui modifie l'état. Le cookie `SameSite=Lax` accompagne normalement cette navigation. Un `fetch` cross-origin ou un POST produit des conditions différentes. CORS et SameSite sont des mécanismes distincts.

Pour la XSS, vérifier une démonstration qui modifie uniquement un marqueur visible dans la page du laboratoire. L'insertion d'une balise `script` via `innerHTML` ne suffit généralement pas à provoquer son exécution. Le test devra porter sur l'interprétation réelle du contenu par le navigateur. Les messages de la messagerie sont rendus comme du texte, les commentaires constituent l'emplacement prévu pour ce scénario.

La recherche SQL est le point SQLi dédié. Les autres repositories emploient généralement des paramètres, ce qui permet de relier la faille à une fonctionnalité précise. Les mots de passe des comptes fictifs sont hachés avec bcrypt. Les tentatives en ligne et le cassage hors ligne sont deux démonstrations distinctes.

La limite de taille des fichiers est de 10 Mo. Le stockage utilise un nom généré et conserve l'extension. La faiblesse prévue concerne les types acceptés, l'accès public et la restitution sur la même origine. Un fichier HTML agit dans le navigateur. Une prise de contrôle de l'ordinateur nécessiterait un mécanisme supplémentaire.

## Cyberdéfense

| Faiblesse              | Correction à comparer lors de la seconde phase                                    |
| ---------------------- | --------------------------------------------------------------------------------- |
| SQLi                   | Paramétrer également la recherche                                                 |
| IDOR                   | Vérifier l'appartenance et les permissions pour chaque ressource                  |
| Expéditeur contrôlable | Déduire l'expéditeur de la session                                                |
| Rôle contrôlable       | Réserver la gestion des rôles à une action admin autorisée                        |
| Endpoint admin ouvert  | Vérifier le rôle côté serveur                                                     |
| CSRF                   | Retirer la mutation GET et ajouter une protection sur les mutations authentifiées |
| XSS                    | Afficher du texte échappé ou assainir le HTML selon le besoin                     |
| Connexions répétées    | Limiter les tentatives et uniformiser les erreurs                                 |
| Pièces jointes         | Contrôler les types, les accès et les conditions de restitution                   |
| Erreurs détaillées     | Renvoyer un message public et conserver les détails côté serveur                  |

Rejouer les mêmes scénarios et conserver leurs preuves pour la comparaison.
