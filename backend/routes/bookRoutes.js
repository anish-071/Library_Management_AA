import express from 'express';
import { getBooks, createBook } from '../controllers/bookController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getBooks)
  .post(protect, createBook);

export default router;
