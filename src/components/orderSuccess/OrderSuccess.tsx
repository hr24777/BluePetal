import { Link } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const orderId = localStorage.getItem("bluePetalOrderId");

  return (
    <section className="order-success">
      <div className="order-success-card">

        <div className="success-icon">✓</div>

        <p className="success-eyebrow">
          ORDER CONFIRMED
        </p>

        <h1>
          Thank you for your order!
        </h1>

        <p className="success-message">
          Your COD order has been placed successfully.
          <br />
          We’ll carefully prepare your handmade pieces
          and get them ready for their journey to you.
        </p>

        {orderId && (
          <div className="order-number">
            <span>Order ID</span>
            <strong>{orderId}</strong>
          </div>
        )}

        <div className="success-divider"></div>

        <div className="order-info">

          <div className="order-info-row">
            <span>Payment Method</span>
            <strong>Cash on Delivery</strong>
          </div>

          <div className="order-info-row">
            <span>Order Status</span>
            <strong>Order Confirmed</strong>
          </div>

        </div>

        <p className="success-note">
          Please keep your phone available for delivery updates.
        </p>

        <Link
          to="/shop"
          className="success-button"
        >
          Continue Shopping →
        </Link>

        <Link
          to="/"
          className="success-home"
        >
          ← Back to Home
        </Link>

      </div>
    </section>
  );
}

export default OrderSuccess;