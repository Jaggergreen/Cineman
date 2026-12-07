import { getRandomArrayElement, getRandomInt, getRandomFloat, getRandomElements, getRandomString } from '../utils.js';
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
} from './const.js';

const getRating = () => getRandomFloat(4, 10, 1);

const getRuntime = () => {
  const runtime = getRandomInt(15, 140);

  return runtime > 59 ? `${Math.floor(runtime / 60)}h ${runtime % 60}m` : `${runtime}m`;
};

const getGenres = () => Array.from(getRandomElements(genres)).join(', ');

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
    date: '2019-05-11T00:00:00.000Z',
    releaseCountry: getRandomArrayElement(countries),
  },
  runtime: getRuntime(),
  genre: getGenres(),
  description: getRandomString(descriptions),
});

export { generateFilmInfo };
