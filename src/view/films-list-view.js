import AbstractView from '../framework/view/abstract-view.js';
import { createFilmsListTitleTemplate } from './template/films-list-title-template.js';

const createFilmsListTemplate = () => `
  <section class="films-list">

    ${createFilmsListTitleTemplate()}

  </section>
`;

export default class FilmsListView extends AbstractView {
  get template() {
    return createFilmsListTemplate();
  }
}
