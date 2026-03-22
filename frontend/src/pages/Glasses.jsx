import { useState } from "react";
import "../pagesCSS/Glasses.css";

import glassesImg from "../assets/eyeglasses.png";

import productImg from "../assets/glasses.png";

const products = {
  eyeglasses: [
    { name: "Round Eyeglasses", size: "Medium", price: 3100, old: 3900 },
    { name: "Square Eyeglasses", size: "Large", price: 2800, old: 3500 },
    { name: "Rectangle Eyeglasses", size: "Small", price: 2200, old: 2800 },
    { name: "Cat Eye Eyeglasses", size: "Medium", price: 3300, old: 4000 },
    { name: "Aviator Eyeglasses", size: "Large", price: 4000, old: 4800 },
  ],
  sunglasses: [
    { name: "Round eyeglasses", size: "Medium", price: 4200, old: 5000 },
    { name: "Wayfarer eyeglasses", size: "Large", price: 2600, old: 3200 },
    { name: "Aviator eyeglasses", size: "Small", price: 3000, old: 3700 },
    { name: "Oversized eyeglasses", size: "Medium", price: 4800, old: 6000 },
  ],
  contacts: [
    { name: "Daily Contact Lenses", size: "Monthly", price: 999, old: 1299 },
    { name: "Monthly Contact Lenses", size: "Daily", price: 1499, old: 1899 },
    { name: "Colored Contact Lenses", size: "Monthly", price: 1999, old: 2499 }
  ],
};
  

const Glasses = () => {
  const [activeTab, setActiveTab] = useState("eyeglasses");

  return (
    <div className="glasses-page">
      {/* Heading */}
      <h1 className="glasses-title">GLASSES</h1>

      {/* Banner */}
      <div className="glasses-banner">
        <img src={glassesImg} alt="Glasses Banner" />
      </div>

      <div className="glasses-options">
        <button
          className={activeTab === "eyeglasses" ? "active" : ""}
          onClick={() => setActiveTab("eyeglasses")}
        >
          Eyeglasses
        </button>

        <button
          className={activeTab === "sunglasses" ? "active" : ""}
          onClick={() => setActiveTab("sunglasses")}
        >
          Sunglasses
        </button>

        <button
          className={activeTab === "contacts" ? "active" : ""}
          onClick={() => setActiveTab("contacts")}
        >
          Contact Lenses
        </button>
      </div>

      {/* PRODUCT CARDS WITH IMAGES */}
      <div className="products-grid">
        {products[activeTab].map((item, index) => (
          <div key={index} className="product-card">
            <img src={productImg} alt={item.name} />

            <div className="product-info">
              <h3>{item.name}</h3>
              <p>Size: {item.size}</p>

              <div className="price">
                ₹{item.price}
                <span className="old">₹{item.old}</span>
                <span className="off">
                  {Math.round(
                    ((item.old - item.price) / item.old) * 100
                  )}
                  % OFF
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Glasses;
