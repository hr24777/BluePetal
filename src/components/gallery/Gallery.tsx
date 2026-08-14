import "./Gallery.css";
import candleImage from "../../assets/images/Candle.png";
import resinImage from "../../assets/images/Resin.png";
import giftImage from "../../assets/images/Gift.jpg";

function Gallery() {
  const galleryItems = [
    {
      title: "Sunflower Candles",
      image: candleImage,
    },
    {
      title: "Botanical Pendant",
      image: resinImage,
    },
    {
      title: "Floral Gift Set",
      image: giftImage,
    },
    {
      title: "Handmade with Love",
      image: candleImage,
    },
    {
      title: "Preserved Beauty",
      image: resinImage,
    },
    {
      title: "Thoughtful Gifting",
      image: giftImage,
    },
  ];

  return (
    <section className="gallery">
      <div className="gallery-heading">
        <p className="gallery-eyebrow">OUR GALLERY</p>

        <h1>Little moments, beautifully made.</h1>

        <p className="gallery-subtitle">
          A glimpse into the handmade pieces created at Blue Petal Studio.
        </p>
      </div>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <div className="gallery-item" key={item.title}>
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;