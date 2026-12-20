import React from 'react';

const Newsletter = () => {
  return (
    <section id="newsletter" className="newsletter-section">
      <div className="newsletter-container">
        <h2 className="section-title">Stay Updated</h2>
        <p className="newsletter-text">Subscribe to our newsletter for the latest luxury watch releases and exclusive offers.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" className="newsletter-input" />
          <button className="subscribe-button">Subscribe</button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;