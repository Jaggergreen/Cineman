import {
  ReleaseYears,
  actors as authors,
  descriptions as comments,
  emotions,
} from './const.js';

import { getRandomArrayElement } from '../utils/common.js';
import { getRandomDateByYears } from '../utils/film.js';

const generateComment = () => ({
  author: getRandomArrayElement(authors),
  comment: getRandomArrayElement(comments),
  date: getRandomDateByYears(ReleaseYears.START, ReleaseYears.END),
  emotion: getRandomArrayElement(emotions),
});

const getCommentCount = (films) => films.reduce((count, film) => count + film.comments.length, 0);

const generateComments = (films) => {
  const commentCount = getCommentCount(films);

  return Array.from({length: commentCount}, (_value, index) => {
    const commentItem = generateComment();

    return {
      id: String(index + 1),
      ...commentItem,
    };
  });
};

export { generateComments };
