import { Link, useParams } from "react-router-dom";
import { products } from "../../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (product) => product.id === Number(id)
  );

  if (!product) {
    return (
      <section className="product-not-found">
        <h1>Product not found</h1>

        <p>
          Sorry, we couldn't find the product you're looking for.
        </p>

        <Link to="/shop">← Back to Shop</Link>
      </section>
    );
  }

  return (
    <section className="product-details">
      <div className="product-details-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-details-content">
        <p className="product-category">{product.category}</p>

        <h1>{product.name}</h1>

        <p className="product-price">₹{product.price}</p>

        <div className="product-divider"></div>

        <p className="product-description">
          {product.description}
        </p>

        <button
          className="add-to-cart"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <Link to="/shop" className="back-to-shop">
          ← Back to Shop
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;