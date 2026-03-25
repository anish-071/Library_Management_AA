import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, CreditCard, Key } from 'lucide-react';
import './PaymentModal.css';

const PaymentModal = ({ book, onClose }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentCode, setPaymentCode] = useState(null);
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Generate a random price between 10 and 50 if the book object doesn't have one
  const price = book.price || (Math.random() * 40 + 10).toFixed(2);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate payment processing time
    setTimeout(() => {
      // Generate a random 12-character alphanumeric payment code
      const code = Math.random().toString(36).substring(2, 14).toUpperCase();
      setPaymentCode(code);
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="modal-overlay">
        <motion.div 
          className="payment-modal glass"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
        >
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
          
          <div className="modal-header">
            <h2>Purchase Book</h2>
          </div>

          <div className="modal-content">
            <div className="book-summary">
              <img src={book.image} alt={book.title} className="summary-image" />
              <div className="summary-details">
                <h3>{book.title}</h3>
                <p>by {book.author}</p>
                <div className="price-tag">${price}</div>
              </div>
            </div>

            <div className="about-section">
              <h4>About this Book</h4>
              <p className={`book-description ${showFullDesc ? 'expanded' : ''}`}>
                {book.description || "A wonderful and timeless piece of literature that you are about to purchase and enjoy."}
              </p>
              {(book.description?.length > 100 || !book.description) && (
                <button 
                  className="read-more-btn" 
                  onClick={() => setShowFullDesc(!showFullDesc)}
                >
                  {showFullDesc ? 'Read Less' : 'Read a few lines...'}
                </button>
              )}
            </div>

            {!paymentCode ? (
              <div className="payment-details">
                <h4>Payment Details</h4>
                <div className="card-input dummy-input">
                  <CreditCard className="input-icon" size={20} />
                  <span>•••• •••• •••• 4242</span>
                </div>
                
                <button 
                  className="pay-btn primary-btn" 
                  onClick={handlePayment}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="loader-small"></span>
                  ) : (
                    `Pay $${price}`
                  )}
                </button>
              </div>
            ) : (
              <motion.div 
                className="payment-success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle color="#10b981" size={60} />
                <h3>Payment Successful!</h3>
                <p>Your access code for <strong>{book.title}</strong> has been generated.</p>
                
                <div className="code-display">
                  <Key size={20} className="code-icon" />
                  <span className="code-text">{paymentCode}</span>
                </div>
                
                <button className="continue-btn primary-btn" onClick={onClose}>
                  Continue Reading
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PaymentModal;
