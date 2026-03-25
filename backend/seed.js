import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Book from './models/Book.js';
import Favorite from './models/Favorite.js';
import books from './data/books.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Favorite.deleteMany();
    await Book.deleteMany();
    await User.deleteMany();

    await Book.insertMany(books);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
