import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout, openLogin } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const getInitials = () => {
    if (user && user.username) {
      return user.username.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <nav className="nav-bar">
      <header>
        <Link to="/" onClick={closeMenu}>
          <h1>MediSearch 🏥</h1>
        </Link>
      </header>

      <div className="hamburger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? "✖" : "☰"}
      </div>

      <div className={`nav-link ${isMenuOpen ? "active" : ""}`}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/about" onClick={closeMenu}>About</Link>
        <Link to="/symptoms" onClick={closeMenu}>Check Symptoms</Link>
        <Link to="/contact" onClick={closeMenu}>Contact</Link>
        
        {!user ? (
          <button 
            className="auth-btn-nav" 
            onClick={() => {
              closeMenu();
              openLogin(); 
            }}
          >
            Log in
          </button>
        ) : (
          <div className="user-controls" style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
            
            {/* 
               NEW: Wrapped in Link to Dashboard 
               Clicking the circle now goes to your history page
            */}
            <Link to="/dashboard" onClick={closeMenu} style={{ textDecoration: 'none' }}>
              <div 
                className="avatar-circle" 
                title={`Dashboard: ${user.username}`}
                style={{
                  width: '35px', 
                  height: '35px', 
                  borderRadius: '50%', 
                  backgroundColor: '#ef4444', 
                  color: 'white',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  cursor: 'pointer', // Changed cursor to pointer
                  border: '2px solid white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              >
                {getInitials()}
              </div>
            </Link>

            <button 
              onClick={() => {
                closeMenu();
                logout();
              }}
              style={{
                background: 'transparent',
                border: '1px solid #ccc',
                padding: '5px 10px',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                color: 'var(--color-text, #333)'
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;