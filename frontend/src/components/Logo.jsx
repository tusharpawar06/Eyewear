import React from "react";
import logoImg from "../assets/logo2.png"; 

const Logo = () => {
  return (
    <div className="logo-container">
      <img 
        src={logoImg} 
        alt="Eyewear Logo" 
        className="navbar-logo-img" 
      />
    </div>
  );
};

export default Logo;