import "./Categories.css";

import candleImage from "../../assets/images/Candle.png";
import resinImage from "../../assets/images/Resin.png";
import giftImage from "../../assets/images/Gift.jpg";

function Categories() {
  const categories = [
    {
      title: "Candles",
      description: "Hand-poured candles made to bring warmth and calm.",
      image: candleImage,
    },
    {
      title: "Resin Art",
      description: "Beautiful handmade pieces created with resin and flowers.",
      image: resinImage,
    },
    {
      title: "Preserved Flowers",
      description: "Delicate flowers preserved to keep their beauty alive.",
      image: null,
    },
    {
      title: "Gifts",
      description: "Thoughtful handmade gifts for moments worth remembering.",
      image: giftImage,
    },
  ];

  return (
    <section className="categories">
      <div className="categories-heading">
        <p className="categories-eyebrow">OUR COLLECTIONS</p>

        <h2>What We Create</h2>

        <p className="categories-subtitle">
          Thoughtfully handmade, beautifully yours.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.title}>
            
            <div className="category-image">
              {category.image ? (
                <img src={category.image} alt={category.title} />
              ) : (
                <span>🌿</span>
              )}
            </div>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <a href="/shop">Explore →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;