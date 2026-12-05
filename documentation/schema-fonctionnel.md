
# Schéma fonctionnel – LegalBridge

## 1. Présentation générale

LegalBridge est une plateforme qui permet aux utilisateurs de rechercher des avocats selon leur ville, leur spécialisation et les langues parlées, de consulter leurs informations et de demander un rendez-vous.

La plateforme comprend trois espaces principaux :

- Espace visiteur
- Espace utilisateur
- Espace administrateur

## 2. Parcours du visiteur

Le visiteur accède à la page d'accueil et peut :

- Consulter la présentation de la plateforme.
- Rechercher des avocats selon la ville et la spécialisation.
- Consulter la liste des avocats disponibles.
- Afficher les informations détaillées d'un avocat.
- Accéder à la page À propos.
- Contacter la plateforme.
- Consulter la politique de confidentialité.
- Accéder à la page de connexion.

## 3. Parcours de réservation d'un rendez-vous

Depuis la liste des avocats, le visiteur peut sélectionner un avocat et consulter sa fiche détaillée.

Il peut ensuite :

1. Cliquer sur « Prendre rendez-vous ».
2. Remplir le formulaire avec la date, l'heure et le motif du rendez-vous.
3. Cliquer sur « Confirmer le rendez-vous ».

Le système vérifie l'authentification de l'utilisateur.

- Si l'utilisateur n'est pas connecté, un message lui demande de se connecter.
- Si l'utilisateur est connecté, la demande est envoyée au serveur.
- Si les informations sont invalides ou si le rendez-vous ne peut pas être réservé, un message d'erreur est affiché.
- Si la réservation réussit, un message de confirmation est affiché.

## 4. Parcours de l'utilisateur connecté

Après authentification, l'utilisateur peut accéder à son espace personnel « Mon compte ».

Il peut :

- Consulter ses informations personnelles.
- Modifier son nom, son prénom, son adresse e-mail et son numéro de téléphone.
- Enregistrer les modifications ou les annuler.
- Supprimer son compte.

L'accès à cet espace est protégé par le guard `authGuard`.

## 5. Parcours de l'administrateur

L'administrateur accède à l'espace d'administration après vérification de ses droits.

Il dispose des fonctionnalités suivantes :

### Gestion des avocats

- Consulter la liste des avocats.
- Gérer les informations des avocats.

### Ajout d'un avocat

- Saisir les informations d'un nouvel avocat.
- Sélectionner ses spécialisations et les langues parlées.
- Enregistrer le nouvel avocat.

### Gestion des rendez-vous

- Consulter les rendez-vous.
- Suivre les informations et les statuts des réservations.
- Gérer les rendez-vous.

L'accès à l'espace administrateur est protégé par le guard `adminGuard`.

## 6. Schéma de navigation

```mermaid
flowchart TD
    A["Accueil"] --> B["Recherche des avocats"]
    A --> C["À propos"]
    A --> D["Contact"]
    A --> E["Politique de confidentialité"]
    A --> F["Connexion"]

    B --> G["Liste des avocats"]
    G --> H["Détail d'un avocat"]

    H --> I["Prendre rendez-vous"]
    I --> J["Formulaire de réservation"]
    J --> K["Confirmer le rendez-vous"]

    K --> L{"Utilisateur connecté ?"}
    L -->|Non| M["Message : Connexion obligatoire"]
    L -->|Oui| N["Envoi au Backend"]

    N --> O{"Réservation validée ?"}
    O -->|Non| P["Message d'erreur"]
    O -->|Oui| Q["Confirmation du rendez-vous"]

    F --> R["Authentification"]
    R --> S["Mon compte"]

    S --> T["Consulter le profil"]
    S --> U["Modifier le profil"]
    S --> V["Supprimer le compte"]

    U --> W["Enregistrer les modifications"]
    U --> X["Annuler les modifications"]

    F --> Y["Accès administrateur"]
    Y --> Z{"Vérification adminGuard"}
    Z -->|Autorisé| AA["Espace administrateur"]
    Z -->|Refusé| AB["Accès interdit"]

    AA --> AC["Gestion des avocats"]
    AA --> AD["Ajouter un avocat"]
    AA --> AE["Gestion des rendez-vous"]
```

## 7. Sécurité et contrôle d'accès

La plateforme utilise deux mécanismes de protection des routes :

- `authGuard` : protège l'accès à l'espace personnel des utilisateurs authentifiés.
- `adminGuard` : protège l'accès à l'espace d'administration réservé aux administrateurs.

Le serveur vérifie également l'authentification et les autorisations lors des opérations protégées.
