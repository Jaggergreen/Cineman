import AbstractView from '../framework/view/abstract-view.js';
import { getProfileRank } from '../utils/user.js';

const createHeaderProfileTemplate = (filmsWatched) => {
  const profileRank = getProfileRank(filmsWatched);

  if (profileRank === null) {
    return `
    <section class="header__profile profile"></section>
  `;
  }

  return `
    <section class="header__profile profile">
      <p class="profile__rating">${profileRank}</p>
      <img class="profile__avatar" src="images/bitmap@2x.png" alt="Avatar" width="35" height="35">
    </section>
  `;
};

export default class HeaderProfileView extends AbstractView {
  #watchlistCount = null;

  constructor(watchlistCount) {
    super();
    this.#watchlistCount = watchlistCount;
  }

  get template() {
    return createHeaderProfileTemplate(this.#watchlistCount);
  }
}
