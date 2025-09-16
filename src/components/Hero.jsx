import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Order Food from the Best Restaurants</h1>
        <p>Delicious meals delivered to your doorstep, fast and fresh.</p>
        <div className="hero-search">
          <input type="text" placeholder="Search for food or restaurants..." />
          <button>Search</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
