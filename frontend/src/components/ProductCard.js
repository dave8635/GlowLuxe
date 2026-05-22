import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isWish = isInWishlist(product._id);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart! 🛍️`);
  };

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (isWish) {
      toast.info(`Removed ${product.name} from wishlist`);
    } else {
      toast.success(`Saved ${product.name} to wishlist! 💖`);
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <div className="product-img-wrap">
          <img src={product.image} alt={product.name} className="product-img" />
          {product.isFeatured && <span className="featured-badge">Best Seller</span>}
          <button 
            className={`wishlist-btn-overlay ${isWish ? "active" : ""}`}
            onClick={handleWish}
            aria-label="Toggle wishlist"
          >
            {isWish ? "❤️" : "🤍"}
          </button>
        </div>
      </Link>
      <div className="product-info">
        <span className="product-brand">{product.brand}</span>
        <Link to={`/product/${product._id}`} className="product-name">
          {product.name}
        </Link>
        <div className="product-rating">
          {"★".repeat(Math.floor(product.rating)) + "☆".repeat(5 - Math.floor(product.rating))}
          <span className="rating-num">({product.rating.toFixed(1)})</span>
        </div>
        <div className="product-bottom">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button onClick={handleAdd} className="btn btn-primary btn-sm btn-quick-add">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;