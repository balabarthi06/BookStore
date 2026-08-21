import { bookModel } from '../models/bookModel.js';

export const bookService = {
  async getBooks(queryParams) {
    return bookModel.findFiltered(queryParams);
  },

  async getBookById(id) {
    const book = await bookModel.findById(id);
    if (!book) {
      const err = new Error('Book not found.');
      err.statusCode = 404;
      throw err;
    }
    return book;
  },

  async createBook(bookData) {
    return bookModel.create(bookData);
  },

  async updateBook(id, bookData) {
    await this.getBookById(id);
    return bookModel.update(id, bookData);
  },

  async deleteBook(id) {
    await this.getBookById(id);
    return bookModel.delete(id);
  },
};
