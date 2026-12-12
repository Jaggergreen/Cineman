import { createElement } from '../render.js';
import { createFilmCardInfoTemplate } from './template/film-card-info-template.js';
import { createFilmCardControlsTemplate } from './template/film-card-controls-template.js';

const createFilmCardTemplate = (film) => `
  <article class="film-card">

    ${createFilmCardInfoTemplate(film)}

    ${createFilmCardControlsTemplate()}

  </article>
`;

export default class FilmCardView {
  constructor(film) {
    this.film = film;
  }

  getTemplate() {
    return createFilmCardTemplate(this.film);
  }

  getElement() {
    return createElement(this.getTemplate());
  }

  removeElemnet() {
    this.element = null;
  }
}
