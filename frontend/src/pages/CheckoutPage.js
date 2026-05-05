import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import "./CheckoutPage.css";

function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });

  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const items = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      }));

      await axios.post("/api/orders", { items, shippingAddress: address });
      toast.success("Order placed successfully! 🎉");
      clearCart();
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Order failed");
    } finally {
      setSubmitting(false);
    }
  };

  const shipping = cartTotal > 75 ? 0 : 5.99;
  const total = cartTotal + shipping;

  return (
    <div className="container checkout-page">
      <h2>Checkout</h2>

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h3>Shipping Details</h3>

          <div className="form-group">
            <label>Full Name</label>
            <input name="fullName" required value={address.fullName} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input name="address" required value={address.address} onChange={handleChange} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input name="city" required value={address.city} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Postal Code</label>
              <input name="postalCode" required value={address.postalCode} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" required value={address.phone} onChange={handleChange} />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
            {submitting ? "Placing Order..." : `Place Order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="checkout-summary">
          <h3>Your Order</h3>
          {cart.map((item) => (
            <div key={item._id} className="co-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p className="co-name">{item.name}</p>
                <p className="co-qty">Qty: {item.quantity}</p>
              </div>
              <p className="co-price">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;