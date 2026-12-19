import { formateDateToHumanDate } from '../../utils/film.js';

const changeGenresTitleDisplay = (genre) => genre.length > 1 ? 'Genres' : 'Genre';

const createGenreTemplate = (genre) => `
  <span class="film-details__genre">${genre}</span>
`;

const namesFormatDisplay = (names) => names.length > 1 ? names.join(', ') : names;

export const createFilmDetailsInfoTemplate = (
  {
    filmInfo:
    {
      title,
      totalRating,
      runtime,
      genre,
      poster,
      description,
      actors,
      writers,
      director,
      ageRating,
      alternativeTitle,
      release,
    }
  }) => `
  <div class="film-details__info-wrap">
    <div class="film-details__poster">
      <img class="film-details__poster-img" src="./${poster}" alt="${title}">

      <p class="film-details__age">${ageRating}+</p>
    </div>

    <div class="film-details__info">
      <div class="film-details__info-head">
        <div class="film-details__title-wrap">
          <h3 class="film-details__title">${title}</h3>
          <p class="film-details__title-original">Original: ${alternativeTitle}</p>
        </div>

        <div class="film-details__rating">
          <p class="film-details__total-rating">${totalRating}</p>
        </div>
      </div>

      <table class="film-details__table">
        <tr class="film-details__row">
          <td class="film-details__term">Director</td>
          <td class="film-details__cell">${director}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">Writers</td>
          <td class="film-details__cell">${namesFormatDisplay(writers)}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">Actors</td>
          <td class="film-details__cell">${namesFormatDisplay(actors)}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">Release Date</td>
          <td class="film-details__cell">${formateDateToHumanDate(release.date)}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">Runtime</td>
          <td class="film-details__cell">${runtime}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">Country</td>
          <td class="film-details__cell">${release.releaseCountry}</td>
        </tr>
        <tr class="film-details__row">
          <td class="film-details__term">${changeGenresTitleDisplay(genre)}</td>
          <td class="film-details__cell">
            ${genre.map(createGenreTemplate).join('')}
          </td>
        </tr>
      </table>

      <p class="film-details__film-description">${description}</p>
    </div>
  </div>
`;
