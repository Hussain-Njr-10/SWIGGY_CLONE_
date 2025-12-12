import React, { useRef } from "react";
import "../styles/restaurantSlider.css";

export default function RestaurantSlider() {
  const sliderRef = useRef(null);

  const restaurants = [
    {
      name: "1411 Bar And Kitchen",
      img: "https://i.imgur.com/7b6rQGv.jpeg",
      rating: "4.3",
      cuisines: "North Indian • Continental",
      location: "Vile Parle East, Mumbai",
      price: "₹1700 for two",
      distance: "7.5 km",
      offer1: "Flat 15% off on pre-booking",
      offer2: "+ 1 more",
      bankOffer: "Up to 10% off with bank offers"
    },
    {
      name: "Cafe Coffee Day",
      img: "https://i.imgur.com/7yT8RNM.jpeg",
      rating: "3.9",
      cuisines: "Italian • Sindhi",
      location: "Phoenix Market City, Kurla West, Mumbai",
      price: "₹750 for two",
      distance: "2 km",
      bankOffer: "Up to 10% off with bank offers"
    },
    {
      name: "Pop Tate's",
      img: "https://i.imgur.com/7p3nK0p.jpeg",
      rating: "4.4",
      cuisines: "Chinese • Continental",
      location: "Trade Centre, BKC, Mumbai",
      price: "₹1900 for two",
      distance: "2.3 km",
      bankOffer: "Up to 10% off with bank offers"
    },
    {
      name: "Banana Leaf",
      img: "https://i.imgur.com/hprxw3k.jpeg",
      rating: "4.0",
      cuisines: "North Indian • South Indian",
      location: "R City Mall, Ghatkopar West, Mumbai",
      price: "₹800 for two",
      distance: "5.2 km",
      offer1: "Flat 20% off on pre-booking",
      offer2: "+ 2 more",
      bankOffer: "Up to 10% off with bank offers"
    }
  ];

  const scrollLeft = () => sliderRef.current.scrollBy({ left: -400, behavior: "smooth" });
  const scrollRight = () => sliderRef.current.scrollBy({ left: 400, behavior: "smooth" });

  return (
    <div className="rest-wrapper">
      <h2 className="rest-title">Discover best restaurants on Dineout</h2>

      <div className="rest-slider-container">
        <button className="rest-arrow left" onClick={scrollLeft}>←</button>

        <div className="rest-slider" ref={sliderRef}>
          {restaurants.map((r, i) => (
            <div className="rest-card" key={i}>
              
              <div className="rest-img-wrap">
                <img src={r.img} alt={r.name} />
                <div className="rest-gradient"></div>

                <div className="rest-info-top">
                  <h3 className="rest-name">{r.name}</h3>
                  <span className="rest-rating">★ {r.rating}</span>
                </div>
              </div>

              <div className="rest-details">
                <div className="rest-row">
                  <span>{r.cuisines}</span>
                  <span>{r.price}</span>
                </div>

                <div className="rest-row">
                  <span>{r.location}</span>
                  <span>{r.distance}</span>
                </div>

                <div className="rest-tag">🪑 Table booking</div>

                {r.offer1 && (
                  <div className="rest-offer-box">
                    <span className="rest-offer-1">💥 {r.offer1}</span>
                    <span className="rest-offer-2">{r.offer2}</span>
                  </div>
                )}

                <div className="rest-bank-offer">{r.bankOffer}</div>
              </div>

            </div>
          ))}
        </div>

        <button className="rest-arrow right" onClick={scrollRight}>→</button>
      </div>
    </div>
  );
}
