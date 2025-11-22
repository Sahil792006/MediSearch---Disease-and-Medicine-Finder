import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page-wrapper">
      <div className="container-box about-container">
        
        {/* HEADER SECTION */}
        <div className="about-header">
          <div className="icon-circle">🏥</div>
          <h1>About <span className="text-gradient">MediSearch</span></h1>
          <p className="subtitle">
            Bridging the gap between complex medical data and patient understanding through the power of AI.
          </p>
        </div>

        {/* MISSION CARD */}
        <div className="glass-card mission-card">
          <h3>🚀 Our Mission</h3>
          <p>
            Healthcare information should be accessible, accurate, and easy to understand for everyone. 
            <strong>MediSearch</strong> was built to help you decode doctor's prescriptions and understand 
            symptoms instantly, without the confusion of medical jargon.
          </p>
        </div>

        {/* KEY FEATURES GRID */}
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">🧠</div>
            <h4>AI-Powered Analysis</h4>
            <p>We use Google's advanced Gemini AI to analyze images and text with high precision.</p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <h4>Instant Results</h4>
            <p>No more waiting. Get insights on symptoms and medicines in seconds.</p>
          </div>

          <div className="feature-item">
            <div className="feature-icon">🛡️</div>
            <h4>Privacy First</h4>
            <p>Your health data is processed securely and is never shared with third parties.</p>
          </div>
        </div>

        {/* TECH STACK (Optional - shows what you used to build it) */}
        <div className="tech-stack-section">
          <h3>Built With</h3>
          <div className="tech-badges">
            <span className="badge">React.js</span>
            <span className="badge">Gemini AI</span>
            <span className="badge">Node.js</span>
            <span className="badge">Glassmorphism</span>
          </div>
        </div>

        {/* CTA SECTION */}
        <div className="about-cta">
          <p>Ready to take control of your health information?</p>
          <div className="cta-buttons">
            <Link to="/symptoms" className="btn-primary">Check Symptoms</Link>
            <Link to="/prescription" className="btn-outline">Analyze Prescription</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;