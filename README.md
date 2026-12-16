# ProjectHub

Application pédagogique volontairement vulnérable pour un laboratoire privé. React, Express.js et MySQL, avec projets, tâches, commentaires, messagerie, profils, administration et pièces jointes. Toutes les données initiales sont fictives.

## Installation

Prérequis Node.js 22.12+ ou 24+, npm et un serveur MySQL 8.0+ actif. Aucun Docker requis.

Depuis la racine du projet, installer les dépendances et créer la configuration du backend.

```sh
npm install
cp backend/.env.example backend/.env
```

Renseigner les accès MySQL dans `backend/.env`. Le port par défaut est 3306, la base dédiée est `projecthub_lab`. Le compte utilisé pour l'initialisation doit pouvoir créer cette base et ses tables. Les identifiants restent dans la configuration du backend.

```sh
npm run db:setup
npm run dev
```

Ouvrir http://127.0.0.1:5173. L'API écoute sur http://127.0.0.1:3000. Vite transmet les requêtes `/api` et `/uploads` au backend. En développement, conserver le port API 3000 ou adapter les deux cibles du proxy dans `frontend/vite.config.js`.

Pour servir le frontend compilé et l'API depuis Express sur un seul port, lancer les commandes suivantes.

```sh
npm run build
npm start
```

Ouvrir http://127.0.0.1:3000.

## Comptes fictifs

| Compte         | Courriel              | Mot de passe | Rôle           |
| -------------- | --------------------- | ------------ | -------------- |
| Alice          | alice@projecthub.test | alice123     | Utilisateur    |
| Bob            | bob@projecthub.test   | bob123       | Utilisateur    |
| Sarah          | sarah@projecthub.test | sarah123     | Utilisateur    |
| Administration | admin@projecthub.test | admin123     | Administrateur |

L'inscription permet aussi de créer un compte. Un nouveau compte démarre avec un espace vide. Alice possède quatre projets et participe à une conversation d'équipe. Le projet 5 et la conversation 2 contiennent des informations fictives privées de Bob.

## Structure

Le frontend est organisé par fonctionnalités dans `frontend/src/features`. Les composants communs sont dans `frontend/src/components`. Le backend regroupe neuf modules dans `backend/src/modules`. Dans chaque module, les routes définissent les endpoints, le contrôleur gère HTTP, le service gère les opérations et le repository contient les requêtes SQL. Le schéma et les données initiales sont dans `backend/database`.

Les sessions sont gardées en mémoire par Express. Redémarrer le backend déconnecte les utilisateurs. Les comptes et les données métier sont persistés dans MySQL.

## Scénarios

Consulter `lab/scenarios.md` pour les emplacements vulnérables et les résultats attendus. `lab/network-plan.md` décrit le transfert vers Kali et la liaison depuis Ubuntu. `lab/verification-matrix.md` permet de consigner les résultats avant et après cyberdéfense. Les commentaires `LAB` dans le code désignent les comportements intentionnels.

## Vérification

Après initialisation de la base, lancer les vérifications d'intégration. Elles utilisent une base existante et ajoutent des données de test temporaires, puis les retirent. Utiliser de préférence une base dédiée `projecthub_lab_test` en passant `DB_NAME=projecthub_lab_test` aux deux commandes.

```sh
DB_NAME=projecthub_lab_test npm run db:setup
DB_NAME=projecthub_lab_test npm test
```

Les tests vérifient les parcours HTTP, les sessions, les projets, la messagerie et plusieurs failles intentionnelles. La validation XSS dans un navigateur et le CSRF avec deux origines sont à consigner séparément dans la matrice. `npm run build` vérifie la compilation React.

## Réinitialisation

La commande suivante supprime la base désignée par `DB_NAME`, la recrée et réinstalle les comptes fictifs. Elle retire également les fichiers téléversés du stockage local. Les noms acceptés sont `projecthub_lab` et `projecthub_lab_<suffixe>`.

```sh
npm run db:reset -- --confirm-reset
```

Arrêter puis relancer le backend après cette commande pour effacer les anciennes sessions.

Le laboratoire contient des injections, des contrôles d'accès défaillants, une interprétation de HTML utilisateur et un endpoint GET qui modifie le profil. L'exécuter sur votre réseau de laboratoire avec des comptes fictifs. Les pièces jointes illustrent la restitution de contenu actif dans le navigateur. L'ouverture d'un fichier ne fournit pas un contrôle du système d'exploitation.

