import { useState } from "react";
import { useAuth } from "../context/AuthContext"; // Import Auth

const SymptomAnalyzer = () => {
  const { user } = useAuth(); // Get current user
  
  const [input, setInput] = useState('');
  const [results, setResults] = useState(null); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // Track save status

  // 1. Search Function
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResults(null);
    setError(null);
    setHasSearched(true);
    setSaveStatus(null); // Reset save status on new search

    try {
      const res = await fetch('https://medisearch-disease-and-medicine-finder.onrender.com/symptoms');
      if (!res.ok) throw new Error("Failed to connect to database");
      
      const allData = await res.json();
      const searchItem = input.toLowerCase().trim();
      
      const filteredData = allData.filter(item => {
        const nameMatch = item.name.toLowerCase().includes(searchItem);
        const causeMatch = item.possible_causes.some(cause => 
          cause.toLowerCase().includes(searchItem)
        );
        return nameMatch || causeMatch;
      });

      setResults(filteredData);
    } catch (err) {
      console.error(err);
      setError('Could not connect to the server. Is json-server running?');
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setInput('');
    setResults(null);
    setHasSearched(false);
    setSaveStatus(null);
  };

  // 2. NEW: Save to Profile Function
  const saveToProfile = async (symptomName, resultData) => {
    if (!user) {
      alert("Please log in to save results!");
      return;
    }

    const newRecord = {
      userId: user.id,          // Link record to this user
      symptom: symptomName,     // Name of symptom
      result: resultData,       // The full medical data
      date: new Date().toISOString()
    };

    try {
      await fetch("https://medisearch-disease-and-medicine-finder.onrender.com/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRecord)
      });
      setSaveStatus("✅ Saved to Profile!");
      // Clear status after 3 seconds
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setSaveStatus("❌ Error saving.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container-box" style={{ maxWidth: '700px', margin: '40px auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🤒</div>
          <h2 style={{ margin: 0, background: 'var(--hero-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Symptom Checker
          </h2>
          <p style={{ color: 'var(--color-text-light)' }}>
            Type a symptom (e.g., "Headache", "Fever") to find causes and remedies.
          </p>
        </div>

        <form onSubmit={handleSearch} style={{ position: 'relative', marginBottom: '30px' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              className="search-input"
              placeholder="Describe your symptom..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '15px 20px',
                borderRadius: '50px',
                border: '2px solid var(--color-input-border)',
                fontSize: '1rem',
                boxShadow: 'var(--shadow-sm)',
                outline: 'none'
              }}
            />
            <button type="submit" className="btn-primary" disabled={loading} style={{ borderRadius: '50px', padding: '0 30px' }}>
              {loading ? '🔍...' : 'Search'}
            </button>
          </div>
          
          {input && (
            <span 
              onClick={clearSearch}
              style={{
                position: 'absolute', right: '120px', top: '50%', transform: 'translateY(-50%)', 
                cursor: 'pointer', color: '#999', fontWeight: 'bold', padding: '10px'
              }}
            >
              ✖
            </span>
          )}
        </form>

        <div className="results-container">
          {loading && (
            <div style={{ textAlign: 'center', padding: '20px', color: 'var(--color-text-light)' }}>
              <div className="spinner"></div> 
              <p>Analyzing database...</p>
            </div>
          )}

          {error && (
            <div style={{ padding: '15px', background: '#fee2e2', color: '#b91c1c', borderRadius: '10px', textAlign: 'center' }}>
              ⚠️ {error}
            </div>
          )}

          {!loading && hasSearched && results && results.length === 0 && (
            <div style={{ textAlign: 'center', padding: '30px', background: 'var(--color-input-bg)', borderRadius: '15px' }}>
              <h3>😕 No matches found</h3>
              <p>Try checking your spelling or use a simpler keyword.</p>
            </div>
          )}

          {!loading && results && results.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {results.map((item, index) => (
                <div key={index} className="result-card fade-in">
                  
                  <div className="card-header">
                    <h3>{item.name}</h3>
                    <span className="match-badge">Match found</span>
                  </div>

                  <div className="card-body">
                    <div className="info-group">
                      <h4>🔍 Possible Causes</h4>
                      <ul>
                        {item.possible_causes.map((cause, i) => (
                          <li key={i}>{cause}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="info-group">
                      <h4>💊 Suggested Medicines</h4>
                      <div className="medicine-tags">
                        {item.suggested_medicines.map((med, i) => (
                          <span key={i} className="med-tag">{med}</span>
                        ))}
                      </div>
                    </div>

                    {/* 3. NEW: SAVE BUTTON SECTION */}
                    <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid var(--color-input-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <button 
                        className="btn-secondary"
                        style={{ padding: '8px 15px', fontSize: '0.9rem' }}
                        onClick={() => saveToProfile(item.name, item)}
                      >
                        💾 Save to Profile
                      </button>
                      
                      {saveStatus && <span className="fade-in" style={{ color: 'green', fontWeight: 'bold' }}>{saveStatus}</span>}
                    </div>

                  </div>
                </div>
              ))}
              
              <div className="disclaimer-box">
                ⚠️ <strong>Disclaimer:</strong> This is not a medical diagnosis. Results are based on a database. Always consult a certified doctor.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SymptomAnalyzer;