import "../pagesCSS/About.css";
// import aboutImg from "../assets/about.png";

const About = () => {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-text">
          <h1>ABOUT US</h1>
          <p>
            We are redefining eye care by blending modern design, premium
            quality, and advanced lens technology — all crafted to give you
            clarity, comfort, and confidence.
          </p>
        </div>

        {/* <div className="about-image">
          <img src={aboutImg} alt="About us" />
        </div> */}
      </section>

      {/* MISSION & VISION */}
      <section className="about-values">
        <div className="value-card">
          <h3>Our Mission</h3>
          <p>
            To make high-quality eyewear and contact lenses accessible to
            everyone, without compromising on style or eye health.
          </p>
        </div>

        <div className="value-card">
          <h3>Our Vision</h3>
          <p>
            To become a trusted global eyewear brand that empowers people to see
            better and live better.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-features">
        <h2>Why Choose Us</h2>

        <div className="features-grid">
          <div className="feature">
            <h4>Premium Quality</h4>
            <p>High-grade lenses with UV protection and comfort-first design.</p>
          </div>

          <div className="feature">
            <h4>Modern Designs</h4>
            <p>Minimal, stylish frames designed for everyday confidence.</p>
          </div>

          <div className="feature">
            <h4>Affordable Pricing</h4>
            <p>Transparent pricing without hidden costs.</p>
          </div>

          <div className="feature">
            <h4>Trusted Care</h4>
            <p>Backed by eye-care expertise and customer satisfaction.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
