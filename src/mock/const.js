import { getRandomInt } from '../utils/common.js';

const FILMS_COUNT = getRandomInt(1, 40);
const FILMS_COUNT_PER_GROUP = 5;
const MAX_COMMENTS_PER_FILM = 4;
const MINUTES_IN_HOUR = 60;
const MAX_DESCRIPTION_LENGTH = 139;

const UserProfileRank = {
  NOVICE: 1,
  FAN: 11,
  MOVIE_BUFF: 21,
};

const UserProfileTitle = {
  NOVICE: 'Novice',
  FAN: 'Fan',
  MOVIE_BUFF: 'Movie Buff',
};

const Rating = {
  MIN: 4,
  MAX: 10,
};

const Runtime = {
  MIN: 15,
  MAX: 140,
};

const ReleaseYears = {
  START: 1917,
  END: 2025,
};

const titles = [
  'A Little Pony Without The Carpet',
  'The Dance of Life',
  'Sagebrush Trail',
  'The Man with the Golden Arm',
  'Santa Claus Conquers the Martians',
  'Popeye the Sailor Meets Sindbad the Sailor',
  'The Great Flamarion',
  'Made for Each Other'
];

const posters = [
  'the-man-with-the-golden-arm.jpg',
  'the-great-flamarion.jpg',
  'the-dance-of-life.jpg',
  'santa-claus-conquers-the-martians.jpg',
  'sagebrush-trail.jpg',
  'popeye-meets-sinbad.png',
  'made-for-each-other.png'
];

const ageRatings = [0, 8, 12, 16, 18, 21];

const directors = [
  'Tom Ford',
  'Alfred Hitchcock',
  'Stanley Kubrick',
  'Francis Ford Coppola',
  'Martin Scorsese',
  'Steven Spielberg',
  'Christopher Nolan',
  'Quentin Tarantino'
];

const writers = [
  'Scott Alexander',
  'Mike Binder',
  'Takeshi Kitano',
  'Mark Heyman',
  'Peter Landesman',
  'John Ridley',
  'Danny Strong',
  'Melissa Rosenberg',
  'Angela Robinson'
];

const actors = [
  'Tom Hardy',
  'Christian Bale',
  'Gerard Butler',
  'Robert Pattinson',
  'James McAvoy',
  'Liam Neeson',
  'Keira Knightley',
  'Kate Winslet',
  'Ewan McGregor',
  'Charlie Hunnam'
];

const countries = [
  'Finland',
  'USA',
  'England',
  'France',
  'Germany',
  'Spain'
];

const genres = [
  'Action',
  'Adventure',
  'Drama',
  'Comedy',
  'Fantasy',
  'Horror'
];

const descriptions = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Cras aliquet varius magna, non porta ligula feugiat eget.',
  'Fusce tristique felis at fermentum pharetra.',
  'Aliquam id orci ut lectus varius viverra.',
  'Nullam nunc ex, convallis sed finibus eget, sollicitudin eget ante.',
  'Phasellus eros mauris, condimentum sed nibh vitae, sodales efficitur ipsum.',
  'Sed blandit, eros vel aliquam faucibus, purus ex euismod diam, eu luctus nunc ante ut dui.',
  'Sed sed nisi sed augue convallis suscipit in sed felis.',
  'Aliquam erat volutpat.',
  'Nunc fermentum tortor ac porta dapibus.',
  'In rutrum ac purus sit amet tempus.'
];

const emotions = ['smile', 'sleeping', 'puke', 'angry'];

export {
  FILMS_COUNT,
  FILMS_COUNT_PER_GROUP,
  MAX_COMMENTS_PER_FILM,
  MINUTES_IN_HOUR,
  MAX_DESCRIPTION_LENGTH,
  UserProfileRank,
  UserProfileTitle,
  Rating,
  Runtime,
  ReleaseYears,
  titles,
  writers,
  ageRatings,
  posters,
  actors,
  descriptions,
  directors,
  genres,
  countries,
  emotions,
};
