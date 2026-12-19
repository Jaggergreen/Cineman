//Модуль со специальными вспомогательными функциями для фильмов

import dayjs from 'dayjs';
import { MINUTES_IN_HOUR } from '../mock/const.js';

//
// Функция форматирования времени в минутах во время в часах и минутах
//

const formateMinutesToTime = (minutes) =>
  minutes < MINUTES_IN_HOUR
    ? `${minutes}m`
    : `${Math.floor(minutes / MINUTES_IN_HOUR)}h ${minutes % MINUTES_IN_HOUR}m`;

//
// Функция возвращающая случайную дату из диапазона лет
//

const getRandomDateByYears = (startYear, endYear) => {
  const start = dayjs().year(startYear).startOf('year').valueOf();
  const end = dayjs().year(endYear).endOf('year').valueOf();

  const randomTimestamp = Math.floor(Math.random() * (end - start + 1)) + start;

  return dayjs(randomTimestamp);
};

//
// Функция форматирования даты, полученной через dayjs, в человеческую дату
//

const formateDateToHumanDate = (date) => dayjs(date).format('DD MMMM YYYY');

//
// Функция форматирования даты в дату со временем
//

const formateDateToDateWithTime = (date) => dayjs(date).format('YYYY/MM/DD HH:mm');

//
// Функция форматирования даты в год
//

const formateDateToYear = (date) => dayjs(date).get('year');

export {
  formateMinutesToTime,
  getRandomDateByYears,
  formateDateToHumanDate,
  formateDateToDateWithTime,
  formateDateToYear,
};
