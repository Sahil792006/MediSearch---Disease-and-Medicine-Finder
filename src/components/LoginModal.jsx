import { useState } from "react";
import { useAuth } from "../context/AuthContext"; // Import Context

const LoginModal = ({ onClose = () => {}, onSwitchToSignup }) => {
  const { login } = useAuth(); // Get login function
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") {
      if (typeof onClose === "function") onClose();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // 1. Send Login Request
      const res = await fetch("https://medisearch-disease-and-medicine-finder.onrender.com/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Invalid email or password");
      }

      // 2. Log User In
      // json-server-auth returns: { accessToken, user: {...} }
      login(data.user, data.accessToken);
      
      // onClose handled by logic, but good to double check
      if (typeof onClose === "function") onClose();

    } catch (err) {
      console.error(err);
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content glass-card fade-in">
        <button className="close-btn" onClick={onClose}>✖</button>

        <div style={{ marginBottom: '20px' }}>
          <div className="icon-circle" style={{margin: '0 auto 10px'}}>🔐</div>
          <h2>Welcome Back</h2>
          <p style={{ color: 'var(--color-text-light)' }}>Sign in to MediSearch</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="email" 
            placeholder="Email" 
            className="modern-input" 
            required 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="modern-input" 
            required 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p style={{color: '#ef4444', fontSize: '0.9rem'}}>{error}</p>}

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
            <label><input type="checkbox" /> Remember me</label>
            <span style={{ color: 'var(--color-primary)', cursor: 'pointer' }}>Forgot Password?</span>
          </div>

          <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%' }}>
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        <div style={{ marginTop: '20px', fontSize: '0.9rem' }}>
          Don't have an account?{" "}
          <span 
            onClick={onSwitchToSignup} 
            style={{ color: 'var(--color-primary)', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;