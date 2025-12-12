import React, { useState } from "react";
import "../styles/citiesGrid.css";
export default function CitiesGrid() {
  const [showMore, setShowMore] = useState(false);

  const cities = [
    "Bangalore", "Gurgaon", "Hyderabad", "Delhi",
    "Mumbai", "Pune", "Kolkata", "Chennai",
    "Ahmedabad", "Chandigarh", "Jaipur", "Kochi",
    "Coimbatore", "Lucknow", "Nagpur", "Vadodara",
    "Indore", "Guwahati", "Vizag", "Surat",
    "Dehradun", "Noida", "Ludhiana", "Trichy",
    "Vijayawada", "Kanpur", "Mysore", "Nashik"
  ];

  const initialCities = cities.slice(0, 10);
  const extraCities = cities.slice(10);

  return (
    <section className="cities-section">
      <h2 className="cities-title">Cities with food delivery</h2>

      <div className="cities-grid">
        {initialCities.map((city, i) => (
          <div key={i} className="city-card">
            Order food online in {city}
          </div>
        ))}

        {!showMore && (
          <div
            className="city-card show-more"
            onClick={() => setShowMore(true)}
          >
            Show More <span className="arrow">▼</span>
          </div>
        )}

        {showMore &&
          extraCities.map((city, i) => (
            <div key={i} className="city-card">
              Order food online in {city}
            </div>
          ))}

        {showMore && (
          <div
            className="city-card show-more"
            onClick={() => setShowMore(false)}
          >
            Show Less <span className="arrow">▲</span>
          </div>
        )}
      </div>
    </section>
  );
}
