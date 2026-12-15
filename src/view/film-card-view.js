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
  #film = null;
  #element = null;

  constructor(film) {
    this.#film = film;
  }

  get template() {
    return createFilmCardTemplate(this.#film);
  }

  get element() {
    if (!this.#element) {
      this.#element = createElement(this.template);
    }

    return this.#element;
  }

  removeElemnet() {
    this.#element = null;
  }
}
