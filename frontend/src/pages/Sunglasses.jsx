import { useState } from "react";
import "../pagesCSS/Sunglasses.css";

import bannerImg from "../assets/sunglasses.png";
import productImg from "../assets/glasses.png";

const sunglassesData = [
  {
    name: "Classic Aviator",
    size: "Large",
    price: 4200,
    old: 5200,
    lens: "Polarized",
    uv: "UV400",
  },
  {
    name: "Wayfarer Black",
    size: "Medium",
    price: 2600,
    old: 3200,
    lens: "Gradient",
    uv: "UV400",
  },
  {
    name: "Round Retro",
    size: "Small",
    price: 3000,
    old: 3700,
    lens: "Mirror",
    uv: "UV400",
  },
  {
    name: "Oversized Glam",
    size: "Large",
    price: 4800,
    old: 6000,
    lens: "Polarized",
    uv: "UV400",
  },
  {
    name: "Sport Wrap",
    size: "Medium",
    price: 3500,
    old: 4200,
    lens: "Anti-Glare",
    uv: "UV400",
  },
  {
    name: "Square Urban",
    size: "Medium",
    price: 2900,
    old: 3600,
    lens: "Gradient",
    uv: "UV400",
  },
];

const Sunglasses = () => {
  return (
    <div className="glasses-page">
      <h1 className="glasses-title">SUNGLASSES</h1>

      <div className="glasses-banner">
        <img src={bannerImg} alt="Sunglasses Banner" />
      </div>

      <div className="products-grid">
        {sunglassesData.map((item, index) => (
          <div key={index} className="product-card">
            <img src={productImg} alt={item.name} />

            <div className="product-info">
              <h3>{item.name}</h3>
              <p>Size: {item.size}</p>
              <p className="lens">
                {item.lens} • {item.uv}
              </p>

              <div className="price">
                ₹{item.price}
                <span className="old">₹{item.old}</span>
                <span className="off">
                  {Math.round(((item.old - item.price) / item.old) * 100)}%
                  OFF
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sunglasses;
