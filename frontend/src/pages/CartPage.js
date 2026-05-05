import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./CartPage.css";

function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  if (cart.length === 0) {
    return (
      <div className="container cart-empty">
        <h2>🛒 Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <h2>Shopping Cart ({cart.length} items)</h2>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p className="cart-item-brand">{item.brand}</p>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="cart-item-qty">
                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
              </div>
              <p className="cart-item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <button
                className="cart-remove"
                onClick={() => removeFromCart(item._id)}
              >
                ✕
              </button>
            </div>
          ))}
          <button onClick={clearCart} className="btn btn-outline btn-clear">
            Clear Cart
          </button>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{cartTotal > 75 ? "FREE" : "$5.99"}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>
              ${(cartTotal > 75 ? cartTotal : cartTotal + 5.99).toFixed(2)}
            </span>
          </div>

          {user ? (
            <Link to="/checkout" className="btn btn-primary btn-full">
              Proceed to Checkout
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary btn-full">
              Login to Checkout
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default CartPage;