import { createElement } from '../render.js';
import { createFilmsListTitleTemplate } from './template/films-list-title-template.js';

const createFilmsListTemplate = () => `
  <section class="films-list">

    ${createFilmsListTitleTemplate()}

  </section>
`;

export default class FilmsListView {
  #element = null;

  get template() {
    return createFilmsListTemplate();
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
