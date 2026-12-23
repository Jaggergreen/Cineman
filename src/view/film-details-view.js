import AbstractView from '../framework/view/abstract-view.js';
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

export default class FilmDetailsView extends AbstractView {
  #film = null;
  #comments = null;

  constructor (film, comments) {
    super();
    this.#film = film;
    this.#comments = comments;
  }

  get template() {
    return createFilmDetailsTemplate(this.#film, this.#comments);
  }

  setCloseBtnClickHandler = (callback) => {
    this._callback.click = callback;

    this.element.querySelector('.film-details__close-btn').addEventListener('click', this.#closeBtnClickHandler);
  };

  #closeBtnClickHandler = () => {
    this._callback.click();
  };
}
