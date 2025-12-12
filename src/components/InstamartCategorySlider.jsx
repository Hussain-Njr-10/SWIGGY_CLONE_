import React, { useRef } from "react";
import "../styles/InstamartCategorySlider.css";

export default function InstamartCategorySlider() {
  const scrollRef = useRef(null);

  const categories = [
    {
      name: "Fresh Vegetables",
      img: "../public/images1.jpeg",
    },
    {
      name: "Fresh Fruits",
      img: "../public/images2.jpeg",
    },
    {
      name: "Dairy, Bread and Eggs",
      img: "../public/images3.jpeg",
    },
    {
      name: "Rice, Atta and Dals",
      img: "../public/images4.jpeg",
    },
    {
      name: "Masalas and Dry Fruits",
      img: "https://i.imgur.com/byf0Qn6.png",
    },
    {
      name: "Oils and Ghee",
      img: "https://i.imgur.com/4PSFECt.png",
    },
    {
      name: "Munchies",
      img: "https://i.imgur.com/kpVL1XC.png",
    },
    {
      name: "Sweet Tooth",
      img: "https://i.imgur.com/Uj2qQwM.png",
    },
    {
      name: "Cold Drinks & Juices",
      img: "https://i.imgur.com/Ycw1Oo3.png",
    },
  ];

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="insta-wrapper">
      <h2 className="insta-title">Shop groceries on Instamart</h2>

      <div className="insta-slider-container">
        <button className="arrow-btn left" onClick={scrollLeft}>
          ←
        </button>

        <div className="insta-slider" ref={scrollRef}>
          {categories.map((c, i) => (
            <div className="insta-card" key={i}>
              <div className="insta-img-wrap">
                <img src={c.img} alt={c.name} />
              </div>
              <p className="insta-card-title">{c.name}</p>
            </div>
          ))}
        </div>

        <button className="arrow-btn right" onClick={scrollRight}>
          →
        </button>
      </div>
    </div>
  );
}
