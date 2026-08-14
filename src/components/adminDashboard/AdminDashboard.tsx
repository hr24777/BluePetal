import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

type Order = {
  orderId: string;
  customer: {
    name: string;
  };
  total: number;
  status: string;
  orderDate: string;
};

function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem("bluePetalOrders");

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "Order Confirmed" ||
      order.status === "Preparing"
  ).length;

  const shippedOrders = orders.filter(
    (order) =>
      order.status === "Ready to Ship" ||
      order.status === "Shipped"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(b.orderDate).getTime() -
        new Date(a.orderDate).getTime()
    )
    .slice(0, 5);

  return (
    <section className="admin-dashboard">
      <div className="dashboard-heading">
        <p>BLUE PETAL STUDIO</p>

        <h1>Admin Dashboard</h1>

        <span>
          A quick overview of your orders.
        </span>
      </div>

      <div className="dashboard-stats">

        <div className="stat-card">
          <span>Total Orders</span>
          <strong>{totalOrders}</strong>
        </div>

        <div className="stat-card">
          <span>Pending Orders</span>
          <strong>{pendingOrders}</strong>
        </div>

        <div className="stat-card">
          <span>Shipped Orders</span>
          <strong>{shippedOrders}</strong>
        </div>

        <div className="stat-card">
          <span>Delivered Orders</span>
          <strong>{deliveredOrders}</strong>
        </div>

      </div>

      <div className="recent-orders">

        <div className="recent-orders-header">
          <div>
            <p>ORDERS</p>

            <h2>Recent Orders</h2>
          </div>

          <Link to="/admin/orders">
            View All Orders →
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="dashboard-empty">
            <h3>No orders yet</h3>

            <p>
              Your recent COD orders will appear here.
            </p>
          </div>
        ) : (
          <div className="recent-orders-list">

            {recentOrders.map((order) => (
              <div
                className="recent-order"
                key={order.orderId}
              >
                <div>
                  <strong>{order.orderId}</strong>

                  <span>
                    {order.customer.name}
                  </span>
                </div>

                <span className="recent-order-total">
                  ₹{order.total}
                </span>

                <span className="recent-order-status">
                  {order.status}
                </span>

                <span className="recent-order-date">
                  {new Date(
                    order.orderDate
                  ).toLocaleDateString()}
                </span>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default AdminDashboard;