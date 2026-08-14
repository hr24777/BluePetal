import "./FeaturedCollection.css";
import candleImage from "../../assets/images/Candle.png";
import resinImage from "../../assets/images/Resin.png";
import giftImage from "../../assets/images/Gift.jpg";

function FeaturedCollection() {
  const products = [
    {
      name: "Sunflower Candle",
      description: "A warm floral candle handmade with care.",
      price: "₹699",
      image: candleImage,
    },
    {
      name: "Botanical Pendant",
      description: "A delicate keepsake with a real preserved flower.",
      price: "₹599",
      image: resinImage,
    },
    {
      name: "Floral Gift Set",
      description: "A thoughtful handmade collection for someone special.",
      price: "₹899",
      image: giftImage,
    },
  ];

  return (
    <section className="featured-collection">
      <div className="featured-heading">
        <p className="featured-eyebrow">FEATURED COLLECTION</p>

        <h2>Made to be remembered.</h2>

        <p className="featured-subtitle">
          A few of our most-loved handmade pieces.
        </p>
      </div>

      <div className="featured-grid">
        {products.map((product) => (
          <div className="featured-card" key={product.name}>
            <div className="featured-image">
              <span>✿</span>
            </div>

            <div className="featured-content">
              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="featured-bottom">
                <span className="featured-price">{product.price}</span>

                <a href="/shop">View Product →</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="featured-button-wrapper">
        <a href="/shop" className="featured-button">
          View Full Collection
        </a>
      </div>
    </section>
  );
}

export default FeaturedCollection;