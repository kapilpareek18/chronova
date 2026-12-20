import Link from 'next/link';
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">Timeless Luxury Watches</h1>
        <p className="hero-subtitle">Crafted for elegance, designed for modern lifestyles.</p>
        <Link href="/products" className="cta-button">Explore Collection</Link>
      </div>
    </section>
  );
};

export default Hero;