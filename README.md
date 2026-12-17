# FloraDesk

FloraDesk est l'application de gestion de la pépinière : inventaire des plantes, fournisseurs, clients et commandes.
Depuis le Sprint 4, les données sont stockées dans une base de données relationnelle **MySQL 8.4** partagée, et non plus dans le navigateur.

## Modèle des tables

La base `floradesk` contient **7 tables** : 5 tables principales et 2 tables d'association pour les relations plusieurs-à-plusieurs.

### Vue d'ensemble

| Table | Clé primaire (PK) | Clés étrangères (FK) | Rôle |
|---|---|---|---|
| `categorie` | `id` | — | Catégorie de plantes (nom unique) |
| `fournisseur` | `id` | — | Fournisseur (nom, ville, téléphone) |
| `client` | `id` | — | Client (nom, ville, téléphone, email unique) |
| `plante` | `id` | `id_categorie` → `categorie(id)` | Plante en vente, avec prix, stock et seuil d'alerte |
| `plante_fournisseur` | (`id_plante`, `id_fournisseur`) | `id_plante` → `plante(id)`<br>`id_fournisseur` → `fournisseur(id)` | Association plante ↔ fournisseur, avec le prix d'achat |
| `commande` | `id` | `id_client` → `client(id)` | Commande d'un client, avec une date et un statut |
| `ligne_commande` | (`id_commande`, `id_plante`) | `id_commande` → `commande(id)`<br>`id_plante` → `plante(id)` | Association commande ↔ plante, avec la quantité et le prix unitaire |

### Détail des tables

#### `categorie`

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | INT | **PK**, AUTO_INCREMENT |
| `nom` | VARCHAR(50) | NOT NULL, UNIQUE |

#### `fournisseur`

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | INT | **PK**, AUTO_INCREMENT |
| `nom` | VARCHAR(100) | NOT NULL |
| `ville` | VARCHAR(100) | NOT NULL |
| `telephone` | VARCHAR(20) | NOT NULL |

#### `client`

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | INT | **PK**, AUTO_INCREMENT |
| `nom` | VARCHAR(100) | NOT NULL |
| `ville` | VARCHAR(100) | NOT NULL |
| `telephone` | VARCHAR(20) | NOT NULL |
| `email` | VARCHAR(150) | NOT NULL, UNIQUE |

#### `plante`

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | INT | **PK**, AUTO_INCREMENT |
| `nom` | VARCHAR(100) | NOT NULL |
| `prix` | DECIMAL(10,2) | NOT NULL, CHECK (`prix` > 0) |
| `stock` | INT | NOT NULL, CHECK (`stock` >= 0) |
| `seuil_alerte` | INT | NOT NULL, CHECK (`seuil_alerte` >= 0) |
| `id_categorie` | INT | NOT NULL, **FK** → `categorie(id)`, ON DELETE RESTRICT |

#### `plante_fournisseur`

| Colonne | Type | Contraintes |
|---|---|---|
| `id_plante` | INT | **PK**, **FK** → `plante(id)`, ON DELETE CASCADE |
| `id_fournisseur` | INT | **PK**, **FK** → `fournisseur(id)`, ON DELETE CASCADE |
| `prix_achat` | DECIMAL(10,2) | NOT NULL, CHECK (`prix_achat` > 0) |

#### `commande`

| Colonne | Type | Contraintes |
|---|---|---|
| `id` | INT | **PK**, AUTO_INCREMENT |
| `date_commande` | DATE | NOT NULL, par défaut la date du jour |
| `statut` | ENUM('en attente', 'livrée', 'annulée') | NOT NULL, par défaut `en attente` |
| `id_client` | INT | NOT NULL, **FK** → `client(id)`, ON DELETE RESTRICT |

#### `ligne_commande`

| Colonne | Type | Contraintes |
|---|---|---|
| `id_commande` | INT | **PK**, **FK** → `commande(id)`, ON DELETE CASCADE |
| `id_plante` | INT | **PK**, **FK** → `plante(id)`, ON DELETE RESTRICT |
| `quantite` | INT | NOT NULL, CHECK (`quantite` >= 1) |
| `prix_unitaire` | DECIMAL(10,2) | NOT NULL, CHECK (`prix_unitaire` > 0) |

