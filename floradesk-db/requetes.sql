-- 1_La liste des plantes avec le nom de leur catégorie, triée par nom.
 select * from plante join categorie on plante.id_categorie = categorie.id order by plante.nom;

 -- 2_Les plantes en stock critique (stock inférieur ou égal au seuil).

select * from plante where stock <= seuil_alerte;

-- 3_Le nombre de plantes par catégorie, catégories vides comprises.

SELECT c.nom AS categorie , COUNT(p.id) AS"nombre plante" FROM categorie c LEFT JOIN plante p ON c.id = p.id_categorie GROUP BY c.nom 


-- 4_La valeur du stock (prix × stock) par catégorie.

SELECT c.nom AS categorie, SUM(p.prix * p.stock) AS "VALEUR DE STOCK" FROM categorie c LEFT JOIN plante p ON p.id_categorie = c.id GROUP BY c.nom;

-- IF YOU WANT TO REPLACE NULL WITH 0 
SELECT c.nom AS categorie,COALESCE( SUM(p.prix * p.stock),0) AS "VALEUR DE STOCK" FROM categorie c LEFT JOIN plan
te p ON p.id_categorie = c.id GROUP BY c.nom;

-- 5_Les plantes jamais commandées.

SELECT nom FROM plante WHERE id NOT IN (SELECT id_plante FROM ligne_commande);

-- 6_Les clients qui n'ont jamais commandé.

SELECT nom FROM client WHERE id NOT IN (SELECT id_client FROM commande);

-- 7_Le détail d'une commande : plantes, quantités, sous-totaux.

SELECT p.nom AS plante ,lc.quantite, lc.quantite * lc.prix_unitaire AS "sous totale" FROM plante p JOIN ligne_commande lc  ON p.id = lc.id_plante WHERE lc.id_commande = 1; 

-- 8_Le total de chaque commande.

SELECT id_commande , SUM(quantite * prix_unitaire) AS
totale FROM ligne_commande  GROUP BY id_commande;

-- 9_Le chiffre d'affaires par ville (commandes livrées seulement).

SELECT c.ville, SUM(lc.prix_unitaire * lc.quantite)as "chiffre" FROM client c JOIN commande co ON c.id = co.id_client JOIN ligne_commande lc ON co.id = lc.id_commande group
by c.ville;