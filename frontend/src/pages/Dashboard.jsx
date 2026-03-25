import { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';
import PaymentModal from '../components/PaymentModal';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const { user } = useAuth();

  const categories = ['All', 'Fiction', 'Science', 'Technology', 'History'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = {
          headers: { Authorization: `Bearer ${user.token}` }
        };

        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const [booksRes, favsRes] = await Promise.all([
          axios.get(`${API_URL}/books`),
          axios.get(`${API_URL}/favorites`, config)
        ]);

        setBooks(booksRes.data);
        setFavorites(favsRes.data);
      } catch (error) {
        console.error('Error fetching data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const toggleFavorite = async (book) => {
    const config = {
      headers: { Authorization: `Bearer ${user.token}` }
    };
    
    // Check if it's already a favorite
    const favItem = favorites.find(f => f.book._id === book._id);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    try {
      if (favItem) {
        // Remove favorite
        await axios.delete(`${API_URL}/favorites/${favItem._id}`, config);
        setFavorites(favorites.filter(f => f._id !== favItem._id));
      } else {
        // Add favorite
        const { data } = await axios.post(`${API_URL}/favorites`, { bookId: book._id }, config);
        setFavorites([...favorites, data]);
      }
    } catch (error) {
      console.error('Error toggling favorite', error);
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-page page-transition">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <main className="container dashboard-main">
        <header className="dashboard-header glass">
          <div>
            <h1>Discover Books</h1>
            <p>Explore our vast collection of literature and educational resources.</p>
          </div>
        </header>

        <section className="dashboard-filters">
          <div className="category-tabs">
            {categories.map(category => (
              <button 
                key={category}
                className={`category-btn glass ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {loading ? (
          <div className="dashboard-loader">
            <div className="loader-large"></div>
          </div>
        ) : (
          <section className="books-grid">
            {filteredBooks.length > 0 ? (
              filteredBooks.map(book => (
                <BookCard 
                  key={book._id} 
                  book={book} 
                  isFavorite={favorites.some(f => f.book._id === book._id)}
                  onToggleFavorite={toggleFavorite}
                  onClick={(book) => setSelectedBook(book)}
                />
              ))
            ) : (
              <div className="no-results glass">
                <h2>No books found</h2>
                <p>Try adjusting your search or category filters.</p>
              </div>
            )}
          </section>
        )}
      </main>
      
      {selectedBook && (
        <PaymentModal 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
        />
      )}
    </div>
  );
};

export default Dashboard;
