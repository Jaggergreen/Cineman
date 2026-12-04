import { render } from '../render.js';
import FilmsView from '../view/films-view.js';
import FilmsListView from '../view/films-list-view.js';
import FilmsListContainerView from '../view/films-list-container-view.js';
import FilmCardView from '../view/film-card-view.js';
import FilmDetailsView from '../view/film-details-view.js';
import ShowMoreButtonView from '../view/show-more-button-view.js';

const FILMS_COUNT = 5;

export default class FilmsPresenter {
  filmsComponent = new FilmsView();
  filmsListComponent = new FilmsListView();
  filmsListContainerComponent = new FilmsListContainerView();
  showMoreButtonComponent = new ShowMoreButtonView();

  init = (container) => {
    this.container = container;

    render(this.filmsComponent, this.container);
    render(this.filmsListComponent, this.filmsComponent.getElement());
    render(this.filmsListContainerComponent, this.filmsListComponent.getElement());

    for (let i = 0; i < FILMS_COUNT; i++) {
      render(new FilmCardView(), this.filmsListContainerComponent.getElement());
    }

    render(this.showMoreButtonComponent, this.filmsListComponent.getElement());

    render(new FilmDetailsView(), this.container.parentElement);
  };
}
