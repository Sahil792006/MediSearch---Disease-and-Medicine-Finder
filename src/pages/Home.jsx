import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* Background Glow Effects */}
      <div className="glow-orb top-left"></div>
      <div className="glow-orb bottom-right"></div>

      <div className="home-container">
        
        {/* HERO SECTION */}
        <header className="hero-section">
          <div className="hero-badge">✨ AI-Powered Healthcare</div>
          <h1 className="hero-title">
            Your Personal <span className="text-gradient">Health Assistant</span>
          </h1>
          <p className="hero-subtitle">
            Instant symptom analysis and prescription decoding, powered by advanced AI.
            Secure, fast, and reliable.
          </p>
        </header>

        {/* ACTION GRID (Glassmorphism Cards) */}
        <div className="action-grid">
          
          {/* Card 1: Symptom Checker */}
          <div className="glass-card symptom-card">
            <div className="card-content">
              <div className="icon-box">🤒</div>
              <h2>Symptom Checker</h2>
              <p>Feeling unwell? Enter your symptoms to get an instant AI analysis and potential remedies.</p>
              <Link to="/symptoms" className="btn-glass">
                Check Symptoms <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Prescription Analyzer */}
          <div className="glass-card rx-card">
            <div className="card-content">
              <div className="icon-box">📄</div>
              <h2>Prescription Decoder</h2>
              <p>Can't read the doctor's handwriting? Upload a photo to understand your medicines.</p>
              <Link to="/prescription" className="btn-glass">
                Analyze Now <span className="arrow">→</span>
              </Link>
            </div>
          </div>

        </div>

        {/* FEATURES / HOW IT WORKS */}
        <div className="info-section">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-icon">⚡</span>
              <h4>Instant Results</h4>
              <p>Get answers in seconds using Gemini AI.</p>
            </div>
            <div className="info-item">
              <span className="info-icon">🔒</span>
              <h4>Private & Secure</h4>
              <p>Your health data stays in your browser.</p>
            </div>
            <div className="info-item">
              <span className="info-icon">📚</span>
              <h4>Trusted Database</h4>
              <p>Verified medical data sources.</p>
            </div>
          </div>
        </div>

        {/* DISCLAIMER FOOTER */}
        <footer className="glass-footer">
          <p>
            ⚠️ <strong>Disclaimer:</strong> MediSearch is an AI tool for informational purposes only. 
            Always consult a professional doctor for medical advice.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Home;