import { useEffect, useState } from "react";
import "./AdminOrders.css";

const orderStatuses = [
  "Order Confirmed",
  "Preparing",
  "Ready to Ship",
  "Shipped",
  "Delivered",
  "Cancelled",
];

type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
};

type Order = {
  orderId: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    area: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  status: string;
  orderDate: string;
};

function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
const [searchTerm, setSearchTerm] = useState("");
const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const savedOrders = localStorage.getItem("bluePetalOrders");

    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const updateOrderStatus = (
  orderId: string,
  newStatus: string
) => {
  const updatedOrders = orders.map((order) =>
    order.orderId === orderId
      ? { ...order, status: newStatus }
      : order
  );

  setOrders(updatedOrders);

  localStorage.setItem(
    "bluePetalOrders",
    JSON.stringify(updatedOrders)
  );
};
const filteredOrders = orders.filter((order) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    order.orderId.toLowerCase().includes(search) ||
    order.customer.name.toLowerCase().includes(search) ||
    order.customer.phone.includes(search);

  const matchesStatus =
    statusFilter === "All" ||
    order.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  if (orders.length === 0) {
    return (
      <section className="admin-orders">
        <div className="admin-heading">
          <p>BLUE PETAL STUDIO</p>

          <h1>Orders</h1>

          <span>No orders have been placed yet.</span>
        </div>

        <div className="no-orders">
          <div className="no-orders-icon">📦</div>

          <h2>No orders yet</h2>

          <p>
            New COD orders will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-orders">
      <div className="admin-heading">
        <p>BLUE PETAL STUDIO</p>

        <h1>Orders</h1>

        <span>
          Manage your incoming COD orders.
        </span>
      </div>
      <div className="orders-controls">
  <input
    type="text"
    placeholder="Search by order ID, customer name or phone..."
    value={searchTerm}
    onChange={(event) =>
      setSearchTerm(event.target.value)
    }
  />

  <select
    value={statusFilter}
    onChange={(event) =>
      setStatusFilter(event.target.value)
    }
  >
    <option value="All">All Orders</option>

    {orderStatuses.map((status) => (
      <option
        key={status}
        value={status}
      >
        {status}
      </option>
    ))}
  </select>
</div>

      <div className="orders-list">
        {filteredOrders.length === 0 && (
  <div className="no-filter-results">
    <h2>No matching orders</h2>

    <p>
      Try changing your search or status filter.
    </p>
  </div>
)}
        {filteredOrders.map((order) => (
          <article
            className="admin-order-card"
            key={order.orderId}
          >
            <div className="order-card-header">
              <div>
                <p>ORDER ID</p>

                <h2>{order.orderId}</h2>
              </div>

             <select
  className="order-status-select"
  value={order.status}
  onChange={(event) =>
    updateOrderStatus(
      order.orderId,
      event.target.value
    )
  }
>
  {orderStatuses.map((status) => (
    <option
      key={status}
      value={status}
    >
      {status}
    </option>
  ))}
</select>
            </div>

            <div className="order-card-content">

              <div className="customer-details">
                <h3>Customer</h3>

                <p>
                  <strong>{order.customer.name}</strong>
                </p>

                <p>{order.customer.phone}</p>

                <p>{order.customer.email}</p>
              </div>

              <div className="delivery-details">
                <h3>Delivery Address</h3>

                <p>{order.customer.address}</p>
                <p>{order.customer.area}</p>
                <p>
                  {order.customer.city},{" "}
                  {order.customer.state}
                </p>
                <p>
                  PIN: {order.customer.pincode}
                </p>
              </div>

              <div className="payment-details">
                <h3>Payment</h3>

                <p>
                  <strong>Cash on Delivery</strong>
                </p>

                <p>
                  Total: ₹{order.total}
                </p>

                <p>
                  {new Date(
                    order.orderDate
                  ).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="ordered-products">
              <h3>Products</h3>

              {order.items.map((item) => (
                <div
                  className="admin-product"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>
                    <strong>{item.name}</strong>

                    <p>
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AdminOrders;