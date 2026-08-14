import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./OrderDetails.css";

type Order = {
  orderId: string;
  orderDate: string;
  total: number;
  status: string;
  paymentMethod: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: {
    id: number;
    name: string;
    image: string;
    price: number;
    quantity: number;
  }[];
};

function OrderDetails() {
  const { orderId } = useParams();
  const { user } = useAuth();

  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!user || !orderId) {
      return;
    }

    const savedOrders = localStorage.getItem("bluePetalOrders");

    if (!savedOrders) {
      return;
    }

    try {
      const allOrders: Order[] = JSON.parse(savedOrders);

      const foundOrder = allOrders.find(
        (item) =>
          item.orderId === orderId &&
          item.customer.email === user.email
      );

      setOrder(foundOrder || null);
    } catch (error) {
      console.error("Failed to load order:", error);
      setOrder(null);
    }
  }, [orderId, user]);

  if (!user) {
    return (
      <section className="order-details-page">
        <div className="order-details-message">
          <h1>Please Log In</h1>

          <p>
            You need to be logged in to view your order.
          </p>

          <Link to="/login">
            Go to Login →
          </Link>
        </div>
      </section>
    );
  }

  if (!order) {
    return (
      <section className="order-details-page">
        <div className="order-details-message">
          <h1>Order Not Found</h1>

          <p>
            We couldn't find this order in your account.
          </p>

          <Link to="/account">
            ← Back to My Orders
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="order-details-page">

      <div className="order-details-heading">
        <p>ORDER DETAILS</p>

        <h1>Your Order</h1>

        <span>
          Thank you for choosing Blue Petal Studio.
        </span>
      </div>

      <div className="order-details-content">

        <div className="order-main-card">

          <div className="order-top">

            <div>
              <span>ORDER ID</span>
              <strong>{order.orderId}</strong>
            </div>

            <div>
              <span>ORDER DATE</span>
              <strong>
                {new Date(order.orderDate).toLocaleDateString(
                  "en-IN"
                )}
              </strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong>{order.status}</strong>
            </div>

          </div>

          <div className="order-section">

            <h2>Items</h2>

            <div className="order-products">

              {order.items.map((item) => (
                <div
                  className="order-product"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="order-product-info">
                    <h3>{item.name}</h3>

                    <p>
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                </div>
              ))}

            </div>

          </div>

          <div className="order-section">

            <h2>Delivery Address</h2>

            <div className="delivery-address">

              <strong>{order.customer.name}</strong>

              <p>{order.customer.phone}</p>

              <p>{order.customer.email}</p>

              <p>{order.customer.address}</p>

              <p>{order.customer.area}</p>

              <p>
                {order.customer.city},{" "}
                {order.customer.state} -{" "}
                {order.customer.pincode}
              </p>

            </div>

          </div>

          <div className="order-section">

            <h2>Payment</h2>

            <div className="payment-info">
              <span>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>

          </div>

          <div className="order-total">

            <span>Total</span>

            <strong>
              ₹{order.total}
            </strong>

          </div>

        </div>

      </div>

      <Link
        to="/account"
        className="back-to-orders"
      >
        ← Back to My Orders
      </Link>

    </section>
  );
}

export default OrderDetails;