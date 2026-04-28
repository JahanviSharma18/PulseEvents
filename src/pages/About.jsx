import React from 'react';
import SEO from '../components/SEO';

const About = () => {
  return (
    <div className="page about-page">
      <SEO 
        title="About EventHub - Our Mission & Vision" 
        description="Learn about EventHub, the platform dedicated to bringing college students together through unforgettable events."
        analyticsLabel="About_Page"
      />

      <div className="container" style={{ maxWidth: '800px', padding: '60px 20px' }}>
        <h1 className="section-title">About <span>EventHub</span></h1>
        
        <div className="about-content">
          <p className="lead-text">EventHub is the premier platform connecting college students with the most exciting events happening around them.</p>
          
          <div className="mission-box">
            <h2>Our Mission</h2>
            <p>To break down the barriers between students and unforgettable experiences. We believe that college is about more than just academics; it's about the connections, the culture, and the memories you make along the way.</p>
          </div>

          <h2>Why We Started</h2>
          <p>We noticed a gap in how students discover events. With information scattered across group chats, bulletin boards, and social media, it was easy to miss out. EventHub was created to centralize event discovery, providing a aesthetic, easy-to-use platform that Gen Z loves.</p>

          <h2>For Organizers</h2>
          <p>Are you hosting a campus fest or a local workshop? EventHub gives you the tools to reach thousands of potential attendees. Our platform is optimized for conversions, ensuring that your event gets the visibility and attendance it deserves.</p>
        </div>
      </div>

      <style>{`
        .lead-text {
          font-size: 1.4rem;
          color: var(--text-primary);
          margin-bottom: 40px;
          text-align: center;
          font-weight: 500;
        }
        .mission-box {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%);
          padding: 40px;
          border-radius: var(--border-radius-lg);
          margin-bottom: 40px;
          border: 1px solid rgba(139, 92, 246, 0.1);
        }
        .about-content h2 {
          color: var(--accent-primary);
          margin-bottom: 16px;
        }
        .about-content p {
          font-size: 1.1rem;
          margin-bottom: 30px;
          line-height: 1.8;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default About;
