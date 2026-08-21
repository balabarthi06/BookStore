import { bookService } from '../services/bookService.js';
import { validateBook } from '../validators/bookValidator.js';
import { successResponse, errorResponse } from '../utils/response.js';

export const getBooks = async (req, res, next) => {
  try {
    const { page, limit, search, category, minPrice, maxPrice, sort, order } = req.query;
    const result = await bookService.getBooks({
      page: page ? Number(page) : 1,
      limit: limit ? Number(limit) : 12,
      search,
      category,
      minPrice,
      maxPrice,
      sort,
      order,
    });
    return successResponse(res, 'Books fetched successfully', result);
  } catch (err) {
    next(err);
  }
};

export const getBookById = async (req, res, next) => {
  try {
    const book = await bookService.getBookById(req.params.id);
    return successResponse(res, 'Book details fetched successfully', book);
  } catch (err) {
    next(err);
  }
};

export const createBook = async (req, res, next) => {
  try {
    const { isValid, errors } = validateBook(req.body);
    if (!isValid) {
      return errorResponse(res, 'Validation failed', 400, errors);
    }

    const newBook = await bookService.createBook(req.body);
    return successResponse(res, 'Book created successfully', newBook, 201);
  } catch (err) {
    next(err);
  }
};

export const updateBook = async (req, res, next) => {
  try {
    const { isValid, errors } = validateBook(req.body);
    if (!isValid) {
      return errorResponse(res, 'Validation failed', 400, errors);
    }

    const updatedBook = await bookService.updateBook(req.params.id, req.body);
    return successResponse(res, 'Book updated successfully', updatedBook);
  } catch (err) {
    next(err);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    await bookService.deleteBook(req.params.id);
    return successResponse(res, 'Book deleted successfully');
  } catch (err) {
    next(err);
  }
};
