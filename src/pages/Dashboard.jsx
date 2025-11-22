import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    fetch(`https://medisearch-disease-and-medicine-finder.onrender.com/history?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not fetch history. Is 'history' inside db.json?");
        }
        return res.json();
      })
      .then((data) => {
        setRecords(data.reverse());
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await fetch(`http://localhost:5000/history/${id}`, { method: "DELETE" });
      setRecords(records.filter((r) => r.id !== id));
    } catch (err) {
      alert("Failed to delete");
    }
  };

  if (!user) return null;

  return (
    <div className="page-container fade-in" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Header */}
      <div className="dashboard-header" style={{ marginBottom: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ fontSize: '3rem' }}>👤</div>
          <div>
            {/* Using inline style to ensure visibility in dark mode */}
            <h2 style={{ margin: 0, color: 'var(--color-text)' }}>Medical Profile: <span style={{ color: '#ef4444' }}>{user.username}</span></h2>
            <p style={{ color: 'var(--color-text-light)', margin: '5px 0 0 0' }}>Track your health history and saved diagnoses.</p>
          </div>
        </div>
      </div>

      {loading && <p style={{color: 'var(--color-text)'}}>Loading history...</p>}

      {error && (
        <div style={{ color: '#b91c1c', padding: '15px', background: '#fee2e2', borderRadius: '8px', marginBottom: '20px' }}>
          ❌ Error: {error} <br/>
          <small>Make sure you added <b>"history": []</b> to db.json and restarted the server.</small>
        </div>
      )}

      {/* --- FIXED EMPTY STATE --- */}
      {!loading && !error && records.length === 0 && (
        <div 
          className="empty-state" 
          style={{ 
            textAlign: 'center', 
            padding: '40px', 
            background: '#ffffff', /* White Background */
            borderRadius: '12px',
            color: '#333333', /* <--- FORCE DARK TEXT COLOR HERE */
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}
        >
          <h3 style={{ color: '#111' }}>No records found 📂</h3>
          <p style={{ color: '#666' }}>You haven't saved any symptoms yet.</p>
          <button 
            className="btn-primary" 
            onClick={() => navigate("/symptoms")}
            style={{ marginTop: '15px' }}
          >
            Check Symptoms Now
          </button>
        </div>
      )}

      {/* History Grid */}
      <div className="history-grid" style={{ display: 'grid', gap: '20px' }}>
        {records.map((record) => (
          <div key={record.id} className="glass-card" style={{ padding: '20px', borderLeft: '5px solid #ef4444', position: 'relative', background: 'white', color: '#333' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ background: '#f3f4f6', padding: '4px 10px', borderRadius: '12px', fontSize: '0.85rem', color: '#555' }}>
                📅 {new Date(record.date).toLocaleDateString()}
              </span>
              <button 
                onClick={() => handleDelete(record.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#999' }}
                title="Delete Record"
              >
                🗑
              </button>
            </div>
            
            <h3 style={{ marginTop: 0, color: '#111' }}>{record.symptom}</h3>
            
            <div style={{ marginTop: '15px' }}>
              <strong style={{ fontSize: '0.9rem', color: '#555' }}>Possible Causes:</strong>
              <ul style={{ margin: '5px 0 15px 20px', padding: 0, fontSize: '0.95rem', color: '#333' }}>
                {record.result.possible_causes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>

            <div>
              <strong style={{ fontSize: '0.9rem', color: '#555' }}>💊 Suggested Meds:</strong>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '5px' }}>
                {record.result.suggested_medicines.map((med, i) => (
                  <span key={i} style={{ background: '#e0f2fe', color: '#0369a1', padding: '3px 10px', borderRadius: '15px', fontSize: '0.85rem' }}>
                    {med}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;