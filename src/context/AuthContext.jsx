import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  // Modal Visibility State
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  // 1. Check if user is logged in on page load
  useEffect(() => {
    const storedUser = localStorage.getItem('medisearch_user');
    const storedToken = localStorage.getItem('medisearch_token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // 2. Login Function (Saves Token & User)
  const login = (userData, token) => {
    localStorage.setItem('medisearch_user', JSON.stringify(userData));
    localStorage.setItem('medisearch_token', token);
    setUser(userData);
    closeModals(); // Close any open modals
  };

  // 3. Logout Function
  const logout = () => {
    localStorage.removeItem('medisearch_user');
    localStorage.removeItem('medisearch_token');
    setUser(null);
  };

  // Modal Helpers
  const openLogin = () => { setShowLogin(true); setShowSignup(false); };
  const openSignup = () => { setShowSignup(true); setShowLogin(false); };
  const closeModals = () => { setShowLogin(false); setShowSignup(false); };

  return (
    <AuthContext.Provider value={{ 
      user, login, logout, 
      showLogin, showSignup, 
      openLogin, openSignup, closeModals 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);