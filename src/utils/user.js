import { UserProfileRank } from '../mock/const.js';
import { UserProfileTitle } from '../mock/const.js';

const getProfileRank = (filmsWatched) => {
  if (filmsWatched && filmsWatched >= UserProfileRank.NOVICE && filmsWatched < UserProfileRank.FAN) {
    return UserProfileTitle.NOVICE;
  }

  if (filmsWatched && filmsWatched >= UserProfileRank.FAN && filmsWatched < UserProfileRank.MOVIE_BUFF) {
    return UserProfileTitle.FAN;
  }

  if (filmsWatched && filmsWatched >= UserProfileRank.MOVIE_BUFF) {
    return UserProfileTitle.MOVIE_BUFF;
  }

  return null;
};

export { getProfileRank };
