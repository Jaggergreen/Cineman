import {
  FILMS_COUNT,
  MAX_COMMENTS_PER_FILM,
} from './const.js';

import dayjs from 'dayjs';
import { getRandomInt } from '../utils/common.js';
import { generateFilmInfo } from './film-info.js';

const generateFilms = () => {
  const films = Array.from({length: FILMS_COUNT}, generateFilmInfo);

  let totalCommentsCount = 0;

  return films.map((film, index) => {
    const hasComments = getRandomInt(0, 1);

    const filmCommentsCount = (hasComments) ? getRandomInt(1, MAX_COMMENTS_PER_FILM) : 0;

    totalCommentsCount += filmCommentsCount;

    const alreadyWatched = Boolean(getRandomInt());

    return {
      id: String(index + 1),
      filmInfo: film,
      comments:
        (hasComments)
          ? Array.from({length: filmCommentsCount}, (_value, commentIndex) => String(totalCommentsCount - commentIndex))
          : [],
      userDetails: {
        watchlist: Boolean(getRandomInt()),
        alreadyWatched,
        watchingDate: (alreadyWatched) ? dayjs() : null,
        favorite: Boolean(getRandomInt()),
      },
    };
  });
};

export { generateFilms };
