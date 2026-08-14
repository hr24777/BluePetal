import { Link } from "react-router-dom";
import { products } from "../../data/products";
import "./Shop.css";

function Shop() {
  return (
    <section className="shop">
      <div className="shop-heading">
        <p className="shop-eyebrow">OUR SHOP</p>

        <h1>Made with love, chosen by you.</h1>

        <p className="shop-subtitle">
          Discover handmade pieces created to bring a little beauty into
          everyday moments.
        </p>
      </div>

      <div className="shop-grid">
        {products.map((product) => (
          <article className="shop-card" key={product.id}>
            <div className="shop-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="shop-card-content">
              <p className="shop-category">{product.category}</p>

              <h2>{product.name}</h2>

              <p className="shop-description">
                {product.description}
              </p>

              <div className="shop-card-bottom">
                <span className="shop-price">₹{product.price}</span>

                <Link to={`/product/${product.id}`}>
                  View Product →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Shop;