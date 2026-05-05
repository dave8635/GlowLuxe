import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import "./OrderDetailPage.css";

function OrderDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  const cancelOrder = async () => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      setCancelling(true);
      const { data } = await axios.put(`/api/orders/${id}/cancel`);
      setOrder(data);
      toast.success('Order cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancellation failed');
    } finally {
      setCancelling(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    fetchOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/orders/${id}`);
      setOrder(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load order");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="container order-detail">
      <div className="detail-header">
        <Link to="/my-orders" className="btn btn-outline">← Back to Orders</Link>
        <h2>Order Details</h2>
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : !order ? (
        <p className="no-orders">Order not found.</p>
      ) : (
        <div className="order-card">
          <div className="order-header">
            <div>
              <span className="order-id">Order #{order._id.slice(-8).toUpperCase()}</span>
              <span className="order-date">{new Date(order.createdAt).toLocaleString()}</span>
            </div>
            <div className="order-status-row">
              <span className={`status-badge status-${order.status}`}>{order.status}</span>
              {(["pending","processing"].includes(order.status)) && (
                <button className="btn btn-danger" onClick={cancelOrder} disabled={cancelling} style={{marginLeft:12}}>
                  {cancelling ? 'Cancelling...' : 'Cancel Order'}
                </button>
              )}
            </div>
          </div>

          <section className="shipping">
            <h3>Shipping</h3>
            <p><strong>{order.shippingAddress?.fullName}</strong></p>
            <p>{order.shippingAddress?.address}</p>
            <p>{order.shippingAddress?.city} — {order.shippingAddress?.postalCode}</p>
            <p>Phone: {order.shippingAddress?.phone}</p>
          </section>

          <section className="items">
            <h3>Items</h3>
            {order.items.map((item, i) => (
              <div key={i} className="oi-row">
                <img src={item.image} alt={item.name} />
                <div className="oi-desc">
                  <div className="oi-name">{item.name}</div>
                  <div className="oi-qty">Qty: {item.quantity}</div>
                </div>
                <div className="oi-price">${(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </section>

          <div className="order-footer">
            <div className="order-total">
              Total: <strong>${order.totalPrice.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderDetailPage;
