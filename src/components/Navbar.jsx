import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    // Exact match for home, partial for others
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <Activity size={24} color="white" strokeWidth={3} />
          </div>
          <span>PulseEvents</span>
        </Link>
        
        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <Link to="/" className={isActive('/') ? 'active-link' : ''} onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/events" className={isActive('/events') ? 'active-link' : ''} onClick={() => setIsOpen(false)}>Explore</Link>
          <Link to="/blog" className={isActive('/blog') ? 'active-link' : ''} onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/about" className={isActive('/about') ? 'active-link' : ''} onClick={() => setIsOpen(false)}>About</Link>
          <div className="nav-actions-mobile">
            <Link to="/events" className="btn btn-primary" onClick={() => setIsOpen(false)}>Book Now</Link>
          </div>
        </div>

        <div className="nav-actions">
          <Link to="/events" className="btn btn-primary">Find Events</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background: rgba(24, 13, 18, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .navbar.scrolled {
          padding: 5px 0;
          box-shadow: var(--shadow-sm);
        }
        
        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
          transition: height 0.3s ease;
        }
        .navbar.scrolled .nav-container {
          height: 70px;
        }
        
        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1.6rem;
          font-weight: 800;
          letter-spacing: -0.03em;
        }
        .logo-icon {
          background: var(--gradient-main);
          border-radius: 10px;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(124, 58, 237, 0.3);
        }
        .logo span {
          color: var(--text-primary);
        }
        
        .nav-links {
          display: flex;
          gap: 32px;
        }
        .nav-links a {
          font-weight: 600;
          color: var(--text-secondary);
          position: relative;
        }
        .nav-links a:hover {
          color: var(--accent-primary);
        }
        .nav-links a.active-link {
          color: var(--accent-primary);
        }
        .nav-links a.active-link::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          width: 100%;
          height: 3px;
          background: var(--gradient-main);
          border-radius: var(--border-radius-full);
        }
        
        .nav-actions-mobile {
          display: none;
        }
        .mobile-menu-btn {
          display: none;
          background: none;
          color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .nav-actions { display: none; }
          .mobile-menu-btn { display: block; }
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--bg-secondary);
            flex-direction: column;
            padding: 30px 24px;
            box-shadow: var(--shadow-lg);
            clip-path: circle(0% at 100% 0);
            transition: clip-path 0.4s ease-out;
            visibility: hidden;
            height: 100vh;
          }
          .nav-links.active {
            clip-path: circle(150% at 100% 0);
            visibility: visible;
          }
          .nav-links a {
            font-size: 1.25rem;
            padding: 10px 0;
            border-bottom: 1px solid rgba(0,0,0,0.05);
          }
          .nav-links a.active-link::after {
            display: none;
          }
          .nav-actions-mobile {
            display: block;
            margin-top: 24px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
