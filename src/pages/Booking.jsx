import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventById } from '../data/events';
import SEO from '../components/SEO';
import { CheckCircle, CalendarDays, MapPin } from 'lucide-react';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEventById(id);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tickets: 1
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!event) {
    return <div className="container" style={{ padding: '100px 0' }}>Event not found</div>;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateTotal = () => {
    return event.price * formData.tickets;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`[Analytics] Conversion: Booking Completed for ${event.title}`, formData);
    setIsSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      navigate('/events');
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="page success-page">
        <SEO title="Booking Confirmed" analyticsLabel="Booking_Success" />
        <div className="success-card">
          <CheckCircle size={64} color="var(--accent-primary)" />
          <h2>Booking Confirmed!</h2>
          <p>Thank you for booking tickets to <strong>{event.title}</strong>.</p>
          <p>We've sent the confirmation details to {formData.email}.</p>
          <p className="redirect-text">Redirecting you back to events...</p>
        </div>

        <style>{`
          .success-page {
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 70vh;
          }
          .success-card {
            background: var(--bg-secondary);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 40px;
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-lg);
            text-align: center;
            max-width: 500px;
            width: 100%;
          }
          .success-card h2 {
            margin: 20px 0 10px;
            font-size: 2rem;
          }
          .success-card p {
            color: var(--text-secondary);
            margin-bottom: 10px;
          }
          .redirect-text {
            font-size: 0.9rem;
            margin-top: 20px;
            color: var(--accent-primary) !important;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="page booking-page">
      <SEO 
        title={`Book Tickets for ${event.title}`} 
        analyticsLabel="Booking_Checkout_Page" 
      />

      <div className="container booking-container">
        <div className="booking-form-wrapper">
          <h2 className="form-heading">Attendee Information</h2>
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-group">
              <label>College Email</label>
              <input 
                type="email" 
                name="email" 
                required 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="john@college.edu"
              />
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                name="phone" 
                required 
                value={formData.phone} 
                onChange={handleChange} 
                placeholder="(555) 123-4567"
              />
            </div>
            
            <div className="form-group">
              <label>Number of Tickets</label>
              <select name="tickets" value={formData.tickets} onChange={handleChange}>
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '20px' }}>
              Confirm Booking - ${calculateTotal()}
            </button>
          </form>
        </div>

        <div className="booking-summary-wrapper">
          <div className="booking-summary">
            <h3>Order Summary</h3>
            <div className="summary-event">
              <img src={event.image} alt={event.title} />
              <div>
                <h4>{event.title}</h4>
                <p>{new Date(event.date).toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Tickets ({formData.tickets}x)</span>
                <span>${event.price * formData.tickets}</span>
              </div>
              <div className="summary-row">
                <span>Fees</span>
                <span>$0.00</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>${calculateTotal()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .booking-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          padding: 60px 20px;
        }
        @media (min-width: 992px) {
          .booking-container {
            grid-template-columns: 2fr 1fr;
          }
        }

        .booking-form-wrapper {
          background: var(--bg-secondary);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 40px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .booking-form-wrapper h2 {
          margin-bottom: 30px;
        }

        .form-heading {
          margin-bottom: 24px;
          font-size: 1.5rem;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .btn-block {
          width: 100%;
          font-size: 1.1rem;
          padding: 16px;
        }

        .booking-summary {
          background: var(--bg-secondary);
          padding: 30px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 100px;
        }
        .booking-summary h3 {
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .summary-event {
          display: flex;
          gap: 16px;
          margin-bottom: 30px;
        }
        .summary-event img {
          width: 80px;
          height: 80px;
          border-radius: var(--border-radius-sm);
          object-fit: cover;
        }
        .summary-event h4 {
          margin-bottom: 4px;
        }
        .summary-event p {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .summary-details {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          color: var(--text-secondary);
        }
        .summary-row.total {
          padding-top: 16px;
          border-top: 1px solid rgba(0,0,0,0.05);
          color: var(--text-primary);
          font-weight: 700;
          font-size: 1.2rem;
        }
      `}</style>
    </div>
  );
};

export default Booking;
