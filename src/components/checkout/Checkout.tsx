import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../../context/AuthContext";

import "./Checkout.css";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
   const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
   email: user?.email || "",
    address: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });
useEffect(() => {
  if (user?.email) {
    setFormData((previous) => ({
      ...previous,
      email: user.email,
    }));
  }
}, [user]);
  const [error, setError] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.address ||
      !formData.area ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      setError("Please fill in all required details.");
      return;
    }

    if (formData.phone.length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }

    if (formData.pincode.length !== 6) {
      setError("Please enter a valid 6-digit PIN code.");
      return;
    }
 const orderId = `BPS-${Date.now()}`;

const newOrder = {
  orderId,

  customer: {
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    address: formData.address,
    area: formData.area,
    city: formData.city,
    state: formData.state,
    pincode: formData.pincode,
  },

  items: cartItems,

  total: cartTotal,

  paymentMethod: "Cash on Delivery",

  status: "Order Confirmed",

  orderDate: new Date().toISOString(),
};

const existingOrders = JSON.parse(
  localStorage.getItem("bluePetalOrders") || "[]"
);

existingOrders.push(newOrder);

localStorage.setItem(
  "bluePetalOrders",
  JSON.stringify(existingOrders)
);

localStorage.setItem(
  "bluePetalOrderId",
  orderId
);
    clearCart();

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <section className="checkout-page">
        <div className="checkout-heading">
          <p>CHECKOUT</p>

          <h1>Your cart is empty</h1>

          <span>
            Add something beautiful before proceeding to checkout.
          </span>
        </div>

        <div className="cart-empty">
          <h2>Nothing to checkout yet.</h2>

          <Link to="/shop" className="continue-shopping">
            Continue Shopping →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <p>CHECKOUT</p>

        <h1>Complete your order</h1>

        <span>
          A few details, and your handmade pieces will be on their way.
        </span>
      </div>

      <form
        className="checkout-content"
        onSubmit={handleSubmit}
      >
        {/* CUSTOMER INFORMATION */}

        <div className="checkout-form">

          <div className="checkout-section">
            <h2>Customer Information</h2>

            <div className="form-group">
              <label htmlFor="name">Full Name *</label>

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="phone">
                  Mobile Number *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your mobile number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  readOnly={!!user}
                />
              </div>

            </div>
          </div>

          {/* DELIVERY ADDRESS */}

          <div className="checkout-section">
            <h2>Delivery Address</h2>

            <div className="form-group">
              <label htmlFor="address">
                House / Flat / Building *
              </label>

              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                placeholder="House number, building name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="area">
                Street / Area *
              </label>

              <input
                id="area"
                name="area"
                type="text"
                value={formData.area}
                onChange={handleChange}
                placeholder="Street, locality or area"
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="city">City *</label>

                <input
                  id="city"
                  name="city"
                  type="text"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State *</label>

                <input
                  id="state"
                  name="state"
                  type="text"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                />
              </div>

              <div className="form-group">
                <label htmlFor="pincode">
                  PIN Code *
                </label>

                <input
                  id="pincode"
                  name="pincode"
                  type="text"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="PIN Code"
                />
              </div>

            </div>
          </div>

          {/* PAYMENT */}

          <div className="checkout-section">
            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={formData.payment === "cod"}
                onChange={handleChange}
              />

              <span>
                <strong>Cash on Delivery</strong>

                <small>
                  Pay when your order arrives.
                </small>
              </span>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="online"
                checked={formData.payment === "online"}
                onChange={handleChange}
              />

              <span>
                <strong>Online Payment</strong>

                <small>
                  Pay securely online.
                </small>
              </span>
            </label>
          </div>

          {/* ERROR */}

          {error && (
            <p className="checkout-error">
              {error}
            </p>
          )}

        </div>

        {/* ORDER SUMMARY */}

        <aside className="checkout-summary">

          <h2>Your Order</h2>

          <div className="checkout-products">

            {cartItems.map((item) => (
              <div
                className="checkout-product"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h3>{item.name}</h3>

                  <p>
                    Qty: {item.quantity}
                  </p>
                </div>

                <span>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

          </div>

          <div className="checkout-divider"></div>

          <div className="checkout-total-row">
            <span>Subtotal</span>

            <span>₹{cartTotal}</span>
          </div>

          <div className="checkout-total-row">
            <span>Shipping</span>

            <span>Calculated at checkout</span>
          </div>

          <div className="checkout-divider"></div>

          <div className="checkout-final-total">
            <span>Total</span>

            <span>₹{cartTotal}</span>
          </div>

          <button
            type="submit"
            className="place-order-button"
          >
            Place Order
          </button>

          <Link
            to="/cart"
            className="back-to-cart"
          >
            ← Back to Cart
          </Link>

        </aside>
      </form>
    </section>
  );
}

export default Checkout;