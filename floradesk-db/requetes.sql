--1_La liste des plantes avec le nom de leur catégorie, triée par nom.
 select * from plante join categorie on plante.id_categorie = categorie.id order by plante.nom;

 --2_Les plantes en stock critique (stock inférieur ou égal au seuil).

select * from plante where stock <= seuil_alerte;

--3_Le nombre de plantes par catégorie, catégories vides comprises.

SELECT c.nom AS categorie , COUNT(p.id) AS"nombre plante" FROM categorie c LEFT JOIN plante p ON c.id = p.id_categorie GROUP BY c.nom 


--4_La valeur du stock (prix × stock) par catégorie.

SELECT c.nom AS categorie, SUM(p.prix * p.stock) AS "VALEUR DE STOCK" FROM categorie c LEFT JOIN plante p ON p.id_categorie = c.id GROUP BY c.nom;

--IF YOU WANT TO REPLACE NULL WITH 0 
SELECT c.nom AS categorie,COALESCE( SUM(p.prix * p.stock),0) AS "VALEUR DE STOCK" FROM categorie c LEFT JOIN plan
te p ON p.id_categorie = c.id GROUP BY c.nom;

--5_Les plantes jamais commandées.

SELECT nom FROM plante WHERE id NOT IN (SELECT id_plante FROM ligne_commande);

--6_Les clients qui n'ont jamais commandé.

