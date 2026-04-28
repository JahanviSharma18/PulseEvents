import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import EventCard from '../components/EventCard';
import { events } from '../data/events';
import { blogs } from '../data/blogs';
import { ArrowRight, Star, Music, Cpu, Palette, Presentation, Compass, CalendarCheck, Smile, MapPin } from 'lucide-react';

const Home = () => {
  const trendingEvents = events.filter(e => e.isTrending).slice(0, 4);
  const nearYouEvents = events.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)).slice(0, 4);
  const recentBlogs = blogs.slice(0, 3);

  return (
    <div className="page home-page">
      <SEO 
        title="Discover Your Next Vibe" 
        description="PulseEvents is the premier platform connecting students to epic college events, trending concerts, and career-boosting workshops. Book event tickets online easily."
        keywords="best college events near you, book event tickets online, college fests, buy concert tickets"
        analyticsLabel="Home_Page_V2"
      />

      {/* 1. Dynamic Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
        </div>
        <div className="container hero-content">
          <div className="trust-badge animate-float">
            <Star size={16} fill="#F59E0B" color="#F59E0B"/>
            <span>Trusted by 10,000+ students nationwide</span>
          </div>
          <h1>Discover Your Next <br/><span className="text-gradient">Unforgettable Vibe</span></h1>
          <p>Book tickets to the hottest college fests, exclusive tech workshops, and trending concerts near you. Your next epic memory is just a click away.</p>
          <div className="hero-actions">
            <Link to="/events" className="btn btn-primary">Find Events Near You</Link>
          </div>
        </div>
      </section>

      {/* 2. Offers Banner */}
      <div className="offers-banner">
        <div className="container">
          <p>🔥 <strong>Limited Time Offer:</strong> Get 20% off your first college fest ticket using code <strong>PULSE20</strong> at checkout!</p>
        </div>
      </div>

      {/* 3. Categories List */}
      <section className="categories-section container">
        <h2 className="sr-only">Browse by Category</h2>
        <div className="categories-wrapper hide-scrollbar">
          <Link to="/events" className="category-pill"><Music size={18} /> Music</Link>
          <Link to="/events" className="category-pill"><Cpu size={18} /> Tech</Link>
          <Link to="/events" className="category-pill"><Palette size={18} /> Cultural</Link>
          <Link to="/events" className="category-pill"><Presentation size={18} /> Workshops</Link>
          <Link to="/events" className="category-pill"><Smile size={18} /> Party</Link>
        </div>
      </section>

      {/* 4. Popular This Week */}
      <section className="popular-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title" style={{textAlign: 'left', marginBottom: '8px'}}>🔥 Popular This <span className="text-gradient">Week</span></h2>
            <p style={{color: 'var(--text-secondary)'}}>Grab these tickets before they sell out.</p>
          </div>
          <Link to="/events" className="view-all">View All Events <ArrowRight size={16} /></Link>
        </div>
        
        <div className="grid grid-2 grid-4">
          {trendingEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* 5. How It Works (SEO Focused) */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">Book Event Tickets Online in <span className="text-gradient">3 Steps</span></h2>
          <p className="section-subtitle">We make securing your spot at the best college events near you faster than ever.</p>
          
          <div className="grid grid-3 steps-grid">
            <div className="step-card glass-panel">
              <div className="step-icon"><Compass size={32} /></div>
              <h3>1. Explore</h3>
              <p>Browse our curated list of trending concerts, tech workshops, and college fests tailored to your interests.</p>
            </div>
            <div className="step-card glass-panel">
              <div className="step-icon"><CalendarCheck size={32} /></div>
              <h3>2. Book Quickly</h3>
              <p>Select your tickets and check out securely in seconds. No hidden fees, just seamless event booking.</p>
            </div>
            <div className="step-card glass-panel">
              <div className="step-icon"><Smile size={32} /></div>
              <h3>3. Enjoy the Vibe</h3>
              <p>Get your digital pass instantly. Show up, scan in, and create unforgettable memories with your friends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Events Near You */}
      <section className="near-you-section container">
        <div className="section-header">
          <div>
            <h2 className="section-title" style={{textAlign: 'left', marginBottom: '8px'}}><MapPin size={32} style={{display:'inline', verticalAlign:'bottom', color:'var(--accent-primary)'}}/> Best College Events <span className="text-gradient">Near You</span></h2>
            <p style={{color: 'var(--text-secondary)'}}>Based on your current campus location.</p>
          </div>
        </div>
        
        <div className="grid grid-2 grid-4">
          {nearYouEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* 7. Student Testimonials */}
      <section className="testimonials container">
        <h2 className="section-title">What the Tribe <span className="text-gradient">Says</span></h2>
        <div className="grid grid-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-secondary)" color="var(--accent-secondary)" />)}
              </div>
              <p>"PulseEvents completely changed my weekends! I found the best Indie Rock concert less than 2 miles from my dorm. The booking was instant!"</p>
              <div className="author">
                <div className="author-avatar">A</div>
                <div>
                  <strong>Alex D.</strong>
                  <span>Computer Science, Junior</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Blog / SEO Content Strategy Section */}
      <section className="blog-preview-section">
        <div className="container">
           <div className="section-header">
            <div>
              <h2 className="section-title" style={{textAlign: 'left', marginBottom: '8px'}}>College Event <span className="text-gradient">Guides & Tips</span></h2>
            </div>
            <Link to="/blog" className="view-all">Read More Insights <ArrowRight size={16} /></Link>
          </div>
          
          <div className="grid grid-3">
            {recentBlogs.map(blog => (
              <div key={blog.id} className="mini-blog-card">
                 <img src={blog.image} alt={blog.title} />
                 <div className="mini-blog-content">
                    <h4>{blog.title}</h4>
                    <Link to="/blog" className="read-link">Read article</Link>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter Lead Capture */}
      <section className="newsletter-cta">
        <div className="container newsletter-container glass-panel">
           <h2>Never Miss a Sell-Out Event</h2>
           <p>Join 10,000+ students getting weekly drops on secret parties, cheap concert tickets, and exclusive tech conferences.</p>
           <form className="inline-form" onSubmit={(e) => {e.preventDefault(); alert("Subscribed!");}}>
             <input type="email" placeholder="Enter your college email address..." required />
             <button type="submit" className="btn btn-primary">Join the List</button>
           </form>
        </div>
      </section>

      <style>{`
        /* Hero Styles */
        .hero {
          position: relative;
          padding: 120px 0 80px;
          text-align: center;
          overflow: hidden;
          min-height: 85vh;
          display: flex;
          align-items: center;
        }
        .hero-background {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(24, 13, 18, 0.5) 0%, rgba(24, 13, 18, 1) 100%), url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80');
          background-size: cover;
          background-position: center;
          z-index: 0;
          overflow: hidden;
        }
        .blob {
          position: absolute;
          filter: blur(80px);
          opacity: 0.5;
          animation: float 10s infinite ease-in-out alternate;
        }
        .blob-1 {
          top: -100px;
          left: -100px;
          width: 500px;
          height: 500px;
          background: var(--gradient-soft);
          border-radius: 50%;
        }
        .blob-2 {
          bottom: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: rgba(236, 72, 153, 0.15);
          border-radius: 50%;
          animation-delay: -5s;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
        }
        .trust-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          color: white;
          padding: 8px 16px;
          border-radius: var(--border-radius-full);
          font-size: 0.9rem;
          font-weight: 600;
          box-shadow: var(--shadow-sm);
          margin-bottom: 24px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .hero h1 {
          font-size: clamp(3rem, 5vw, 4.5rem);
          margin-bottom: 24px;
        }
        .hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .offers-banner {
          background: var(--gradient-main);
          color: white;
          text-align: center;
          padding: 12px 0;
          font-weight: 500;
        }
        
        .categories-section {
          margin-top: 40px;
          margin-bottom: 60px;
        }
        .categories-wrapper {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          padding: 10px 0;
        }
        .category-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          padding: 12px 24px;
          border-radius: var(--border-radius-full);
          font-weight: 600;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-primary);
          transition: transform 0.3s ease, border-color 0.3s ease;
          cursor: pointer;
          white-space: nowrap;
        }
        .category-pill:hover {
          transform: translateY(-3px);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 40px;
        }
        .view-all {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--accent-primary);
          font-weight: 700;
          margin-bottom: 12px;
        }
        .view-all:hover {
          color: var(--accent-secondary);
        }

        .popular-section, .near-you-section {
          margin-bottom: 100px;
        }

        .how-it-works {
          background-color: var(--bg-secondary);
          padding: 100px 0;
          margin-bottom: 100px;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .steps-grid {
          margin-top: 50px;
        }
        .step-card {
          padding: 40px 30px;
          text-align: center;
          border-radius: var(--border-radius-lg);
          background: var(--bg-primary); /* override glass if needed */
        }
        .step-icon {
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px;
          color: var(--accent-secondary);
          box-shadow: var(--shadow-md);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .step-card h3 {
          font-size: 1.5rem;
          margin-bottom: 16px;
        }

        .testimonials {
          margin-bottom: 100px;
        }
        .testimonial-card {
          background: var(--bg-secondary);
          padding: 30px;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .stars {
          display: flex;
          gap: 4px;
          margin-bottom: 20px;
        }
        .testimonial-card p {
          font-style: italic;
          color: var(--text-secondary);
          margin-bottom: 24px;
          font-size: 1.05rem;
        }
        .author {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .author-avatar {
          width: 48px;
          height: 48px;
          background: var(--gradient-main);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.2rem;
          border-radius: 50%;
        }
        .author strong {
          display: block;
          color: var(--text-primary);
        }
        .author span {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .blog-preview-section {
          background-color: var(--bg-primary);
          padding: 80px 0;
        }
        .mini-blog-card {
           background: var(--bg-secondary);
           border-radius: var(--border-radius-lg);
           overflow: hidden;
           box-shadow: var(--shadow-sm);
           transition: transform 0.3s ease;
           border: 1px solid rgba(255,255,255,0.05);
        }
        .mini-blog-card:hover {
           transform: translateY(-5px);
        }
        .mini-blog-card img {
           width: 100%;
           height: 180px;
           object-fit: cover;
        }
        .mini-blog-content {
           padding: 24px;
        }
        .mini-blog-content h4 {
           font-size: 1.2rem;
           margin-bottom: 16px;
           line-height: 1.4;
        }
        .read-link {
           color: var(--accent-primary);
           font-weight: 700;
        }

        .newsletter-cta {
          padding: 80px 0;
        }
        .newsletter-container {
          background: var(--gradient-glass);
          border: 1px solid var(--accent-primary);
          padding: 60px 40px;
          text-align: center;
          border-radius: var(--border-radius-lg);
          max-width: 800px;
        }
        .newsletter-container h2 {
          font-size: 2.2rem;
          margin-bottom: 16px;
        }
        .newsletter-container p {
          color: var(--text-secondary);
          margin-bottom: 30px;
          font-size: 1.1rem;
        }
        .inline-form {
          display: flex;
          gap: 12px;
          max-width: 500px;
          margin: 0 auto;
        }
        .inline-form input {
          flex-grow: 1;
        }

        @media (max-width: 768px) {
          .section-header { flex-direction: column; align-items: flex-start; gap: 16px; }
          .inline-form { flex-direction: column; }
        }
      `}</style>
    </div>
  );
};

export default Home;
