# Réseau de laboratoire

## Répartition

| Poste           | Rôle                               |
| --------------- | ---------------------------------- |
| Ordinateur hôte | VS Code et transfert du projet     |
| Kali Linux      | Application cible et serveur MySQL |
| Ubuntu          | Navigateur et outils d'analyse     |

Relier les deux VM au même réseau VMware host-only. Relever l'adresse IP et l'adresse MAC de chacune et les consigner avant les essais. Sur un Mac Apple Silicon, utiliser des systèmes invités ARM64 compatibles avec VMware Fusion.

## Déploiement sur Kali

Transférer ce dossier en excluant `node_modules`, `.runtime` et les fichiers `.env` de l'ordinateur hôte. Installer Node et MySQL dans Kali. Installer les dépendances avec `npm install`, puis créer `backend/.env` à partir de l'exemple et y renseigner le compte MySQL local.

Définir `HOST=0.0.0.0` dans cette configuration pour écouter sur les interfaces de la VM. Garder MySQL sur son interface locale. Lancer `npm run db:setup`, `npm run build`, puis `npm start`.

Depuis Ubuntu, ouvrir `http://<IP_PRIVEE_KALI>:3000`. Sur Ubuntu, `localhost` désigne Ubuntu. Le frontend compilé et l'API partagent ici le même point d'entrée.

Pour les installations de paquets, une interface NAT temporaire peut être utilisée. Conserver les essais dans le réseau privé du laboratoire et prendre un instantané avant chaque série de démonstrations.

## Observation

Le navigateur révèle les appels HTTP dans Network. Une capture sur Ubuntu voit ses propres échanges avec Kali. Observer les échanges d'un autre poste exige un point de capture adapté. Nmap et FFUF émettent des requêtes et constituent une reconnaissance active.

Les étapes installation et commande et contrôle sont à indiquer comme non applicables aux scénarios qui atteignent leur objectif par une requête web. Un effet visible et inoffensif dans le navigateur peut illustrer une exécution JavaScript.
