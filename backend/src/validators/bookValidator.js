export const validateBook = (data) => {
  const errors = {};

  if (!data.title || typeof data.title !== 'string' || !data.title.trim()) {
    errors.title = 'Book title is required.';
  }

  if (!data.author || typeof data.author !== 'string' || !data.author.trim()) {
    errors.author = 'Author name is required.';
  }

  if (!data.category_id && !data.category) {
    errors.category_id = 'Category is required.';
  }

  if (data.price === undefined || isNaN(Number(data.price)) || Number(data.price) <= 0) {
    errors.price = 'Price must be a positive number greater than 0.';
  }

  if (data.stock === undefined || isNaN(Number(data.stock)) || Number(data.stock) < 0) {
    errors.stock = 'Stock must be a non-negative number (0 or greater).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
