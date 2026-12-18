
DROP TABLE IF EXISTS ligne_commande;
DROP TABLE IF EXISTS commande;
DROP TABLE IF EXISTS plante_fournisseur;
DROP TABLE IF EXISTS plante;
DROP TABLE IF EXISTS client;
DROP TABLE IF EXISTS fournisseur;
DROP TABLE IF EXISTS categorie;


CREATE TABLE categorie (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  nom  VARCHAR(50) NOT NULL UNIQUE
);


CREATE TABLE fournisseur (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(100) NOT NULL,
  ville      VARCHAR(100) NOT NULL,
  telephone  VARCHAR(20)  NOT NULL
);


CREATE TABLE client (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  nom        VARCHAR(100) NOT NULL,
  ville      VARCHAR(100) NOT NULL,
  telephone  VARCHAR(20)  NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE
);


CREATE TABLE plante (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nom           VARCHAR(100)  NOT NULL,
  prix          DECIMAL(10,2) NOT NULL CHECK (prix > 0),
  stock         INT           NOT NULL CHECK (stock >= 0),
  seuil_alerte  INT           NOT NULL CHECK (seuil_alerte >= 0),
  id_categorie  INT           NOT NULL,
  FOREIGN KEY (id_categorie) REFERENCES categorie(id) ON DELETE RESTRICT
);


CREATE TABLE plante_fournisseur (
  id_plante       INT           NOT NULL,
  id_fournisseur  INT           NOT NULL,
  prix_achat      DECIMAL(10,2) NOT NULL CHECK (prix_achat > 0),
  PRIMARY KEY (id_plante, id_fournisseur),
  FOREIGN KEY (id_plante)      REFERENCES plante(id)      ON DELETE CASCADE,
  FOREIGN KEY (id_fournisseur) REFERENCES fournisseur(id) ON DELETE CASCADE
);


CREATE TABLE commande (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  date_commande  DATE NOT NULL DEFAULT (CURRENT_DATE),
  statut         ENUM('en attente', 'livrée', 'annulée') NOT NULL DEFAULT 'en attente',
  id_client      INT  NOT NULL,
  FOREIGN KEY (id_client) REFERENCES client(id) ON DELETE RESTRICT
);


CREATE TABLE ligne_commande (
  id_commande    INT           NOT NULL,
  id_plante      INT           NOT NULL,
  quantite       INT           NOT NULL CHECK (quantite >= 1),
  prix_unitaire  DECIMAL(10,2) NOT NULL CHECK (prix_unitaire > 0),
  PRIMARY KEY (id_commande, id_plante),
  FOREIGN KEY (id_commande) REFERENCES commande(id) ON DELETE CASCADE,
  FOREIGN KEY (id_plante)   REFERENCES plante(id)   ON DELETE RESTRICT
);