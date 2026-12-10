/**
<<<<<<< HEAD
 * Module « gestion des films » — VERSION PROVISOIRE.
 * Ce dossier sera remplacé par le module réel de l'étudiant 2.
 * Les noms d'exports ci-dessous constituent le contrat à respecter.
 */
=======
 * Module « gestion des films » (Partie 2 — CRUD).
 *
 * Point d'entrée unique utilisé par l'application principale :
 *   import { AddFilmPage, EditFilmPage, DeleteFilmButton } from './features/film-management';
 *
 * Dépendances externes au module (fournies par le projet principal) :
 *   - src/services/filmsApi.js   → getFilmById, createFilm, updateFilm, deleteFilm
 *   - src/context/FilmsContext.jsx → useFilms (films, refreshFilms)
 *   - react-router-dom
 */
import './film-management.css';

>>>>>>> master
export { default as AddFilmPage } from './AddFilmPage';
export { default as EditFilmPage } from './EditFilmPage';
export { default as DeleteFilmButton } from './DeleteFilmButton';
