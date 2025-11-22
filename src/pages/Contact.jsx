import { useState } from 'react';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  
  // 1. State for Form Data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // 2. State for Errors
  const [errors, setErrors] = useState({});

  // Handle Input Change (and clear errors as user types)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear error for this field if user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // 3. Validation Logic
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
      isValid = false;
    }

    // Email Validation (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Subject Validation
    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
      isValid = false;
    }

    // Message Validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    } else if (formData.message.length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Run Validation
    if (!validateForm()) return;

    setLoading(true);
    setStatus(null);
    
    const payload = { ...formData, timestamp: new Date().toISOString() };

    try {
      const response = await fetch("https://medisearch-disease-and-medicine-finder.onrender.com/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("Server Error");

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' }); // Reset Form
    } catch (error) {
      setStatus('error');
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container-box contact-container">
        
        <div className="contact-layout">
          {/* LEFT COLUMN */}
          <div className="contact-left">
            <div className="contact-header-left">
              <div className="icon-circle">📬</div>
              <h1>Get in <span className="text-gradient">Touch</span></h1>
              <p>Have questions? We'd love to hear from you.</p>
            </div>

            <div className="contact-info-stack">
              <div className="info-card horizontal">
                <div className="info-icon">📧</div>
                <div>
                  <h3>Email Us</h3>
                  <p className="break-text">saurav0760.becse24@chitkara.edu.in</p>
                </div>
              </div>
              
              <div className="info-card horizontal">
                <div className="info-icon">📞</div>
                <div>
                  <h3>Call Us</h3>
                  <p>+91-7986xxxxxx</p>
                </div>
              </div>
              
              <div className="info-card horizontal">
                <div className="info-icon">📍</div>
                <div>
                  <h3>Visit Us</h3>
                  <p>Chitkara University, Punjab</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (FORM) */}
          <div className="contact-right">
            <div className="form-wrapper">
              <h3>Send a Message</h3>
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                
                <div className="form-row">
                  {/* NAME INPUT */}
                  <div className="input-group-wrapper">
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="Your Name" 
                      value={formData.name}
                      onChange={handleChange}
                      className={`modern-input ${errors.name ? 'input-error' : ''}`}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  {/* EMAIL INPUT */}
                  <div className="input-group-wrapper">
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Your Email" 
                      value={formData.email}
                      onChange={handleChange}
                      className={`modern-input ${errors.email ? 'input-error' : ''}`}
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>
                </div>

                {/* SUBJECT INPUT */}
                <div className="input-group-wrapper">
                  <input 
                    type="text" 
                    name="subject" 
                    placeholder="Subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    className={`modern-input ${errors.subject ? 'input-error' : ''}`}
                  />
                  {errors.subject && <span className="error-text">{errors.subject}</span>}
                </div>

                {/* MESSAGE INPUT */}
                <div className="input-group-wrapper">
                  <textarea 
                    name="message" 
                    rows="6" 
                    placeholder="How can we help you?" 
                    value={formData.message}
                    onChange={handleChange}
                    className={`modern-input ${errors.message ? 'input-error' : ''}`}
                  ></textarea>
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn-primary btn-block" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message 🚀'}
                </button>
              </form>

              {status === 'success' && <div className="status-msg success fade-in">✅ Message sent successfully!</div>}
              {status === 'error' && <div className="status-msg error fade-in">❌ Failed to send. Please try again.</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;