### Relations

| Relation | Cardinalité | Mise en œuvre |
|---|---|---|
| `categorie` — `plante` | 1 catégorie ↔ 0..N plantes | FK `plante.id_categorie` |
| `client` — `commande` | 1 client ↔ 0..N commandes | FK `commande.id_client` |
| `plante` — `fournisseur` | N ↔ N | table d'association `plante_fournisseur` |
| `commande` — `plante` | N ↔ N | table d'association `ligne_commande` |

### Comportement des clés étrangères (ON DELETE)

| Clé étrangère | Option | Raison |
|---|---|---|
| `plante.id_categorie` | `RESTRICT` | On ne peut pas supprimer une catégorie qui contient encore des plantes |
| `commande.id_client` | `RESTRICT` | On ne supprime pas un client qui a des commandes (historique conservé) |
| `plante_fournisseur.id_plante` | `CASCADE` | Le lien n'a plus de sens sans la plante |
| `plante_fournisseur.id_fournisseur` | `CASCADE` | Le lien n'a plus de sens sans le fournisseur |
| `ligne_commande.id_commande` | `CASCADE` | Une ligne n'existe pas sans sa commande |
| `ligne_commande.id_plante` | `RESTRICT` | On ne supprime pas une plante présente dans des commandes passées |

### Choix de conception

- **Prix unitaire dans `ligne_commande`** : il garde le prix payé au moment de la commande, même si le prix de la plante change ensuite.
- **Aucune donnée calculée** : le total d'une commande n'est pas stocké, il se calcule avec `SUM(quantite * prix_unitaire)`.
- **3FN** : chaque colonne dépend de la clé, de toute la clé et de rien que la clé. Le nom d'une catégorie ou d'un client n'est jamais recopié dans une autre table.

### Diagramme

```mermaid
erDiagram
    CATEGORIE ||--o{ PLANTE : "regroupe"
    CLIENT ||--o{ COMMANDE : "passe"
    PLANTE ||--o{ PLANTE_FOURNISSEUR : "est fournie par"
    FOURNISSEUR ||--|{ PLANTE_FOURNISSEUR : "fournit"
    COMMANDE ||--|{ LIGNE_COMMANDE : "contient"
    PLANTE ||--o{ LIGNE_COMMANDE : "est commandée dans"

    CATEGORIE {
        int id PK
        varchar nom
    }
    FOURNISSEUR {
        int id PK
        varchar nom
        varchar ville
        varchar telephone
    }
    CLIENT {
        int id PK
        varchar nom
        varchar ville
        varchar telephone
        varchar email
    }
    PLANTE {
        int id PK
        varchar nom
        decimal prix
        int stock
        int seuil_alerte
        int id_categorie FK
    }
    PLANTE_FOURNISSEUR {
        int id_plante PK, FK
        int id_fournisseur PK, FK
        decimal prix_achat
    }
    COMMANDE {
        int id PK
        date date_commande
        enum statut
        int id_client FK
    }
    LIGNE_COMMANDE {
        int id_commande PK, FK
        int id_plante PK, FK
        int quantite
        decimal prix_unitaire
    }
```

## Lancer la base de données

La base tourne dans Docker (image `floradesk-mysql`, MySQL 8.4). Les commandes se lancent dans le dossier `floradesk-db`.

| Pour… | Commande |
|---|---|
| Démarrer | `docker compose up -d` |
| Voir l'état | `docker compose ps` |
| Créer les tables et charger les données | `docker compose exec db run-sql schema.sql data.sql` |
| Ouvrir la console MySQL | `docker compose exec db sql` |
| Vider la base | `docker compose exec db reset-db` |
| Arrêter (les données restent) | `docker compose down` |

- phpMyAdmin : <http://localhost:8080>
- MySQL depuis le PC : port `3307`, utilisateur `root`, mot de passe `root`, base `floradesk`

## Structure du dépôt

```
floradesk-db/
├── docker-compose.yml   # MySQL 8.4 et phpMyAdmin
├── schema.sql           # structure : DROP et CREATE des tables
└── data.sql             # jeu de données
```