## Arborescence des sources

```text
app_security/
├── backend/
│   ├── database/
│   │   ├── schema.sql
│   │   ├── seed.js
│   │   └── setup.js
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js
│   │   │   ├── environment.js
│   │   │   ├── paths.js
│   │   │   └── session.js
│   │   ├── middlewares/
│   │   │   ├── errorHandler.js
│   │   │   ├── requireLogin.js
│   │   │   └── uploadFile.js
│   │   ├── modules/
│   │   │   ├── admin/
│   │   │   │   ├── admin.controller.js
│   │   │   │   ├── admin.repository.js
│   │   │   │   ├── admin.routes.js
│   │   │   │   └── admin.service.js
│   │   │   ├── auth/
│   │   │   │   ├── auth.controller.js
│   │   │   │   ├── auth.repository.js
│   │   │   │   ├── auth.routes.js
│   │   │   │   └── auth.service.js
│   │   │   ├── comments/
│   │   │   │   ├── comments.controller.js
│   │   │   │   ├── comments.repository.js
│   │   │   │   ├── comments.routes.js
│   │   │   │   └── comments.service.js
│   │   │   ├── conversations/
│   │   │   │   ├── conversations.controller.js
│   │   │   │   ├── conversations.repository.js
│   │   │   │   ├── conversations.routes.js
│   │   │   │   └── conversations.service.js
│   │   │   ├── files/
│   │   │   │   ├── files.controller.js
│   │   │   │   ├── files.repository.js
│   │   │   │   ├── files.routes.js
│   │   │   │   └── files.service.js
│   │   │   ├── messages/
│   │   │   │   ├── messages.controller.js
│   │   │   │   ├── messages.repository.js
│   │   │   │   ├── messages.routes.js
│   │   │   │   └── messages.service.js
│   │   │   ├── projects/
│   │   │   │   ├── projects.controller.js
│   │   │   │   ├── projects.repository.js
│   │   │   │   ├── projects.routes.js
│   │   │   │   └── projects.service.js
│   │   │   ├── tasks/
│   │   │   │   ├── tasks.controller.js
│   │   │   │   ├── tasks.repository.js
│   │   │   │   ├── tasks.routes.js
│   │   │   │   └── tasks.service.js
│   │   │   └── users/
│   │   │       ├── users.controller.js
│   │   │       ├── users.repository.js
│   │   │       ├── users.routes.js
│   │   │       └── users.service.js
│   │   ├── routes/
│   │   │   └── index.js
│   │   ├── utils/
│   │   │   ├── httpError.js
│   │   │   └── password.js
│   │   ├── app.js
│   │   └── server.js
│   ├── storage/
│   │   └── uploads/
│   │       └── .gitkeep
│   ├── tests/
│   │   └── integration.test.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── httpClient.js
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── Avatar.jsx
│   │   │       ├── Modal.jsx
│   │   │       ├── State.jsx
│   │   │       └── StatusBadge.jsx
│   │   ├── features/
│   │   │   ├── admin/
│   │   │   │   └── AdminPage.jsx
│   │   │   ├── auth/
│   │   │   │   ├── AuthContext.jsx
│   │   │   │   └── AuthPage.jsx
│   │   │   ├── comments/
│   │   │   │   └── CommentList.jsx
│   │   │   ├── dashboard/
│   │   │   │   └── DashboardPage.jsx
│   │   │   ├── files/
│   │   │   │   └── FileList.jsx
│   │   │   ├── messages/
│   │   │   │   └── MessagesPage.jsx
│   │   │   ├── profile/
│   │   │   │   └── ProfilePage.jsx
│   │   │   ├── projects/
│   │   │   │   ├── ProjectCard.jsx
│   │   │   │   ├── ProjectDetailsPage.jsx
│   │   │   │   ├── ProjectForm.jsx
│   │   │   │   └── ProjectsPage.jsx
│   │   │   └── tasks/
│   │   │       └── TaskList.jsx
│   │   ├── hooks/
│   │   │   └── useResource.js
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx
│   │   ├── router/
│   │   │   └── AppRouter.jsx
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── lab/
│   ├── network-plan.md
│   ├── scenarios.md
│   └── verification-matrix.md
├── .gitignore
├── README.md
└── package.json
```
# app_sec
