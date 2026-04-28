import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, analyticsLabel }) => {
  // Simulate an analytics tracking push on component mount
  React.useEffect(() => {
    if (analyticsLabel) {
      console.log(`[Analytics] Page View: ${analyticsLabel}`);
      // e.g. window.dataLayer.push({ event: 'pageview', page: analyticsLabel });
    }
  }, [analyticsLabel]);

  return (
    <Helmet>
      <title>{title ? `${title} | EventHub` : 'EventHub | Discover & Book Best Events Near You'}</title>
      <meta name="description" content={description || 'Find and book the best college fests, workshops, and concerts near you.'} />
      {keywords && <meta name="keywords" content={keywords} />}
    </Helmet>
  );
};

export default SEO;
