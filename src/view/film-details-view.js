import { createElement } from '../render.js';
import { createFilmDetailsInfoTemplate } from './template/film-details-info-template.js';
import { createFilmDetailsControlsTemplate } from './template/film-details-controls-template.js';
import { createFilmDetailsCommentsTemplate } from './template/film-details-comments-template.js';
import { createFilmDetailsNewCommentTemplate } from './template/film-details-new-comment-template.js';

const createFilmDetailsTemplate = (film, comments) => `
  <section class="film-details">
    <form class="film-details__inner" action="" method="get">
      <div class="film-details__top-container">
        <div class="film-details__close">
          <button class="film-details__close-btn" type="button">close</button>
        </div>

        ${createFilmDetailsInfoTemplate(film)}

        ${createFilmDetailsControlsTemplate()}

      </div>

      <div class="film-details__bottom-container">
        <section class="film-details__comments-wrap">
          <h3 class="film-details__comments-title">Comments <span class="film-details__comments-count">${comments.length}</span></h3>

          ${createFilmDetailsCommentsTemplate(comments)}

          ${createFilmDetailsNewCommentTemplate()}

        </section>
      </div>
    </form>
  </section>
`;

export default class FilmDetailsView {
  constructor (film, comments) {
    this.film = film;
    this.comments = comments;
  }

  getTemplate() {
    return createFilmDetailsTemplate(this.film, this.comments);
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
