import { useState } from "react";
import "../pagesCSS/Stores.css";

const storesData = [
  {
    name: "Soni Opticals",
    location: "Jawahar Chowk",
    address: "Main Road, Jawahar Chowk",
  },
  {
    name: "Taran Opticians",
    location: "New Market",
    address: "New Market Road",
  },
  {
    name: "Chashma Ghar",
    location: "Gulmohar",
    address: "Gulmohar Road",
  },
  {
    name: "Sudha Optical",
    location: "Bawadiyakalan",
    address: "Bawadiyakalan Road",
  },
  {
    name: "Deepak Opticals",
    location: "Yasodha Parisar",
    address: "Near Perfect Plaza, Yasodha Parisar",
  },
  {
    name: "Jain Opticals",
    location: "MP Nagar",
    address: "Specialized optical shop and eye care center",
  },
  {
    name: "Monica Opticals",
    location: "Ashoka Garden",
    address:
      "Highly recommended for attentive staff, sanitised facilities, and good service",
  },
  {
    name: "Elite Opticals",
    location: "Ashoka Garden",
    address: "Specializes in frames and contact lenses",
  },
];

const locations = [
  "All",
  "Jawahar Chowk",
  "New Market",
  "Gulmohar",
  "Bawadiyakalan",
  "Yasodha Parisar",
  "MP Nagar",
  "Ashoka Garden",
];

const Stores = () => {
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredStores =
    selectedLocation === "All"
      ? storesData
      : storesData.filter(
          (store) => store.location === selectedLocation
        );

  return (
    <div className="stores-page">
      <h1 className="stores-title">STORES</h1>

      <div className="stores-container">
        <aside className="stores-filter">
          <h3>Filter by Location</h3>
          {locations.map((loc) => (
            <button
              key={loc}
              className={`filter-btn ${
                selectedLocation === loc ? "active" : ""
              }`}
              onClick={() => setSelectedLocation(loc)}
            >
              {loc}
            </button>
          ))}
        </aside>

        <section className="stores-list">
          {filteredStores.map((store, index) => (
            <div key={index} className="store-card">
              <h2>{store.name}</h2>
              <p>{store.address}</p>
              <span className="store-location">{store.location}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Stores;
