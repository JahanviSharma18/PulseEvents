import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getEventById, events } from '../data/events';
import SEO from '../components/SEO';
import { Calendar, Clock, MapPin, Tag, ArrowLeft } from 'lucide-react';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Event not found</h2>
        <Link to="/events" className="btn btn-primary" style={{ marginTop: '20px' }}>Back to Events</Link>
      </div>
    );
  }

  // Related events: same category, not this event
  const relatedEvents = events.filter(e => e.category === event.category && e.id !== event.id).slice(0, 3);

  return (
    <div className="page event-detail-page">
      <SEO 
        title={`${event.title} Tickets & Info`} 
        description={event.description.substring(0, 150) + '...'}
        keywords={`${event.category.toLowerCase()} event, ${event.venue.toLowerCase()}, college event, buy tickets`}
        analyticsLabel={`Event_Detail_${event.id}`}
      />

      <div className="container">
        <button className="back-btn" onClick={() => navigate('/events')}>
          <ArrowLeft size={20} /> Back to Events
        </button>
      </div>

      <div className="event-banner">
        <div className="container banner-content">
          <img src={event.image} alt={event.title} className="main-image" />
        </div>
        <div className="banner-bg" style={{ backgroundImage: `url(${event.image})` }}></div>
      </div>

      <div className="container">
        <div className="event-content-grid">
          <div className="main-details">
            <span className="category-tag">{event.category}</span>
            <h1>{event.title}</h1>
            <p className="byline">Organized by wait <strong>{event.organizer}</strong></p>
            
            <div className="description-section">
              <h3>About This Event</h3>
              <p>{event.description}</p>
            </div>
            
            <div className="seo-optimized-content">
              <h3>Why you shouldn't miss this</h3>
              <p>Join hundreds of students from across the city for an unforgettable experience at {event.venue}. Whether you're coming with friends or looking to meet new people, {event.title} is designed to be the highlight of your semester.</p>
            </div>
          </div>

          <div className="booking-card-wrapper">
            <div className="booking-card">
              <div className="price-tag">
                {event.price === 0 ? 'Free Entry' : `$${event.price}`}
              </div>
              
              <div className="key-info">
                <div className="info-item">
                  <Calendar className="icon" />
                  <div>
                    <strong>Date</strong>
                    <p>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <Clock className="icon" />
                  <div>
                    <strong>Time</strong>
                    <p>{event.time}</p>
                  </div>
                </div>
                
                <div className="info-item">
                  <MapPin className="icon" />
                  <div>
                    <strong>Location</strong>
                    <p>{event.venue}</p>
                  </div>
                </div>
              </div>

              <Link to={`/book/${event.id}`} className="btn btn-primary btn-block">
                Book Tickets Now
              </Link>
              <p className="secure-checkout">🔒 Secure Checkout</p>
            </div>
          </div>
        </div>

        {relatedEvents.length > 0 && (
          <div className="related-events">
            <h3>You might also like</h3>
            <div className="grid grid-3">
              {relatedEvents.map(related => (
                <div key={related.id} className="mini-card" onClick={() => navigate(`/events/${related.id}`)}>
                  <img src={related.image} alt={related.title} />
                  <div className="mini-card-content">
                    <h4>{related.title}</h4>
                    <span className="related-date">{new Date(related.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .back-btn {
          background: none;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 20px 0;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .back-btn:hover {
          color: var(--accent-primary);
        }

        .event-banner {
          position: relative;
          height: 400px;
          margin-bottom: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .banner-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background-size: cover;
          background-position: center;
          filter: blur(20px) brightness(0.5);
          z-index: 1;
        }
        .banner-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .main-image {
          height: 90%;
          width: auto;
          max-width: 100%;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-lg);
          object-fit: contain;
        }

        .event-content-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 992px) {
          .event-content-grid {
            grid-template-columns: 2fr 1fr;
          }
        }

        .category-tag {
          display: inline-block;
          background: var(--gradient-soft);
          color: var(--accent-primary);
          padding: 6px 16px;
          border-radius: var(--border-radius-full);
          font-weight: 600;
          font-size: 0.9rem;
          margin-bottom: 16px;
        }

        .main-details h1 {
          font-size: 2.5rem;
          margin-bottom: 8px;
        }
        .byline {
          color: var(--text-secondary);
          margin-bottom: 40px;
        }

        .description-section, .seo-optimized-content {
          margin-bottom: 30px;
        }
        .description-section h3, .seo-optimized-content h3 {
          font-size: 1.5rem;
          margin-bottom: 16px;
          color: var(--text-primary);
        }
        .description-section p, .seo-optimized-content p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.8;
        }

        .booking-card-wrapper {
          position: relative;
        }
        .booking-card {
          background: var(--bg-secondary);
          padding: 30px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-lg);
          position: sticky;
          top: 100px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .price-tag {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 24px;
          text-align: center;
          padding-bottom: 24px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .key-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 30px;
        }
        .info-item {
          display: flex;
          gap: 16px;
        }
        .info-item .icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }
        .info-item strong {
          display: block;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .info-item p {
          color: var(--text-primary);
          font-weight: 500;
          margin-top: 4px;
        }
        .btn-block {
          width: 100%;
        }
        .secure-checkout {
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-top: 12px;
        }

        .related-events {
          margin-top: 60px;
          border-top: 1px solid rgba(0,0,0,0.05);
          padding-top: 40px;
        }
        .related-events h3 {
          margin-bottom: 24px;
          font-size: 1.5rem;
        }
        .mini-card {
          background: var(--bg-secondary);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
          transition: transform 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        .mini-card:hover {
          transform: translateY(-5px);
        }
        .mini-card img {
          width: 100%;
          height: 120px;
          object-fit: cover;
        }
        .mini-card-content {
          padding: 16px;
        }
        .mini-card-content h4 {
          font-size: 1.1rem;
          margin-bottom: 8px;
        }
        .related-date {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default EventDetail;
