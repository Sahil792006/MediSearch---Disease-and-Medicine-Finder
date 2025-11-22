import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext'; // Import useAuth here too

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';

import Home from './pages/Home';
import SymptomAnalyzer from './pages/SymptomAnalyzer';
import PrescriptionAnalyzer from './pages/PrescriptionAnalyzer';
import Contact from './pages/Contact';
import Team from './pages/Team';
import Dashboard from './pages/Dashboard';
import About from './About';

// Wrapper to handle theme toggle button
const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button onClick={toggleTheme} className="theme-toggle-btn">
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};

// --- NEW COMPONENT: Handles Modal Visibility ---
// We need this because App() cannot useAuth() directly (it sits above the Provider)
const AuthManager = () => {
  const { showLogin, showSignup, closeModals, openLogin, openSignup } = useAuth();

  return (
    <>
      {showLogin && (
        <LoginModal 
          onClose={closeModals} 
          onSwitchToSignup={openSignup} 
        />
      )}

      {showSignup && (
        <SignupModal 
          onClose={closeModals} 
          onSwitchToLogin={openLogin} 
        />
      )}
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="page-wrapper">
            
            {/* Navbar now handles login clicks internally via Context */}
            <Navbar />
            
            <main className="content-wrapper">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/symptoms" element={<SymptomAnalyzer />} />
                <Route path="/prescription" element={<PrescriptionAnalyzer />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/team" element={<Team />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </main>

            <Footer />
            
            <ThemeToggleButton />

            {/* This handles showing/hiding modals based on Context */}
            <AuthManager />

          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;