import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Sparkles, Flame, Ticket } from 'lucide-react';

const EventCard = ({ event }) => {
  const handleCardClick = () => {
    console.log(`[Analytics] Event Card Clicked: ${event.title}`);
  };

  return (
    <div className="event-card" onClick={handleCardClick}>
      <div className="event-image">
        <img src={event.image} alt={event.title} loading="lazy" />
        
        {/* Badges Container */}
        <div className="badges-container">
          <span className="event-category">{event.category}</span>
          {event.isTrending && (
            <span className="badge badge-trending"><Flame size={14} /> Trending</span>
          )}
          {event.isNew && (
            <span className="badge badge-new"><Sparkles size={14} /> New</span>
          )}
        </div>
      </div>
      
      <div className="event-details">
        <h3>{event.title}</h3>
        
        <div className="event-info">
          <span><CalendarDays size={16} className="icon" /> {new Date(event.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})} • {event.time}</span>
          <span><MapPin size={16} className="icon" /> {event.venue}</span>
        </div>
        
        <div className="event-footer">
          <div className="price-seats">
            <span className="event-price">{event.price === 0 ? 'Free' : `$${event.price}`}</span>
            {event.seatsLeft && event.seatsLeft <= 50 && (
              <span className="scarcity"><Ticket size={14} /> Only {event.seatsLeft} left!</span>
            )}
          </div>
          <Link to={`/events/${event.id}`} className="btn-book">Book Now</Link>
        </div>
      </div>

      <style>{`
        .event-card {
          background: var(--bg-secondary);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(0,0,0,0.03);
          height: 100%;
        }
        .event-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(124, 58, 237, 0.2);
        }
        
        .event-image {
          position: relative;
          width: 100%;
          height: 220px;
          flex: 0 0 220px;
          overflow: hidden;
          background-color: var(--bg-primary); /* Fallback */
        }
        .event-image img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .event-card:hover .event-image img {
          transform: scale(1.08); /* Modern slight zoom */
        }
        
        .badges-container {
          position: absolute;
          top: 16px;
          left: 16px;
          right: 16px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .event-category {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(4px);
          padding: 6px 14px;
          border-radius: var(--border-radius-full);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--accent-primary);
          box-shadow: var(--shadow-sm);
        }
        .badge {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          border-radius: var(--border-radius-full);
          font-size: 0.75rem;
          font-weight: 700;
          box-shadow: var(--shadow-sm);
        }
        .badge-trending {
          background: linear-gradient(135deg, #FF6B6B 0%, #EE5253 100%);
          color: white;
        }
        .badge-new {
          background: linear-gradient(135deg, #48DBFB 0%, #0ABDE3 100%);
          color: #111827;
        }
        
        .event-details {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .event-details h3 {
          margin-bottom: 12px;
          font-size: 1.3rem;
          color: var(--text-primary);
          line-height: 1.3;
        }
        
        .event-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 24px;
          color: var(--text-secondary);
          font-size: 0.95rem;
        }
        .event-info span {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .event-info .icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }
        
        .event-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid rgba(0,0,0,0.06);
        }
        
        .price-seats {
          display: flex;
          flex-direction: column;
        }
        .event-price {
          font-weight: 800;
          font-size: 1.35rem;
          color: var(--text-primary);
        }
        .scarcity {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          color: #EF4444; /* red for urgency */
          font-weight: 600;
          margin-top: 2px;
        }
        
        .btn-book {
          background-color: var(--bg-primary);
          color: var(--text-primary);
          font-weight: 700;
          padding: 10px 20px;
          border-radius: var(--border-radius-full);
          font-size: 0.95rem;
          border: 1px solid rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        .event-card:hover .btn-book {
           background: var(--gradient-main);
           color: white;
           border-color: transparent;
           box-shadow: 0 4px 10px rgba(124, 58, 237, 0.3);
        }
      `}</style>
    </div>
  );
};

export default EventCard;
