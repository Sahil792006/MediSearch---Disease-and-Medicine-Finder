import { useState } from 'react';

const PrescriptionAnalyzer = () => {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // 1. Handle Image Selection & Preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage({
          file: file,
          preview: reader.result,
          base64: reader.result.split(',')[1]
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // 2. Send to Gemini API
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert("Please upload an image first!");
      return;
    }

    setAnalyzing(true);
    setResult(null);
    setError(null);

    // FIX: Strictly use process.env for Create React App
    const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
    
    if (!API_KEY) {
      setError("API Key not found. Check your .env file and restart the server.");
      setAnalyzing(false);
      return;
    } 

    // CONFIG: If 1.5-flash gives a 404, change this string to "gemini-pro" or "gemini-2.0-flash"
    // Since you had success earlier, use the model name that worked for you.
    const MODEL_NAME = "gemini-2.5-flash"; 
    
    const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;

    const prompt = `
      You are an expert pharmacist. Analyze this prescription image.
      Extract and list the medicines found, their dosages, and instructions if visible.
      Format the output as a clean HTML list (<ul><li>...</li></ul>).
      Do not use Markdown code blocks (like \`\`\`html). Just return raw HTML tags.
      If the handwriting is unclear, mention that.
      
      Also, strictly add this disclaimer at the end:
      "Disclaimer: AI analysis may contain errors. Always verify with a real doctor or pharmacist."
    `;

    const requestBody = {
      contents: [{
        parts: [
          { text: prompt },
          {
            inline_data: {
              mime_type: image.file.type,
              data: image.base64
            }
          }
        ]
      }]
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || `API Error: ${response.statusText}`);
      }

      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!aiText) {
        throw new Error("AI returned an empty response.");
      }

      // CLEANUP: Remove ```html markers if the AI adds them
      const cleanText = aiText.replace(/```html|```/g, '').trim();

      setResult(cleanText);

    } catch (err) {
      console.error("Full Error Details:", err);
      setError(`Analysis Failed: ${err.message}`);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="container-box" style={{maxWidth: '600px', margin: '50px auto', fontFamily: 'Arial, sans-serif'}}>
      <h1>Prescription Analyzer 🤖</h1>
      <p style={{color: '#666', marginBottom: '20px'}}>
        Upload a clear photo of a doctor's prescription.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{marginBottom: '20px'}}>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleImageChange}
            style={{display: 'block', width: '100%', padding: '10px'}}
          />
        </div>

        {image && (
          <div style={{margin: '20px 0', textAlign: 'center'}}>
            <img 
              src={image.preview} 
              alt="Prescription Preview" 
              style={{maxWidth: '100%', maxHeight: '300px', borderRadius: '12px', border: '1px solid #ccc'}} 
            />
          </div>
        )}

        <button 
          type="submit" 
          disabled={analyzing || !image}
          style={{
            width: '100%', 
            padding: '12px', 
            backgroundColor: analyzing ? '#ccc' : '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px',
            fontSize: '16px',
            cursor: analyzing ? 'not-allowed' : 'pointer'
          }}
        >
          {analyzing ? 'Analyzing with AI...' : 'Analyze Prescription'}
        </button>
      </form>

      {error && (
        <div style={{marginTop: '20px', padding: '15px', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: '8px', border: '1px solid #fca5a5'}}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="result-box" style={{
          marginTop: '30px', 
          padding: '25px', 
          border: '1px solid #ddd', 
          borderRadius: '10px', 
          backgroundColor: '#f8f9fa', 
          color: '#212529', /* Force DARK TEXT */
          lineHeight: '1.6',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{borderBottom: '2px solid #007bff', paddingBottom: '10px', marginBottom: '15px', color: '#007bff'}}>
            Analysis Result:
          </h3>
          <div dangerouslySetInnerHTML={{ __html: result }} />
        </div>
      )}
    </div>
  );
};

export default PrescriptionAnalyzer;