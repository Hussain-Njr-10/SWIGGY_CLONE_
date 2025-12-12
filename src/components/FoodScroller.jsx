import React from 'react'
import '../styles/FoodScroller.css'

const foods = [
  { id: 1, name: "Idli", img: "../public/ration-rice-idli.jpg" },
  { id: 2, name: "Dosa", img: "../public/side-view-isometric-angle-crispy-600nw-2600398075.webp" },
  { id: 3, name: "Vada", img: "../public/mendu-wada-stall-lower-parel-mumbai-fast-food-4hw40rc.avif" },
  { id: 4, name: "Pizza", img: "../public/360_F_307651812_yiydVwvUeeZlTCuUs4E2aqsUMUlwIo86.jpg" },
  { id: 5, name: "Burger", img: "../public/360_F_321324549_3utrdpZOFdsyUElymaPhm5LXRyTpnteh.jpg" },
  // ...baaki Poha, Paratha, etc
];

const FoodScroller = () => {
  const scrollRef = React.useRef(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section className="food-section">
      <div className="food-header">
        <h2>Order our best food options</h2>
        <div className="food-arrows">
          <button onClick={scrollLeft} className="arrow-btn">{"<"}</button>
          <button onClick={scrollRight} className="arrow-btn">{">"}</button>
        </div>
      </div>

      <div className="food-scroll-wrapper" ref={scrollRef}>
        {foods.map((item) => (
          <div className="food-card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FoodScroller;