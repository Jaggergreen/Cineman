import { render } from '../render.js';
import { FILMS_COUNT_PER_GROUP } from '../mock/const.js';
import FilmsView from '../view/films-view.js';
import FilmsListView from '../view/films-list-view.js';
import FilmsListContainerView from '../view/films-list-container-view.js';
import FilmsListEmptyView from '../view/films-list-empty-view.js';
import FilmCardView from '../view/film-card-view.js';
import FilmDetailsView from '../view/film-details-view.js';
import ShowMoreButtonView from '../view/show-more-button-view.js';

export default class FilmsPresenter {
  #filmsComponent = new FilmsView();
  #filmsListComponent = new FilmsListView();
  #filmsListContainerComponent = new FilmsListContainerView();
  #filmsListEmptyComponent = new FilmsListEmptyView();
  #showMoreButtonComponent = new ShowMoreButtonView();
  #filmDetailsComponent = null;

  #container = null;
  #filmsModel = null;
  #commentsModel = null;

  #films = [];
  #filmsCount = FILMS_COUNT_PER_GROUP;

  constructor(container, filmsModel, commentsModel) {
    this.#container = container;
    this.#filmsModel = filmsModel;
    this.#commentsModel = commentsModel;
  }

  init = () => {
    this.#films = [...this.#filmsModel.films];

    this.#renderFilmsGroup();
  };

  #renderFilm(film, container) {
    const filmCardComponent = new FilmCardView(film);

    const filmDetailsLinkElement = filmCardComponent.element.querySelector('a');

    filmDetailsLinkElement.addEventListener('click', () => {
      this.#openFilmDetails(film);
      document.addEventListener('keydown', this.#onEscKeyPress);
    });

    render(filmCardComponent, container);
  }

  #renderFilmDetails(film) {
    this.#commentsModel.comments = film;
    const comments = this.#commentsModel.comments;
    this.#filmDetailsComponent = new FilmDetailsView(film, comments);

    render(this.#filmDetailsComponent, this.#container.parentElement);

    const closeButtonFilmDetailsElement = this.#filmDetailsComponent.element.querySelector('.film-details__close-btn');

    closeButtonFilmDetailsElement.addEventListener('click', () => {
      this.#closeFilmDetails();
      document.removeEventListener('keydown', this.#onEscKeyPress);
    });
  }

  #openFilmDetails(film) {
    this.#renderFilmDetails(film);
    document.body.classList.add('hide-overflow');
  }

  #closeFilmDetails() {
    this.#filmDetailsComponent.element.remove();
    this.#filmDetailsComponent = null;
    document.body.classList.remove('hide-overflow');
  }

  #onEscKeyPress = (evt) => {
    if (evt.key === 'Esc' || evt.key === 'Escape') {
      evt.preventDefault();
      this.#closeFilmDetails();
      document.removeEventListener('keydown', this.#onEscKeyPress);
    }
  };

  #onShowMoreButtonClick = () => {
    this.#films
      .slice(this.#filmsCount, this.#filmsCount + FILMS_COUNT_PER_GROUP)
      .forEach((film) => this.#renderFilm(film, this.#filmsListContainerComponent.element));

    this.#filmsCount += FILMS_COUNT_PER_GROUP;

    if (this.#filmsCount >= this.#films.length) {
      this.#showMoreButtonComponent.element.remove();
    }
  };

  #renderFilmsGroup() {
    render(this.#filmsComponent, this.#container);

    if (this.#films.length === 0) {
      render(this.#filmsListEmptyComponent, this.#filmsComponent.element);
      return;
    }

    render(this.#filmsListComponent, this.#filmsComponent.element);
    render(this.#filmsListContainerComponent, this.#filmsListComponent.element);

    this.#films
      .slice(0, this.#filmsCount)
      .forEach((film) => this.#renderFilm(film, this.#filmsListContainerComponent.element));

    if (this.#films.length > FILMS_COUNT_PER_GROUP) {
      render(this.#showMoreButtonComponent, this.#filmsListComponent.element);

      this.#showMoreButtonComponent.element.addEventListener('click', this.#onShowMoreButtonClick);
    }
  }
}
