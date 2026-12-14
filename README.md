# FloraDesk

Application web de gestion d'inventaire pour une pépinière, avec la météo de la ville.

Elle remplace un suivi du stock sur papier, qui provoquait des erreurs de comptage et des ruptures imprévues.


## Fonctionnalités

- **Inventaire (CRUD)** : ajouter, modifier et supprimer une plante. L'ajout et la modification utilisent la même fenêtre, et la suppression demande une confirmation.
- **Indicateurs (KPIs)** : nombre de catégories, nombre de plantes, total des unités et valeur de l'inventaire.
- **Alerte de stock** : liste les plantes en stock critique ou en rupture, les plus urgentes en premier.
- **Recherche, filtre et tri** : recherche par nom, filtre par catégorie, tri par nom, prix ou stock.
- **Pagination** : 8 plantes par page.
- **Validation du formulaire** : champs obligatoires, Regex pour le nom, quantité et prix contrôlés, nom déjà existant refusé. Les messages s'affichent sous chaque champ.
- **Météo par ville** : recherche d'une ville avec l'API Meteosource. La dernière ville cherchée est gardée dans le `localStorage`.
- **États de chargement et messages d'erreur** pour les plantes, la météo et le formulaire.

## Technologies

| Technologie | Pourquoi |
| --- | --- |
| HTML5 et Tailwind CSS | Une interface responsive plus vite, sans écrire de CSS à la main |
| JavaScript (Vanilla, modules ES) | Maîtriser le DOM et les données sans framework |
| JSON Server | Une API REST locale (CRUD, recherche, tri, pagination) sans backend |
| API Meteosource | La météo par ville, avec un plan gratuit |
| localStorage | Garder la dernière ville recherchée |
| Git et GitHub | Suivre le travail commit par commit |

## Structure du projet

```
index.html
db.json                  les plantes (JSON Server)
config.js                la clé API (ignoré par Git)
main.js                  démarrage et événements
state.js                 les données de l'application
api/
  plantsApi.js           requêtes vers JSON Server
  weatherApi.js          requêtes vers Meteosource
ui/
  ui.js                  tout ce qui s'affiche
utils/
  validation.js          validation du formulaire et nom déjà existant
  storage.js             sauvegarde de la ville dans le localStorage
```

> Adapte cette liste à ton arborescence réelle.

## Une plante dans `db.json`

```json
{
  "id": "plt-001",
  "name": "Menthe Verte",
  "scientificName": "Mentha spicata",
  "category": "Aromatique",
  "exposition": "Mi-ombre",
  "watering": "Fréquent",
  "quantity": 46,
  "price": 15,
  "image": "https://..."
}
```

## Lancer le projet

1. Récupérer le projet :

   ```bash
   git clone <url-du-depot>
   cd floradesk
   npm install
   ```

2. Créer le fichier `config.js` à la racine avec votre clé [Meteosource](https://www.meteosource.com) :

   ```javascript
   export const WEATHER_API_KEY = "votre_cle";
   ```

   Ce fichier est dans le `.gitignore` : il ne doit pas être publié.

3. Lancer JSON Server (dans un terminal, à laisser ouvert) :

   ```bash
   npx json-server@0.17.4 db.json --port 3000
   ```

4. Lancer la compilation de Tailwind avec la commande de ton `package.json` (par exemple `npm run dev`).

5. Ouvrir `index.html` avec **Live Server** (les modules JavaScript ne marchent pas en double-cliquant sur le fichier).

## Limites

- JSON Server tourne seulement sur l'ordinateur : une version en ligne a besoin que l'API soit hébergée aussi.
- La clé Meteosource est visible dans le navigateur : utiliser une clé gratuite qu'on peut remplacer.

## Auteur

Hamza Elgarrai
