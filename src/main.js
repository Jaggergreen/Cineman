import { render } from './framework/render.js';
import HeaderProfileView from './view/header-profile-view.js';
import FooterStatisticsView from './view/footer-statistics-view.js';
import FilmsFilterView from './view/films-filter-view.js';
import FilmsSortView from './view/films-sort-view.js';
import FilmsPresenter from './presenter/films-presenter.js';
import FilmsModel from './model/films-model.js';
import CommentsModel from './model/comments-model.js';
import { generateFiltersInfo } from './mock/filter.js';

const bodyElement = document.querySelector('body');
const siteHeaderElement = bodyElement.querySelector('.header');
const siteMainElement = bodyElement.querySelector('.main');
const footerStatisticsElement = bodyElement.querySelector('.footer__statistics');

const filmsModel = new FilmsModel();
const commentsModel = new CommentsModel(filmsModel);

const filmsPresenter = new FilmsPresenter(siteMainElement, filmsModel, commentsModel);
const filtersInfo = generateFiltersInfo(filmsModel.films);

render(new HeaderProfileView(filtersInfo.history), siteHeaderElement);
render(new FooterStatisticsView(filmsModel.films.length), footerStatisticsElement);
render(new FilmsFilterView(filtersInfo), siteMainElement);
render(new FilmsSortView(), siteMainElement);

filmsPresenter.init();
