# 🎬 CinéThèque — Application Web de Gestion des Films

Mini-projet universitaire **React.js** — **Partie 1** : structure générale de l'application et consultation des films
(accueil, liste avec recherche et filtre, page de détails, page 404), plus le Context API et la couche d'accès à l'API
partagés avec le module de l'étudiant 2.

## Technologies

React · Vite · JavaScript · HTML5 · CSS3 · React Router · Context API · Fetch API · Git/GitHub
(pas de TypeScript, pas d'Axios, pas de bibliothèque de composants UI).

## Prérequis

- Node.js 18 ou plus récent, npm
- L'API REST fournie : <https://github.com/sirineelayeb/api-films>

## Installation et lancement

### 1. Lancer l'API (terminal n° 1)

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start
```

Vérifier que l'API répond : <http://localhost:3000/movies>. Laisser ce terminal ouvert.
Pour restaurer les données initiales : `npm run reset`.

### 2. Lancer l'application React (terminal n° 2)

```bash
cd cinetheque-gestion-films
npm install
npm run dev
```

Ouvrir <http://localhost:5173>.

### Autres commandes

| Commande          | Rôle                                         |
| ----------------- | -------------------------------------------- |
| `npm run build`   | Build de production dans `dist/`             |
| `npm run preview` | Sert localement le build de production       |
| `npm run lint`    | Analyse du code avec ESLint                  |

## Configuration de l'URL de l'API

L'URL est lue dans la variable d'environnement `VITE_API_URL`.
Valeur par défaut : `http://localhost:3000/movies`.

> ⚠️ Le cahier des charges indique `http://localhost:3000/films`, mais l'API réellement fournie (json-server,
> fichier `db.json`) expose la ressource sous **`/movies`** : `GET /films` renvoie une erreur 404.
> La valeur par défaut utilise donc `/movies` pour que l'application fonctionne immédiatement.
> Si l'API est un jour servie sous `/films`, il suffit de créer un fichier `.env` :

```bash
cp .env.example .env
# puis modifier : VITE_API_URL=http://localhost:3000/films
```

## Routes

| Route                 | Page / composant                     | Responsable |
| --------------------- | ------------------------------------ | ----------- |
| `/`                   | `HomePage`                           | Étudiant 1  |
| `/films`              | `FilmsPage`                          | Étudiant 1  |
| `/films/:id`          | `FilmDetailsPage`                    | Étudiant 1  |
| `/films/ajouter`      | `AddFilmPage` (placeholder)          | Étudiant 2  |
| `/films/modifier/:id` | `EditFilmPage` (placeholder)         | Étudiant 2  |
| `*`                   | `NotFoundPage`                       | Étudiant 1  |

## Structure du projet

```
src/
├── components/            Composants réutilisables
│   ├── Layout.jsx         Gabarit commun (Navbar + <Outlet/> + Footer)
│   ├── Navbar.jsx         Barre de navigation responsive (menu burger mobile)
│   ├── Footer.jsx         Pied de page
│   ├── Logo.jsx           Identité visuelle (bobine de film SVG + nom)
│   ├── MovieCard.jsx      Carte d'un film (affiche, titre, genre, année, note, bouton)
│   ├── Poster.jsx         Affiche avec repli si l'image est absente / cassée
│   ├── RatingBadge.jsx    Note sur 10 avec étoile colorée
│   ├── FilmFilters.jsx    Recherche par titre + filtre par genre
│   ├── Loader.jsx         Indicateur de chargement
│   ├── StatusMessage.jsx  Message d'état (erreur, liste vide, film introuvable…)
│   ├── PageHeader.jsx     En-tête de page
│   └── PlaceholderNotice.jsx  Écran provisoire des pages de l'étudiant 2
├── pages/
│   ├── HomePage.jsx       Accueil (logo, présentation, statistiques, CTA)
│   ├── FilmsPage.jsx      Liste, recherche, filtre, états chargement/erreur/vide
│   ├── FilmDetailsPage.jsx  Détails d'un film (GET /:id), « Film introuvable »
│   └── NotFoundPage.jsx   Page 404
├── context/
│   └── FilmsContext.jsx   FilmsProvider + useFilms()
├── services/
│   └── filmsApi.js        Appels Fetch API (CRUD complet)
├── features/
│   └── film-management/   Module PROVISOIRE de l'étudiant 2
│       ├── index.js
│       ├── AddFilmPage.jsx
│       ├── EditFilmPage.jsx
│       └── DeleteFilmButton.jsx
├── utils/
│   └── format.js          Normalisation de texte, liste des genres, durée
├── styles/
│   └── global.css         Design global (variables, composants, responsive)
├── App.jsx                Déclaration des routes
└── main.jsx               Point d'entrée (BrowserRouter + FilmsProvider)
```

