import { Link } from 'react-router-dom';
import { Globe, Users, MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log(`[Analytics] Newsletter Subscribed: ${email}`);
    alert('Subscribed successfully!');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2>EventHub</h2>
          <p>Discover & book the best college fests, workshops, and concerts near you. Your ultimate platform for Gen-Z experiences.</p>
          <div className="social-links">
            <a href="#"><Globe size={20} /></a>
            <a href="#"><Users size={20} /></a>
            <a href="#"><MessageCircle size={20} /></a>
          </div>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Explore Events</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <p>Subscribe to our newsletter for the latest events and exclusive student discounts.</p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your college email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} EventHub. All rights reserved. | <Link to="#">Privacy Policy</Link></p>
      </div>

      <style>{`
        .footer {
          background-color: #111827;
          color: #E5E7EB;
          padding-top: 60px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          margin-bottom: 40px;
        }
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1fr 2fr;
          }
        }
        .footer-brand h2 {
          color: white;
          margin-bottom: 16px;
        }
        .footer-brand p {
          color: #9CA3AF;
          margin-bottom: 20px;
        }
        .social-links {
          display: flex;
          gap: 16px;
        }
        .social-links a {
          color: #9CA3AF;
        }
        .social-links a:hover {
          color: var(--accent-primary);
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-links h3, .footer-newsletter h3 {
          color: white;
          margin-bottom: 8px;
        }
        .footer-links a {
          color: #9CA3AF;
        }
        .footer-links a:hover {
          color: var(--accent-primary);
        }
        .footer-newsletter p {
          color: #9CA3AF;
          margin-bottom: 16px;
          font-size: 0.9rem;
        }
        .newsletter-form {
          display: flex;
          gap: 8px;
        }
        .newsletter-form input {
          flex-grow: 1;
        }
        .footer-bottom {
          text-align: center;
          padding: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          color: #6B7280;
          font-size: 0.9rem;
        }
        @media (max-width: 768px) {
          .newsletter-form {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
