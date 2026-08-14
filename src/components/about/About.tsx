import "./About.css";

function About() {
  return (
    <section className="about">
      <div className="about-content">
        <p className="about-eyebrow">OUR STORY</p>

        <h1>Made by hand, with a little piece of heart.</h1>

        <p className="about-intro">
          Blue Petal Studio was created from a simple love for beautiful,
          meaningful things.
        </p>

        <p>
          Every candle, resin piece, and thoughtful gift is handmade with care.
          We believe that the little things can hold the biggest feelings —
          whether it's a flower preserved from a special moment or a candle
          created to make an ordinary evening feel a little warmer.
        </p>

        <p>
          Our pieces are made slowly, thoughtfully, and with attention to the
          tiny details that make something truly yours.
        </p>

        <div className="about-signature">
          <span>Blue Petal Studio</span>
          <small>Handcrafted with love.</small>
        </div>
      </div>
    </section>
  );
}

export default About;