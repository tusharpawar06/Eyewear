import React from "react";
import "../componentsCSS/Product.css";
import g1 from "../assets/glasses.png";

const products = [
  { id: 1, name: "Round Classic", price: "₹2,499", image: g1 },
  { id: 2, name: "Urban Frame", price: "₹2,999", image: g1 },
  { id: 3, name: "Retro Vision", price: "₹3,199", image: g1 },
  { id: 4, name: "Minimal Black", price: "₹2,799", image: g1 },
  { id: 5, name: "Bold Edge", price: "₹3,499", image: g1 },
  { id: 6, name: "Daily Wear", price: "₹2,299", image: g1 },
  { id: 7, name: "Casual Wear", price: "₹1,299", image: g1 },
  { id: 8, name: "Fashion Wear", price: "₹3,299", image: g1 },
];

const Products = () => {
  return (
    <section className="products">
      <h2 className="products-title">Our Trendy Collection</h2>

      <div className="products-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} className="product-image" />

            <h3 className="product-name">{item.name}</h3>
            <p className="product-price">{item.price}</p>

            <div className="product-actions">
              <button className="btn-outline">View Details</button>
              <button className="btn-solid">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;
