import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, BookOpen, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <BookOpen className="logo-icon" />
          <span>Library<span className="text-primary">Hub</span></span>
        </Link>
        
        {user ? (
          <>
            <div className="search-bar glass">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search books..." 
                value={searchTerm || ''}
                onChange={(e) => setSearchTerm && setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="nav-actions">
              <span className="user-name">Hello, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-logout glass">
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </>
        ) : (
          <div className="nav-actions">
            <Link to="/login" className="btn btn-login glass">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
