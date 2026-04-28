import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import SEO from '../components/SEO';
import { ArrowLeft, CalendarDays, User } from 'lucide-react';

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  if (!blog) {
    return (
      <div className="page container" style={{paddingTop: '120px', textAlign: 'center'}}>
        <h2>Article not found</h2>
        <Link to="/blog" className="btn btn-primary" style={{marginTop: '20px'}}>Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="page blog-detail-page">
      <SEO 
        title={`${blog.title} | PulseEvents Insights`} 
        description={blog.excerpt}
      />
      
      <div className="blog-hero">
        <div className="blog-hero-bg">
          <img src={blog.image} alt={blog.title} />
          <div className="overlay"></div>
        </div>
        <div className="container blog-hero-content">
          <Link to="/blog" className="back-link"><ArrowLeft size={16} /> Back to Insights</Link>
          <h1>{blog.title}</h1>
          <div className="meta">
            <span><CalendarDays size={16} /> {blog.date}</span>
            <span><User size={16} /> {blog.author}</span>
          </div>
        </div>
      </div>

      <div className="container blog-body">
        <div className="content glass-panel">
          <p className="lead">{blog.excerpt}</p>
          <div className="article-text">
            <p>Welcome to the full article! The PulseEvents team is thrilled to share these insights with you. Organizing your college experience whether it's an indie rock concert or a massive hackathon requires knowing exactly what to look for and how to prepare.</p>
            <p>In this guide, we explore the essential best practices that students swear by. From securing early-bird tickets using your student email, to finding the deepest discounts, and networking with key organizers, everything you need is right here.</p>
            <h3>Key Takeaway</h3>
            <p>Always stay subscribed to the PulseEvents newsletter to never miss a secret drop. Your next unforgettable vibe is just a click away.</p>
          </div>
        </div>
      </div>

      <style>{`
        .blog-detail-page {
          padding-bottom: 100px;
        }
        .blog-hero {
          position: relative;
          height: 60vh;
          min-height: 400px;
          display: flex;
          align-items: flex-end;
          padding-bottom: 60px;
        }
        .blog-hero-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 0;
        }
        .blog-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .blog-hero-bg .overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(to bottom, rgba(24, 13, 18, 0.2), rgba(24, 13, 18, 1));
        }
        .blog-hero-content {
          position: relative;
          z-index: 1;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          margin-bottom: 24px;
          font-weight: 600;
        }
        .back-link:hover {
          color: white;
        }
        .blog-hero-content h1 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          margin-bottom: 24px;
          line-height: 1.1;
        }
        .meta {
          display: flex;
          gap: 24px;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .meta span {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .blog-body {
          margin-top: -30px;
          position: relative;
          z-index: 2;
        }
        .content {
          background: var(--bg-secondary);
          padding: 60px;
          border-radius: var(--border-radius-lg);
          max-width: 800px;
          margin: 0 auto;
        }
        .lead {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          font-weight: 500;
          line-height: 1.8;
        }
        .article-text p {
          margin-bottom: 24px;
          font-size: 1.1rem;
          line-height: 1.8;
        }
        .article-text h3 {
          font-size: 1.8rem;
          margin-top: 40px;
          margin-bottom: 20px;
          color: var(--accent-secondary);
        }
        
        @media (max-width: 768px) {
          .content { padding: 30px 20px; }
        }
      `}</style>
    </div>
  );
};

export default BlogDetail;
