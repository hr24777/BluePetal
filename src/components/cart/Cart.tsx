import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-heading">
          <p>YOUR CART</p>
          <h1>Your handmade pieces</h1>
          <span>
            Everything you've chosen, gathered in one place.
          </span>
        </div>

        <div className="cart-empty">
          <div className="cart-empty-icon">🛍️</div>

          <h2>Your cart is empty</h2>

          <p>
            Looks like you haven't added anything yet.
            <br />
            Find something beautiful to bring home.
          </p>

          <Link to="/shop" className="continue-shopping">
            Continue Shopping →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <p>YOUR CART</p>

        <h1>Your handmade pieces</h1>

        <span>
          Everything you've chosen, gathered in one place.
        </span>
      </div>

      <div className="cart-content">

        <div className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item.id}>

              <div className="cart-item-image">
                <img
                  src={item.image}
                  alt={item.name}
                />
              </div>

              <div className="cart-item-details">

                <p className="cart-item-category">
                  {item.category}
                </p>

                <h2>{item.name}</h2>

                <p className="cart-item-description">
                  {item.description}
                </p>

                <p className="cart-item-price">
                  ₹{item.price}
                </p>

                <div className="cart-item-actions">

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>
              </div>

            </article>
          ))}
        </div>

        <aside className="cart-summary">

          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal}</span>
          </div>

          <Link to="/checkout" className="checkout-button">
              Proceed to Checkout
          </Link>

          <Link
            to="/shop"
            className="continue-shopping-cart"
          >
            ← Continue Shopping
          </Link>

        </aside>

      </div>
    </section>
  );
}

export default Cart;