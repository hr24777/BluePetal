import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import "./Account.css";

type Order = {
  orderId: string;
  orderDate: string;
  total: number;
  status: string;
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

function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
  if (!user) {
    setOrders([]);
    return;
  }

  const savedOrders = localStorage.getItem("bluePetalOrders");

  if (!savedOrders) {
    setOrders([]);
    return;
  }

  try {
    const allOrders: Order[] = JSON.parse(savedOrders);

    const userOrders = allOrders.filter(
      (order) => order.customer.email === user.email
    );

    setOrders(userOrders);
  } catch (error) {
    console.error("Failed to load orders:", error);
    setOrders([]);
  }
}, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <section className="account-page">
        <div className="account-login-message">
          <h1>Please Log In</h1>

          <p>
            You need to be logged in to view your account.
          </p>

          <Link to="/login">
            Go to Login →
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="account-page">
      <div className="account-heading">
        <p className="account-eyebrow">
          MY ACCOUNT
        </p>

        <h1>Welcome, {user.name}</h1>

        <span>
          Manage your account and keep track of your orders.
        </span>
      </div>

      <div className="account-content">

        <div className="account-card">
          <div className="account-card-heading">
            <p>ACCOUNT INFORMATION</p>
            <h2>Your Details</h2>
          </div>

          <div className="account-details">
            <div className="account-detail">
              <span>Name</span>
              <strong>{user.name}</strong>
            </div>

            <div className="account-detail">
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
          </div>
        </div>

        <div className="account-card">
          <div className="account-card-heading">
            <p>ORDERS</p>
            <h2>Your Orders</h2>
          </div>

{orders.length === 0 ? (
  <div className="account-empty-orders">
    <div className="account-order-icon">
      📦
    </div>

    <h3>No orders yet</h3>

    <p>
      Your orders will appear here after you
      place your first order.
    </p>

    <Link to="/shop">
      Start Shopping →
    </Link>
  </div>
) : (
  <div className="account-orders-list">
    {orders.map((order) => (
      <div className="account-order" key={order.orderId}>
        <div className="account-order-header">
          <div>
            <span>ORDER ID</span>
            <strong>{order.orderId}</strong>
          </div>

          <div>
            <span>DATE</span>
            <strong>
              {new Date(order.orderDate).toLocaleDateString("en-IN")}
            </strong>
          </div>

          <div>
            <span>STATUS</span>
            <strong>{order.status}</strong>
          </div>
        </div>

        <div className="account-order-items">
          {order.items.map((item) => (
            <div
              className="account-order-item"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <h4>{item.name}</h4>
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

        <div className="account-order-total">
          <span>Total</span>
          <strong>₹{order.total}</strong>
        </div>
        <Link to={`/order/${order.orderId}`} className="view-order-button">
           View Order →
        </Link>
      </div>
    ))}
  </div>
)}
        </div>

      </div>

      <button
        className="account-logout"
        onClick={handleLogout}
      >
        Logout
      </button>
    </section>
  );
}

export default Account;