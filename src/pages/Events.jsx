import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import EventCard from '../components/EventCard';
import { events } from '../data/events';
import { Search, Filter } from 'lucide-react';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  const categories = ['All', ...new Set(events.map(e => e.category))];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  useEffect(() => {
    if (searchTerm.length > 2) {
      console.log(`[Analytics] Event Search: ${searchTerm}`);
    }
  }, [searchTerm]);

  return (
    <div className="page events-page">
      <SEO 
        title="Explore College Events & Fests" 
        description="Browse through hundreds of upcoming college events, fests, concerts, and workshops. Filter by category, date, and price."
        analyticsLabel="Events_Listing_Page"
      />

      <div className="events-header">
        <div className="container">
          <h1>Explore <span>Events</span></h1>
          <p>Find your next great experience.</p>
        </div>
      </div>

      <div className="container">
        <div className="filters-section">
          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search events by name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="category-filters">
            <Filter size={20} color="var(--text-secondary)" />
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="no-results">
            <h3>No events found matching your criteria.</h3>
            <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); setCategoryFilter('All'); }}>Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-2 grid-3">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .events-header {
          background: var(--bg-secondary);
          padding: 60px 0;
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .events-header h1 span {
          background: var(--gradient-main);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .events-header p {
          color: var(--text-secondary);
          font-size: 1.2rem;
          margin-top: 10px;
        }
        
        .filters-section {
          background: white;
          padding: 20px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        @media (min-width: 768px) {
          .filters-section {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        
        .search-bar {
          position: relative;
          flex-grow: 1;
          max-width: 400px;
        }
        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-secondary);
        }
        .search-bar input {
          padding-left: 48px;
          border-radius: var(--border-radius-full);
        }

        .category-filters {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .filter-btn {
          padding: 8px 16px;
          border-radius: var(--border-radius-full);
          background: var(--bg-primary);
          color: var(--text-secondary);
          font-weight: 500;
          font-size: 0.9rem;
        }
        .filter-btn:hover {
          background: var(--accent-primary);
          color: white;
        }
        .filter-btn.active {
          background: var(--gradient-main);
          color: white;
          box-shadow: var(--shadow-sm);
        }

        .no-results {
          text-align: center;
          padding: 60px 0;
          color: var(--text-secondary);
        }
        .no-results button {
          margin-top: 20px;
        }
      `}</style>
    </div>
  );
};

export default Events;
