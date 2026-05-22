import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "./WishlistPage.css";

function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart! 🛍️`);
  };

  if (wishlist.length === 0) {
    return (
      <div className="container wishlist-empty">
        <div className="empty-wish-icon">💖</div>
        <h2>Your Wishlist is Empty</h2>
        <p>Save items you love here to easily add them to your cart later.</p>
        <Link to="/" className="btn btn-primary">Discover Products</Link>
      </div>
    );
  }

  return (
    <div className="container wishlist-page">
      <h2>My Wishlist ({wishlist.length} {wishlist.length === 1 ? "item" : "items"})</h2>
      <p className="wishlist-subtitle">Your curated selection of GlowLuxe favorites.</p>

      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div key={item._id} className="wishlist-item-card">
            <Link to={`/product/${item._id}`} className="wishlist-img-link">
              <img src={item.image} alt={item.name} className="wishlist-img" />
            </Link>
            
            <div className="wishlist-item-info">
              <span className="wishlist-brand">{item.brand}</span>
              <Link to={`/product/${item._id}`} className="wishlist-name">
                {item.name}
              </Link>
              <div className="wishlist-rating">
                {"★".repeat(Math.floor(item.rating))}{"☆".repeat(5 - Math.floor(item.rating))}
                <span className="rating-num">({item.rating})</span>
              </div>
              <p className="wishlist-price">${item.price.toFixed(2)}</p>
            </div>

            <div className="wishlist-actions">
              <button 
                onClick={() => handleAddToCart(item)} 
                className="btn btn-primary btn-sm"
              >
                Add to Cart
              </button>
              <button 
                onClick={() => toggleWishlist(item)} 
                className="btn-remove-wish"
                title="Remove from wishlist"
              >
                ✕ Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistPage;
