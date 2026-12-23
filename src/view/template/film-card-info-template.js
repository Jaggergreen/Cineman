import { MAX_DESCRIPTION_LENGTH } from '../../mock/const.js';
import { formateDateToYear } from '../../utils/film.js';

const cutDescription = (description) =>
  description.length > MAX_DESCRIPTION_LENGTH
    ? `${description.slice(0, MAX_DESCRIPTION_LENGTH)}(...)`
    : `${description}`;

export const createFilmCardInfoTemplate = (
  {
    filmInfo: {
      title,
      totalRating,
      runtime,
      genre,
      poster,
      description,
      release},
    comments}) =>
  `
    <a class="film-card__link">
      <h3 class="film-card__title">${title}</h3>
      <p class="film-card__rating">${totalRating}</p>
      <p class="film-card__info">
        <span class="film-card__year">${formateDateToYear(release.date)}</span>
        <span class="film-card__duration">${runtime}</span>
        <span class="film-card__genre">${genre[0]}</span>
      </p>
      <img src="./${poster}" alt="" class="film-card__poster">
      <p class="film-card__description">${cutDescription(description)}</p>
      <span class="film-card__comments">${comments.length} comments</span>
    </a>
  `;
