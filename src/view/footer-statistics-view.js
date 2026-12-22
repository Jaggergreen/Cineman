import AbstractView from '../framework/view/abstract-view.js';

const createFooterStatisticsTemplate = (allFilmsCount) =>
  allFilmsCount === 1
    ? `<p>${allFilmsCount} movie inside</p>`
    : `<p>${allFilmsCount} movies inside</p>`;

export default class FooterStatisticsView extends AbstractView {
  #allFilmsCount = null;

  constructor(allFilmsCount) {
    super();
    this.#allFilmsCount = allFilmsCount;
  }

  get template() {
    return createFooterStatisticsTemplate(this.#allFilmsCount);
  }
}
