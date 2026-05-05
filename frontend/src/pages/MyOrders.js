import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./MyOrders.css";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

function MyOrders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [cancellingId, setCancellingId] = useState(null);

  const cancelOrder = async (orderId) => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      setCancellingId(orderId);
      await axios.put(`/api/orders/${orderId}/cancel`);
      toast.success('Order cancelled');
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancellation failed');
    } finally {
      setCancellingId(null);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchOrders();
  }, [user, navigate]);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/orders/my");
      setOrders(data);
    } catch (err) {
      toast.error("Failed to load orders");
    }
  };

  if (!user) return null;

  return (
    <div className="container my-orders">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p className="no-orders">You have no orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
                  <span className="order-date">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="order-status-row">
                  <span className={`status-badge status-${order.status}`}>{order.status}</span>
                </div>
              </div>

              <div className="order-items">
                {order.items.map((item, i) => (
                  <div key={i} className="oi-row">
                    <img src={item.image} alt={item.name} />
                    <span>{item.name}</span>
                    <span>x{item.quantity}</span>
                    <span>${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  Total: <strong>${order.totalPrice.toFixed(2)}</strong>
                </div>
                <div className="order-actions" style={{display:'flex',gap:8}}>
                  <Link to={`/order/${order._id}`} className="btn btn-outline">View Details</Link>
                  {(["pending","processing"].includes(order.status)) && (
                    <button
                      className="btn btn-danger"
                      onClick={() => cancelOrder(order._id)}
                      disabled={cancellingId === order._id}
                    >
                      {cancellingId === order._id ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