## Contrat avec le module de l'étudiant 2

### Service API — `src/services/filmsApi.js`

| Fonction                 | Requête               | Retour                         |
| ------------------------ | --------------------- | ------------------------------ |
| `getFilms()`             | `GET /`               | tableau de films               |
| `getFilmById(id)`        | `GET /:id`            | un film                        |
| `createFilm(film)`       | `POST /`              | le film créé (avec son `id`)   |
| `updateFilm(id, film)`   | `PUT /:id`            | le film modifié                |
| `updateFilm(id, film, { partial: true })` | `PATCH /:id` | le film modifié          |
| `deleteFilm(id)`         | `DELETE /:id`         | `{}`                           |

En cas d'échec, les fonctions lèvent une `Error` dont :

- `message` est lisible en français (ou reprend les messages de validation de l'API) ;
- `status` vaut le code HTTP (`0` si l'API est injoignable) ;
- `details` contient le corps de la réponse (ex. `{ errors: [...] }` pour une erreur 400).

Les champs restent ceux de l'API : `id, titre, realisateur, genre, annee, duree, note, affiche`.

### Context — `src/context/FilmsContext.jsx`

```jsx
import { useFilms } from '../../context/FilmsContext';

const { films, loading, error, refreshFilms } = useFilms();
await refreshFilms(); // recharge la liste depuis l'API, retourne une Promise (résolue avec les films)
```

### Module `src/features/film-management/`

Exports nommés attendus par `App.jsx` et `FilmDetailsPage.jsx` :

```js
export { AddFilmPage, EditFilmPage, DeleteFilmButton } from './...';
```

- `AddFilmPage` → route `/films/ajouter`
- `EditFilmPage` → route `/films/modifier/:id` (lire l'id avec `useParams()`)
- `DeleteFilmButton` → utilisé ainsi : `<DeleteFilmButton filmId={film.id} />`

Pour intégrer le vrai module, remplacer le contenu du dossier en conservant `index.js` et ces noms d'exports.
Après un ajout / une modification / une suppression, appeler `refreshFilms()` pour mettre la liste à jour.

Classes CSS disponibles pour garder un style cohérent : `btn btn-primary`, `btn btn-outline`, `btn btn-ghost`,
`btn btn-danger`, `container`, `page-section`, `field`, `status`.

## Fonctionnalités de la Partie 1

- Accueil : nom, logo, présentation, statistiques réelles (nombre de films, genres, note moyenne), bouton
  « Découvrir les films ».
- Liste : cartes de films, recherche par titre (insensible à la casse et aux accents), filtre par genre (genres
  extraits des données), compteur de résultats, réinitialisation, critères conservés dans l'URL (`?q=…&genre=…`).
- États : chargement, erreur de connexion avec bouton « Réessayer », catalogue vide, aucun résultat.
- Détails : titre, affiche, réalisateur, genre, année, durée, note, boutons « Modifier » et « Supprimer »,
  « Film introuvable » si l'ID n'existe pas.
- 404 : « Page introuvable » + retour à l'accueil.
- Design responsive (ordinateur, tablette, téléphone), animations légères, respect de `prefers-reduced-motion`.
# Partie 2 — Gestion des films (CRUD)
