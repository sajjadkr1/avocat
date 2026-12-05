
# Documentation technique – LegalBridge

## 1. Choix techniques

### Frontend – Angular

Angular a été choisi pour développer l'interface utilisateur de LegalBridge.

Il permet de structurer l'application en composants réutilisables, de gérer la navigation avec Angular Router et de communiquer avec le serveur à travers des services HTTP.

Les fonctionnalités principales sont organisées en composants indépendants afin de faciliter la maintenance et l'évolution de l'application.

### Backend – Node.js et Express

Node.js et Express ont été utilisés pour développer l'API REST de LegalBridge.

Cette architecture permet de séparer les routes, les contrôleurs, les modèles et les middlewares.

Les contrôleurs gèrent les requêtes HTTP, tandis que les modèles centralisent les interactions avec la base de données.

### Base de données – MySQL

MySQL a été choisi pour stocker les données relationnelles de la plateforme.

La base de données contient notamment les utilisateurs, les avocats, les spécialisations, les langues et les rendez-vous.

Les relations entre les tables permettent de structurer les données et de garantir leur cohérence à l'aide des clés étrangères.

### Sécurité

Plusieurs mécanismes ont été mis en place pour protéger la plateforme :

- bcrypt pour le hachage des mots de passe.
- JWT pour l'authentification des utilisateurs.
- Des middlewares pour vérifier les droits d'accès.
- Des requêtes SQL paramétrées pour limiter les risques d'injection SQL.
- Des guards Angular pour protéger les routes frontend.


## 2. Difficultés rencontrées et solutions apportées

### 2.1. Problème de chargement des spécialisations des avocats

**Difficulté rencontrée :**

Lors de l'ajout d'un avocat depuis l'espace administrateur, les spécialisations ne se chargeaient pas correctement à cause d'une erreur dans une requête SQL.

**Solution apportée :**

J'ai identifié et corrigé une erreur de syntaxe dans la requête SQL en remplaçant `SLECET` par `SELECT`. Le chargement des spécialisations a ensuite fonctionné correctement.

### 2.2. Gestion des relations entre les avocats, les spécialisations et les langues

**Difficulté rencontrée :**

L'ajout d'un avocat nécessitait également de gérer ses spécialisations et les langues qu'il parle. L'enregistrement des informations principales ne suffisait pas pour que l'avocat apparaisse correctement dans les résultats de recherche.

**Solution apportée :**

J'ai utilisé les tables de liaison `exercer` et `parler` pour enregistrer les relations entre les avocats, les spécialisations et les langues.

### 2.3. Organisation du code Backend

**Difficulté rencontrée :**

Il était nécessaire de mieux organiser le code Backend et de séparer la gestion des requêtes HTTP de l'accès à la base de données.

**Solution apportée :**

J'ai séparé le code en routes, contrôleurs, modèles et middlewares. Les requêtes SQL ont été centralisées dans les modèles afin de respecter la séparation des responsabilités.


### 2.4. Actualisation des données dans la page Mon compte

**Difficulté rencontrée :**

Lors du développement de la page « Mon compte », les informations personnelles de l'utilisateur ne s'affichaient pas correctement après certaines actualisations de la page.

**Solution apportée :**

J'ai utilisé `ChangeDetectorRef` et sa méthode `detectChanges()` après la réception des données de l'API, afin de déclencher la détection des changements et de mettre à jour l'affichage du profil utilisateur.




## 3. Architecture et fonctionnement général

L'application LegalBridge repose sur une architecture client-serveur.

Le frontend Angular communique avec le backend Express à travers une API REST.

Le fonctionnement général est le suivant :

1. L'utilisateur effectue une action depuis l'interface Angular.
2. Angular envoie une requête HTTP à l'API REST.
3. Le serveur Express reçoit la requête à travers une route.
4. Les middlewares vérifient les données d'authentification et les autorisations lorsque cela est nécessaire.
5. Le contrôleur traite la requête et appelle le modèle correspondant.
6. Le modèle exécute les requêtes SQL sur la base de données MySQL.
7. Le résultat est retourné au contrôleur, puis envoyé au frontend sous forme de réponse HTTP.

Cette organisation permet de séparer les responsabilités, de faciliter la maintenance du code et de rendre l'application plus évolutive.


## 4. Schémas de conception

Les schémas suivants présentent la structure des données et l'organisation orientée objet de l'application LegalBridge.

### 4.1. Modèle conceptuel de données (MCD)

- [MCD – Gestion générale de LegalBridge](schemas/MCD-LegalBridge.jpg)
- [MCD – Gestion des rendez-vous](schemas/MCD-Rendez-vous.jpg)

### 4.2. Modèle logique de données (MLD)

- [MLD – Gestion générale de LegalBridge](schemas/MLD-LegalBridge.jpg)
- [MLD – Gestion des rendez-vous](schemas/MLD-Rendez-vous.jpg)

### 4.3. Schéma de programmation orientée objet (POO)

- [Schéma POO de LegalBridge](schemas/Schema-POO.jpg)



## 5. Structure du projet

Le projet LegalBridge est organisé en plusieurs parties afin de séparer l'interface utilisateur, la logique serveur, l'accès aux données et la documentation.

### 5.1. Frontend – Angular

Le dossier `src/` contient le code de l'application Angular.

Le dossier `src/app/` regroupe les principaux éléments de l'interface :

- `components/` : composants de l'application, notamment l'espace utilisateur.
- `services/` : services responsables de la communication avec l'API.
- `guards/` : protection de certaines routes selon les droits d'accès.
- `models/` : modèles utilisés pour structurer les données.
- `admin/` : interface d'administration.
- `login/` : interface de connexion.
- `avocat-list/` et `avocat-detail/` : affichage et consultation des avocats.
- `navbar/` et `footer/` : éléments communs de navigation.

Le dossier `public/` contient les ressources statiques, notamment les images et le favicon.

### 5.2. Backend – Node.js et Express

Le dossier `backend/` contient le code serveur de l'application.

Il est organisé de la manière suivante :

- `routes/` : définition des routes de l'API REST.
- `controllers/` : traitement des requêtes HTTP.
- `models/` : accès aux données et exécution des requêtes SQL.
- `middlewares/` : vérification de l'authentification, des autorisations et gestion des fichiers.
- `config/` : configuration de la connexion à la base de données.
- `database/` : scripts SQL de création et d'initialisation de la base de données.
- `uploads/` : stockage des images envoyées sur le serveur.

Les fichiers `app.js` et `server.js` participent à la configuration et au démarrage du serveur.

### 5.3. Documentation

Le dossier `documentation/` regroupe les documents de conception et les explications techniques du projet :

- `documentation-technique.md` : présentation des choix techniques et du fonctionnement de l'application.
- `schema-fonctionnel.md` : description des parcours et de la navigation.
- `schemas/` : schémas MCD, MLD et POO.
