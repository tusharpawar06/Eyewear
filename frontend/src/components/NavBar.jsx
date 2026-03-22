import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../componentsCSS/NavBar.css";
import Logo from "./Logo";

const NavBar = () => {
  const [showLoginMenu, setShowLoginMenu] = useState(false);
  const loginRef = useRef(null);
  const navigate = useNavigate();

  // CENTER NAV ITEMS (NO CART HERE)
  const navItems = [
    { name: "Glasses", path: "/glasses" },
    { name: "Sunglasses", path: "/sunglasses" },
    { name: "Lenses", path: "/lenses" },
    { name: "Stores", path: "/stores" },
    { name: "About", path: "/about" }
  ];

  // Close login dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (loginRef.current && !loginRef.current.contains(e.target)) {
        setShowLoginMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Login handlers
  const handleCustomerLogin = () => {
    setShowLoginMenu(false);
    navigate("/login/customer");
  };

  const handleVendorLogin = () => {
    setShowLoginMenu(false);
    navigate("/login/vendor");
  };

  return (
    <header className="navbar-header">
      <nav className="navbar-container">
        
        {/* LEFT - LOGO */}
        <div className="navbar-left">
          <Link to="/">
            <Logo />
          </Link>
        </div>

        {/* CENTER - NAV MENU */}
        <div className="navbar-center">
          <ul className="navbar-menu">
            {navItems.map((item) => (
              <li key={item.name} className="navbar-item">
                <Link to={item.path} className="navbar-link">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT - LOGIN & CART */}
        <div className="navbar-right">
          
          {/* LOGIN */}
          <div className="login-wrapper" ref={loginRef}>
            <button
              className="login-btn"
              onClick={() => setShowLoginMenu((prev) => !prev)}
            >
              Log In <span className="login-dash">—</span>
            </button>

            {showLoginMenu && (
              <div className="login-dropdown">
                <button
                  className="login-option"
                  onClick={handleCustomerLogin}
                >
                  👤 Customer Login
                </button>

                <button
                  className="login-option"
                  onClick={handleVendorLogin}
                >
                  🏪 Vendor Login
                </button>
              </div>
            )}
          </div>

          {/* CART */}
          <Link to="/cart" className="cart">
            <span className="cart-text">Cart</span>
            <span className="cart-count">(0)</span>
          </Link>

        </div>
      </nav>
    </header>
  );
};

export default NavBar;
