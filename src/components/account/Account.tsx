import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Account.css";

function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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