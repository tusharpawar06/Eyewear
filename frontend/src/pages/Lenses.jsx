import "../pagesCSS/Sunglasses.css";

import bannerImg from "../assets/lenses.png";
import productImg from "../assets/glasses.png";

const lensesData = [
  {
    name: "Daily Disposable Lenses",
    usage: "Daily",
    power: "-0.50 to -6.00",
    price: 999,
    old: 1299,
    type: "Clear Vision",
  },
  {
    name: "Monthly Contact Lenses",
    usage: "Monthly",
    power: "-1.00 to -8.00",
    price: 1499,
    old: 1899,
    type: "High Comfort",
  },
  {
    name: "Colored Contact Lenses",
    usage: "Monthly",
    power: "0.00 to -6.00",
    price: 1999,
    old: 2499,
    type: "Cosmetic",
  },
  {
    name: "Toric Contact Lenses",
    usage: "Monthly",
    power: "-1.25 to -7.50",
    price: 2499,
    old: 2999,
    type: "Astigmatism",
  },
  {
    name: "Silicone Hydrogel Lenses",
    usage: "Monthly",
    power: "-0.75 to -9.00",
    price: 2199,
    old: 2699,
    type: "Breathable",
  },
  {
    name: "Lens Care Solution",
    usage: "300 ml",
    power: "N/A",
    price: 499,
    old: 699,
    type: "Cleaning & Care",
  },
];

const Lenses = () => {
  return (
    <div className="glasses-page">
      <h1 className="glasses-title">LENSES</h1>

      <div className="glasses-banner">
        <img src={bannerImg} alt="Lenses Banner" />
      </div>

      <div className="products-grid">
        {lensesData.map((item, index) => (
          <div key={index} className="product-card">
            <img src={productImg} alt={item.name} />

            <div className="product-info">
              <h3>{item.name}</h3>

              <p className="lens">
                {item.type}
              </p>

              <p>Usage: {item.usage}</p>
              <p>Power: {item.power}</p>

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

export default Lenses;
