const generateFiltersInfo = (films) => ({
  watchlist: films.reduce((sum, film) => sum + (film.userDetails.watchlist ? 1 : 0), 0),
  history: films.reduce((sum, film) => sum + (film.userDetails.alreadyWatched ? 1 : 0), 0),
  favorites: films.reduce((sum, film) => sum + (film.userDetails.favorite ? 1 : 0), 0),
});

export { generateFiltersInfo };
