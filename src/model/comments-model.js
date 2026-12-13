import { generateComments } from '../mock/comment.js';

export default class CommentsModel {
  #filmsModel = null;
  #comments = [];
  #allComments = [];

  constructor (filmsModel) {
    this.#filmsModel = filmsModel;
    this.#generateAllComments();
  }

  #generateAllComments () {
    this.#allComments = generateComments(this.#filmsModel.films);
  }

  get comments() {
    return this.#comments;
  }

  set comments(film) {
    this.#comments = film.comments.map((commentId) => this.#allComments.find((comment) => comment.id === commentId));
  }
}
