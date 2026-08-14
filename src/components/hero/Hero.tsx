import logo from "../../assets/images/logo.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">
          HANDCRAFTED • THOUGHTFUL • TIMELESS
        </p>

        <h1>
          Little pieces of beauty,
          <br />
          made by hand.
        </h1>

        <p className="hero-description">
          Discover handcrafted candles, resin art and thoughtful gifts,
          created with care to make ordinary moments feel special.
        </p>

        <div className="hero-buttons">
          <a href="/shop" className="hero-button primary">
            Explore Collection
          </a>

          <a href="/about" className="hero-button secondary">
            Our Story
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle"></div>

        <img
          src={logo}
          alt="Blue Petal Studio"
          className="hero-logo"
        />
      </div>
    </section>
  );
}

export default Hero;