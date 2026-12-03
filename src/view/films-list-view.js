import { createElement } from '../render.js';
import { createFilmsListTitleTemplate } from './template/films-list-title-template.js';

const createFilmsListTemplate = () => `
  <section class="films-list">

    ${createFilmsListTitleTemplate()}

  </section>
`;

export default class FilmsListView {
  getTemplate() {
    return createFilmsListTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }

    return this.element;
  }

  removeElemnet() {
    this.element = null;
  }
}
