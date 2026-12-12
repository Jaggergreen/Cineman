import { generateComments } from '../mock/comment.js';

export default class CommentsModel {
  constructor (filmsModel) {
    this.filmsModel = filmsModel;
    this.generateAllComments();
  }

  generateAllComments () {
    this.allComments = generateComments(this.filmsModel.getFilms());
  }

  getComments = (film) => {
    this.comments = film.comments.map((commentId) => this.allComments.find((comment) => comment.id === commentId));

    return this.comments;
  };
}
