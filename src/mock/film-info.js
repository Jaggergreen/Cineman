import {
  titles,
  writers,
  ageRatings,
  posters,
  actors,
  descriptions,
  directors,
  genres,
  countries,
  Rating,
  Runtime,
  ReleaseYears,
} from './const.js';

import {
  getRandomArrayElement,
  getRandomInt,
  getRandomFloat,
  getRandomElements,
  getRandomString,
  getRandomDateByYears,
  formateMinutesToTime,
} from '../utils.js';

const getRating = () => getRandomFloat(Rating.MIN, Rating.MAX, 1);

const getRuntime = () => getRandomInt(Runtime.MIN, Runtime.MAX);

const getGenres = () => Array.from(getRandomElements(genres));

const generateFilmInfo = () => ({
  title: getRandomArrayElement(titles),
  alternativeTitle: getRandomArrayElement(titles),
  totalRating: getRating(),
  poster: `images/posters/${getRandomArrayElement(posters)}`,
  ageRating: getRandomArrayElement(ageRatings),
  director: getRandomArrayElement(directors),
  writers: getRandomElements(writers, 1, 3),
  actors: getRandomElements(actors, 1, 4),
  release: {
    date: getRandomDateByYears(ReleaseYears.START, ReleaseYears.END),
    releaseCountry: getRandomArrayElement(countries),
  },
  runtime: formateMinutesToTime(getRuntime()),
  genre: getGenres(),
  description: getRandomString(descriptions),
});

export { generateFilmInfo };
