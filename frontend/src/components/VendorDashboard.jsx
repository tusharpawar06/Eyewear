import React, { useState } from "react";
import "../componentsCSS/VendorDashboard.css";

const VendorDashboard = () => {
  const [active, setActive] = useState("Orders");

  return (
    <div className="vendor-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Vendor Panel</h2>

        <ul className="menu">
          <li
            className={active === "Orders" ? "menu-item active" : "menu-item"}
            onClick={() => setActive("Orders")}
          >
            📦 Orders
          </li>

          <li
            className={active === "Manage Products" ? "menu-item active" : "menu-item"}
            onClick={() => setActive("Manage Products")}
          >
            🛒 Manage Products
          </li>

          <li
            className={active === "Sales Analytics" ? "menu-item active" : "menu-item"}
            onClick={() => setActive("Sales Analytics")}
          >
            📊 Sales Analytics
          </li>

          <li
            className={active === "Delivery Status" ? "menu-item active" : "menu-item"}
            onClick={() => setActive("Delivery Status")}
          >
            🚚 Delivery Status
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <h1>{active}</h1>

        <div className="content-box">
          {active === "Orders" && <p>View and manage customer orders.</p>}
          {active === "Manage Products" && <p>Add, update, or delete products.</p>}
          {active === "Sales Analytics" && <p>Analyze your sales performance.</p>}
          {active === "Delivery Status" && <p>Track delivery updates.</p>}
        </div>
      </main>
    </div>
  );
};

export default VendorDashboard;
