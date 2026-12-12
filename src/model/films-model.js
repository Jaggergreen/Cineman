import { generateFilms } from '../mock/films.js';

export default class FilmsModel {
  films = generateFilms();

  getFilms = () => this.films;
}
