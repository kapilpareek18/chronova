import React from 'react';

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <h2 className="section-title">Customer Reviews</h2>
      <div className="testimonials-grid">
        <div className="testimonial-card">
          <p className="testimonial-text">"The Rolex Submariner exceeded my expectations. Perfect blend of luxury and functionality."</p>
          <p className="testimonial-author">- John Smith</p>
        </div>
        <div className="testimonial-card">
          <p className="testimonial-text">"Chronova's collection is stunning. The craftsmanship is unparalleled."</p>
          <p className="testimonial-author">- Sarah Johnson</p>
        </div>
        <div className="testimonial-card">
          <p className="testimonial-text">"I love my Omega Speedmaster. It's a masterpiece of precision engineering."</p>
          <p className="testimonial-author">- Michael Brown</p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;