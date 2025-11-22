import { useState } from "react";
import { useAuth } from "../context/AuthContext";

// FIX: Added default values for props to prevent crashes
const SignupModal = ({ onClose = () => {}, onSwitchToLogin }) => {
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Correct endpoint for json-server-auth
      const res = await fetch("https://medisearch-disease-and-medicine-finder.onrender.com/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: email, 
          password: password, 
          username: name, // Perfect mapping for your DB
          avatarUrl: `https://ui-avatars.com/api/?name=${name}&background=random`
        }), 
      });

      const data = await res.json();

      if (!res.ok) {
        // FIX: Access the string message inside the error object, or use the string directly
        throw new Error(typeof data === 'string' ? data : data.error || "Signup failed");
      }

      // Auto-Login after signup
      login(data.user, data.accessToken);
      
      // Safe close
      if (onClose) onClose();
      alert("Account created successfully!");

    } catch (err) {
      console.error("Signup Error:", err); // Check your browser console (F12)
      
      // If the server is down, err.message usually says "Failed to fetch"
      if (err.message === "Failed to fetch") {
        setError("Cannot connect to server. Is node server.js running?");
      } else {
        setError(err.message || "Email already exists or server error.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content glass-card fade-in">
        <button className="close-btn" onClick={onClose}>✖</button>

        <div style={{ marginBottom: '20px' }}>
          <div className="icon-circle" style={{margin: '0 auto 10px'}}>👋</div>
          <h2>Create Account</h2>
          <p style={{ color: 'var(--color-text-light)' }}>Join MediSearch today</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="text" placeholder="Full Name" className="modern-input" required 
            value={name} onChange={(e) => setName(e.target.value)}
          />
          <input 
            type="email" placeholder="Email" className="modern-input" required 
            value={email} onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" className="modern-input" required 
            value={password} onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{color: '#ef4444', fontSize: '0.9rem'}}>{error}</p>}

          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%' }}>
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <div style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          Already have an account?{" "}
          <span 
            onClick={onSwitchToLogin} 
            style={{ color: 'var(--color-primary)', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Log in
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;