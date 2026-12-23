//Модуль с общими вспомогательными функциями

//
//Функция получения случайного положительного целого числа из заданного диапазона
//
const getRandomInt = (min = 0, max = 1) => {
  if (typeof min !== 'number' || typeof max !== 'number') {
    throw new Error('Параметры должны быть числами');
  }

  const lower = Math.ceil(Math.min(Math.abs(min), Math.abs(max)));
  const upper = Math.floor(Math.max(Math.abs(min), Math.abs(max)));
  const result = Math.random() * (upper - lower + 1) + lower;

  return Math.floor(result);
};

//
//Функция получения случайного положительного дробного числа из заданного диапазона с заданным количеством знаков после запятой
//
const getRandomFloat = (min = 0, max = 1, decimals = 1) => {
  if (typeof min !== 'number' || typeof max !== 'number') {
    throw new Error('Параметры должны быть числами');
  }

  const lower = Math.min(Math.abs(min), Math.abs(max));
  const upper = Math.max(Math.abs(min), Math.abs(max));
  const result = Math.random() * (upper - lower) + lower;

  return parseFloat(result.toFixed(decimals));
};

//
// Функция получения случайного элемента из массива значений
//
const getRandomArrayElement = (array) => array[getRandomInt(0, array.length - 1)];

//
// Функция по выбору рандомного числа значений массива
//

const getRandomElements = (array, min = 1, max = 2) => {
  const count = getRandomInt(min, max);

  return [...array].sort(() => 0.5 - Math.random()).slice(0, count);
};

//
// Функция по соединению рандомных элементов массива в одну строку
//

const getRandomString = (array, min = 1, max = 5) => {
  const count = getRandomInt(min, max);

  return [...array].sort(() => 0.5 - Math.random()).slice(0, count).join(' ');
};

export {
  getRandomInt,
  getRandomFloat,
  getRandomArrayElement,
  getRandomElements,
  getRandomString,
};
