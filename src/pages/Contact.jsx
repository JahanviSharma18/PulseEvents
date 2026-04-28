import React, { useState } from 'react';
import SEO from '../components/SEO';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('[Analytics] Contact Form Submitted');
    alert("Message sent! We'll get back to you shortly.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page contact-page">
      <SEO 
        title="Contact EventHub" 
        description="Get in touch with the EventHub team for support, partnerships, or inquiries."
        analyticsLabel="Contact_Page"
      />

      <div className="container" style={{ padding: '60px 20px' }}>
        <h1 className="section-title">Get In <span>Touch</span></h1>
        
        <div className="contact-grid">
          <div className="contact-info">
            <h2>We'd love to hear from you</h2>
            <p>Whether you have a question about booking tickets, integrating your event, or just want to say hi, our team is ready to answer all your questions.</p>
            
            <div className="info-cards">
              <div className="info-card">
                <Mail className="icon" />
                <div>
                  <h3>Email</h3>
                  <p>hello@eventhub.com</p>
                </div>
              </div>
              <div className="info-card">
                <Phone className="icon" />
                <div>
                  <h3>Phone</h3>
                  <p>+1 (555) 000-1234</p>
                </div>
              </div>
              <div className="info-card">
                <MapPin className="icon" />
                <div>
                  <h3>Office</h3>
                  <p>123 Innovation Drive<br/>Tech Campus, NY 10012</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                  rows="5" 
                  required
                  value={formData.message} 
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Send Message</button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          gap: 60px;
        }
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .contact-info h2 {
          font-size: 2rem;
          margin-bottom: 20px;
        }
        .contact-info > p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          margin-bottom: 40px;
        }
        .info-cards {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .info-card {
          display: flex;
          gap: 16px;
          align-items: center;
          background: white;
          padding: 20px;
          border-radius: var(--border-radius-md);
          box-shadow: var(--shadow-sm);
        }
        .info-card .icon {
          color: var(--accent-primary);
          background: var(--bg-primary);
          padding: 12px;
          border-radius: var(--border-radius-full);
          width: 48px;
          height: 48px;
        }
        .info-card h3 {
          font-size: 1rem;
          margin-bottom: 4px;
        }
        .info-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .contact-form-wrapper {
          background: white;
          padding: 40px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-lg);
        }
        .btn-block {
          width: 100%;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
};

export default Contact;
