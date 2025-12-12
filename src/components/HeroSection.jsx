import React from 'react'
import '../styles/Herosection.css'


function HeroSection() {
  return (
    <section className="hero">
        <div className="hero-inner">
        <img
          className="hero-image-left"
          src="../public/Veggies_new.avif"
          alt="Hero"
        />
        <img 
          src="../public/Sushi_replace.avif" 
          alt="Right veggies" 
          className="hero-image-right" 
        />
      <div className="hero-content">
        <h1>Order food & groceries. Discover best restaurants. Swiggy it!</h1>

        <div className="hero-inputs">
          <input
            className="hero-input"
            placeholder="Enter your delivery location"
          />
          <input
            className="hero-input"
            placeholder="Search for restaurant, item or more"
          />
          </div>
          <div className="hero-cards">
  <div className="hero-card-1">
    <img 
    className='hero-card-image-1'
    src="../public/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.avif" 
    alt="food delivery" 
    />
    {/* <h3>FOOD DELIVERY</h3> */}
    {/* <p>FROM RESTAURANTS</p> */}
    {/* <span className="offer">UPTO 60% OFF</span> */}
  </div>
  <div className="hero-card-2">
    <img 
    className='hero-card-image-1'
    src="../public/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.avif" 
    alt="food delivery" 
    />
    {/* <h3>INSTAMART</h3>
    <p>INSTANT GROCERY</p>
    <span className="offer">UPTO 60% OFF</span> */}
  </div>
  <div className="hero-card-3">
    <img 
    className='hero-card-image-1'
    src="../public/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.avif" 
    alt="food delivery" 
    />
    {/* <h3>DINEOUT</h3>
    <p>EAT OUT & SAVE MORE</p>
    <span className="offer">UPTO 50% OFF</span> */}
  </div>
</div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection