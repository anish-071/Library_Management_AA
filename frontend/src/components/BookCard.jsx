import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import './BookCard.css';

const BookCard = ({ book, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <motion.div 
      className="book-card glass"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0,0,0,0.4)" }}
      onClick={() => onClick && onClick(book)}
      style={{ cursor: 'pointer' }}
    >
      <div className="book-image-container">
        <img src={book.image} alt={book.title} className="book-image" />
        <button 
          className={`favorite-btn glass ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(book);
          }}
        >
          <Heart 
            fill={isFavorite ? "#ec4899" : "transparent"} 
            color={isFavorite ? "#ec4899" : "white"} 
            size={20}
          />
        </button>
      </div>
      
      <div className="book-content">
        <span className="book-category">{book.category}</span>
        <h3 className="book-title" title={book.title}>{book.title}</h3>
        <p className="book-author">by {book.author}</p>
      </div>
    </motion.div>
  );
};

export default BookCard;
