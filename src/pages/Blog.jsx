import React from 'react';
import { Link } from 'react-router-dom';
import { blogs } from '../data/blogs';
import SEO from '../components/SEO';

const Blog = () => {
  return (
    <div className="page blog-page">
      <SEO 
        title="EventHub Blog - College Event Tips & Guides" 
        description="Read the latest articles on how to choose events, survive college fests, and find the best experiences near you."
        keywords="college events blog, event tips, college fest guide"
        analyticsLabel="Blog_Listing_Page"
      />

      <div className="blog-header">
        <div className="container">
          <h1>PulseEvents <span>Insights</span></h1>
          <p>Tips, guides, and stories from the college event scene.</p>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-3">
          {blogs.map(blog => (
            <article key={blog.id} className="blog-card">
              <img src={blog.image} alt={blog.title} className="blog-image" />
              <div className="blog-content">
                <span className="blog-date">{blog.date}</span>
                <h2>{blog.title}</h2>
                <p>{blog.excerpt}</p>
                <div className="blog-footer">
                  <span className="blog-author">By {blog.author}</span>
                  <Link to={`/blog/${blog.id}`} className="read-more">Read More &rarr;</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .blog-header {
          background: var(--bg-secondary);
          padding: 60px 0;
          text-align: center;
          margin-bottom: 60px;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .blog-header h1 span {
          background: var(--gradient-main);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .blog-card {
          background: var(--bg-secondary);
          border-radius: var(--border-radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: transform 0.3s ease;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        .blog-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .blog-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        .blog-date {
          font-size: 0.9rem;
          color: var(--accent-primary);
          font-weight: 600;
          margin-bottom: 12px;
        }
        .blog-content h2 {
          font-size: 1.4rem;
          margin-bottom: 12px;
          line-height: 1.3;
        }
        .blog-content p {
          color: var(--text-secondary);
          margin-bottom: 24px;
          flex-grow: 1;
        }
        .blog-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 16px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .blog-author {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }
        .read-more {
          color: var(--accent-secondary);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default Blog;
