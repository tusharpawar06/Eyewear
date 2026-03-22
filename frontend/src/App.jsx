import './App.css';
import { Routes, Route, useLocation } from "react-router-dom";

import NavBar from "./components/NavBar.jsx";
import Hero from "./components/Hero";
import Products from "./components/Products";

import Glasses from "./pages/Glasses";
import Sunglasses from "./pages/Sunglasses";
import Lenses from "./pages/Lenses";
import Stores from "./pages/Stores";
import About from "./pages/About";
import VendorDashboard from "./components/VendorDashboard";
import Login from "./components/Login";
import Cart from "./components/Cart";


function App() {
  const location = useLocation();

  // Hide navbar on vendor pages
  const isVendorRoute = location.pathname.startsWith("/vendor");

  return (
    <div className="min-h-screen bg-white">
      {!isVendorRoute && <NavBar />}

      <Routes>
        {/* CUSTOMER HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Products />
            </>
          }
        />

        {/* CUSTOMER ROUTES */}
        <Route path="/glasses" element={<Glasses />} />
        <Route path="/sunglasses" element={<Sunglasses />} />
        <Route path="/lenses" element={<Lenses />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />

        {/* VENDOR ROUTE */}
        <Route path="/login/customer" element={<Login role="customer" />} />
        <Route path="/login/vendor" element={<Login role="vendor" />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        
      </Routes>
    </div>
  );
}

export default App;
