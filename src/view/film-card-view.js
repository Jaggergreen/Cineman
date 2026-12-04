import { createElement } from '../render.js';
import { createFilmCardInfoTemplate } from './template/film-card-info-template.js';
import { createFilmCardControlsTemplate } from './template/film-card-controls-template.js';

const createFilmCardTemplate = () => `
  <article class="film-card">

    ${createFilmCardInfoTemplate()}

    ${createFilmCardControlsTemplate()}

  </article>
`;

export default class FilmCardView {
  getTemplate() {
    return createFilmCardTemplate();
  }

  getElement() {
    return createElement(this.getTemplate());
  }

  removeElemnet() {
    this.element = null;
  }
}
