import React from "react";
import "../componentsCSS/Hero.css";
import glasses from "../assets/glasses.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg-text">EYEWEAR</div>

      <div className="hero-image-wrapper fade-in">
        <img src={glasses} alt="Glasses" className="hero-image" />
      </div>
    </section>
  );
};

export default Hero;
