import { render } from '../render.js';
import FilmsView from '../view/films-view.js';
import FilmsListView from '../view/films-list-view.js';
import FilmsListContainerView from '../view/films-list-container-view.js';
import FilmCardView from '../view/film-card-view.js';
import FilmDetailsView from '../view/film-details-view.js';
import ShowMoreButtonView from '../view/show-more-button-view.js';

export default class FilmsPresenter {
  #filmsComponent = new FilmsView();
  #filmsListComponent = new FilmsListView();
  #filmsListContainerComponent = new FilmsListContainerView();
  #showMoreButtonComponent = new ShowMoreButtonView();
  #filmDetailsComponent = null;

  #container = null;
  #filmsModel = null;
  #commentsModel = null;

  #films = [];

  init = (container, filmsModel, commentsModel) => {
    this.#container = container;
    this.#filmsModel = filmsModel;
    this.#commentsModel = commentsModel;

    this.#films = [...this.#filmsModel.films];

    render(this.#filmsComponent, this.#container);
    render(this.#filmsListComponent, this.#filmsComponent.element);
    render(this.#filmsListContainerComponent, this.#filmsListComponent.element);

    this.#films.forEach((film) => this.#renderFilm(film, this.#filmsListContainerComponent.element));

    render(this.#showMoreButtonComponent, this.#filmsListComponent.element);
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
}
