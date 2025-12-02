# ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white) ![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)

# serviceauth

## Description du projet

`serviceauth` est un service d'authentification construit avec **NestJS**, un framework Node.js progressif pour construire des applications côté serveur efficaces et évolutives. Ce projet fournit des fonctionnalités d'authentification, de gestion des utilisateurs, de gestion des rôles et d'intégration avec des services tiers comme **MinIO** pour le stockage d'objets.

### Fonctionnalités clés

- Authentification JWT sécurisée
- Gestion des utilisateurs et des rôles
- Intégration avec MinIO pour le stockage de fichiers
- API RESTful pour interagir avec les ressources

## Tech Stack

| Technologie   | Description                                      |
|---------------|--------------------------------------------------|
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white) | Environnement d'exécution JavaScript côté serveur |
| ![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white) | Framework pour construire des applications Node.js |
| ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white) | Superset de JavaScript qui ajoute des types statiques |

## Instructions d'installation

### Prérequis

- [Node.js](https://nodejs.org/) (version 14 ou supérieure)
- [npm](https://www.npmjs.com/) (inclus avec Node.js)
- [Docker](https://www.docker.com/) (pour le déploiement)

### Étapes d'installation

1. Clonez le dépôt :

   ```bash
   git clone https://github.com/HiQaody/serviceauth.git
   cd serviceauth
   ```

2. Installez les dépendances :

   ```bash
   npm install
   ```

3. Créez un fichier `.env` basé sur le modèle fourni :

   ```bash
   cp .env.example .env
   ```

   Modifiez le fichier `.env` pour y ajouter vos configurations spécifiques.

## Utilisation

### Démarrage du projet

Pour démarrer le projet, utilisez la commande suivante :

```bash
npm run start
```

L'application sera alors accessible à l'adresse `http://localhost:3000`.

### Exemples d'utilisation

Vous pouvez interagir avec l'API via des outils comme **Postman** ou **cURL**. Voici quelques exemples d'appels API :

- **Créer un utilisateur :**

  ```http
  POST /users
  ```

- **Authentifier un utilisateur :**

  ```http
  POST /auth/login
  ```

## Structure du projet

Voici un aperçu de la structure du projet et des principales fonctionnalités :

```
serviceauth/
├── dist/                  # Contient les fichiers compilés
├── src/                   # Code source de l'application
│   ├── auth/              # Module d'authentification
│   ├── database/          # Module de connexion à la base de données
│   ├── jwt/               # Gestion des JWT
│   ├── minio/             # Intégration avec MinIO
│   ├── role/              # Gestion des rôles
│   ├── shared/            # Services et interfaces partagés
│   ├── user-session/      # Gestion des sessions utilisateurs
│   └── users/             # Gestion des utilisateurs
├── .env.example           # Modèle de fichier d'environnement
├── Dockerfile             # Fichier de configuration Docker
├── package.json           # Dépendances et scripts du projet
└── README.md              # Documentation du projet
```

### Explication des principaux fichiers

- **main.ts** : Point d'entrée de l'application.
- **app.module.ts** : Module principal qui regroupe tous les autres modules.
- **auth.controller.ts** : Contrôleur gérant les routes d'authentification.
- **users.controller.ts** : Contrôleur gérant les routes des utilisateurs.

## Contribuer

Les contributions sont les bienvenues ! Pour contribuer, veuillez suivre ces étapes :

1. Forkez le projet.
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/YourFeature`).
3. Commitez vos modifications (`git commit -m 'Ajout d'une nouvelle fonctionnalité'`).
4. Poussez votre branche (`git push origin feature/YourFeature`).
5. Ouvrez une Pull Request.

Merci de respecter les bonnes pratiques de codage et d'écrire des tests pour vos nouvelles fonctionnalités.