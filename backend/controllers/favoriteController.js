import Favorite from '../models/Favorite.js';

export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).populate('book');
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving favorites' });
  }
};

export const addFavorite = async (req, res) => {
  const { bookId } = req.body;

  try {
    const alreadyFavorited = await Favorite.findOne({
      user: req.user._id,
      book: bookId,
    });

    if (alreadyFavorited) {
      return res.status(400).json({ message: 'Book already in favorites' });
    }

    const favorite = new Favorite({
      user: req.user._id,
      book: bookId,
    });

    const createdFavorite = await favorite.save();
    // Populate book info to return
    const populatedFav = await Favorite.findById(createdFavorite._id).populate('book');
    res.status(201).json(populatedFav);
  } catch (error) {
    res.status(500).json({ message: 'Server error adding to favorites' });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findById(req.params.id);

    if (favorite && favorite.user.toString() === req.user._id.toString()) {
      await favorite.deleteOne();
      res.json({ message: 'Favorite removed' });
    } else {
      res.status(404).json({ message: 'Favorite not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error removing favorite', error: error.message });
  }
};
