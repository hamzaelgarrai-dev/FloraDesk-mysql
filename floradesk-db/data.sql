


-- 1. categorie (5 rows)
-- "Fruitier" has no plant on purpose (rule 2: zero or more plants,
-- and it can be deleted, unlike the others - rule 9)
INSERT INTO categorie (id, nom) VALUES
  (1, 'Intérieur'),
  (2, 'Extérieur'),
  (3, 'Aromatique'),
  (4, 'Succulente'),
  (5, 'Fruitier');


-- 2. fournisseur (4 rows)
INSERT INTO fournisseur (id, nom, ville, telephone) VALUES
  (1, 'Pépinières du Souss', 'Agadir',     '0528-23-45-67'),
  (2, 'Flora Maroc',         'Casablanca', '0522-45-67-89'),
  (3, 'Jardins de l''Atlas', 'Marrakech',  '0524-33-21-10'),
  (4, 'Agri Vert',           'Meknès',     '0535-52-48-36');


-- 3. client (5 rows)
-- Omar Tazi has no order (rule 5: zero or more orders)
INSERT INTO client (id, nom, ville, telephone, email) VALUES
  (1, 'Salma Benali',        'Casablanca', '0661-23-45-67', 'salma.benali@example.com'),
  (2, 'Youssef El Idrissi',  'Rabat',      '0662-34-56-78', 'youssef.elidrissi@example.com'),
  (3, 'Hôtel Les Jardins',   'Marrakech',  '0524-44-55-66', 'contact@hotel-lesjardins.example.com'),
  (4, 'Khadija Mansouri',    'Fès',        '0663-45-67-89', 'khadija.mansouri@example.com'),
  (5, 'Omar Tazi',           'Tanger',     '0664-56-78-90', 'omar.tazi@example.com');


-- 4. plante (12 rows)
-- Special cases: Jasmin has stock 0, Sansevieria and Romarin are
-- below their alert threshold (stock < seuil_alerte)
INSERT INTO plante (id, nom, prix, stock, seuil_alerte, id_categorie) VALUES
  (1,  'Monstera deliciosa', 25.00, 12,  5, 1),
  (2,  'Ficus lyrata',       45.00,  8,  3, 1),
  (3,  'Pothos',             12.50, 30, 10, 1),
  (4,  'Sansevieria',        18.00,  3,  5, 1),
  (5,  'Rosier rouge',       18.50, 30, 10, 2),
  (6,  'Bougainvillier',     22.00, 15,  5, 2),
  (7,  'Jasmin',             16.00,  0,  5, 2),
  (8,  'Menthe',              4.00, 50, 15, 3),
  (9,  'Basilic',             3.50, 40, 15, 3),
  (10, 'Romarin',             6.00,  4,  8, 3),
  (11, 'Aloe vera',           9.00, 25,  8, 4),
  (12, 'Echeveria',           7.50, 20,  6, 4);


-- 5. plante_fournisseur (17 rows)
-- Several plants have two suppliers, each with its own purchase price
-- (rule 4). Purchase price is always below the selling price.
INSERT INTO plante_fournisseur (id_plante, id_fournisseur, prix_achat) VALUES
  (1,  1, 14.00),
  (1,  2, 15.50),
  (2,  2, 28.00),
  (3,  1,  6.00),
  (3,  3,  6.50),
  (4,  3,  9.00),
  (5,  1,  9.50),
  (5,  4, 10.00),
  (6,  4, 12.00),
  (7,  3,  8.00),
  (8,  1,  1.80),
  (8,  2,  2.00),
  (9,  2,  1.50),
  (10, 3,  3.20),
  (10, 4,  3.00),
  (11, 1,  4.50),
  (12, 2,  3.80);


-- 6. commande (8 rows)
-- The three statuses are used: en attente, livrée, annulée
INSERT INTO commande (id, date_commande, statut, id_client) VALUES
  (1, '2026-10-05', 'livrée',     1),
  (2, '2026-10-18', 'livrée',     2),
  (3, '2026-11-02', 'livrée',     3),
  (4, '2026-11-20', 'annulée',    1),
  (5, '2026-12-01', 'livrée',     4),
  (6, '2026-12-08', 'en attente', 3),
  (7, '2026-12-10', 'en attente', 2),
  (8, '2026-12-14', 'en attente', 1);


-- 7. ligne_commande (17 rows)
-- Every order has at least one line (rule 7).
-- prix_unitaire is the price at the time of the order: it can differ
-- from the current plante.prix (see orders 1 and 3 for Monstera).
INSERT INTO ligne_commande (id_commande, id_plante, quantite, prix_unitaire) VALUES
  (1, 1,   2, 23.00),
  (1, 3,   3, 12.50),
  (2, 5,   1, 18.50),
  (3, 1,  10, 24.00),
  (3, 2,   5, 45.00),
  (3, 8,  20,  3.50),
  (4, 6,   2, 22.00),
  (5, 9,   6,  3.50),
  (5, 8,   4,  4.00),
  (5, 10,  2,  6.00),
  (6, 11,  4,  9.00),
  (6, 12,  3,  7.50),
  (7, 2,   1, 45.00),
  (7, 4,   2, 18.00),
  (8, 5,   3, 18.50),
  (8, 7,   1, 16.00),
  (8, 3,   2, 12.50);