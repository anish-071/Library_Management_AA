import Book from '../models/Book.js';

export const getBooks = async (req, res) => {
  try {
    const books = await Book.find({});
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving books' });
  }
};

export const createBook = async (req, res) => {
  const { title, author, category, image, description } = req.body;

  try {
    const book = new Book({
      title,
      author,
      category,
      image,
      description,
    });

    const createdBook = await book.save();
    res.status(201).json(createdBook);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating book' });
  }
};
