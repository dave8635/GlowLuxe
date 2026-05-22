import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("details"); // "details", "ingredients", "reviews"
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = () => {
    axios
      .get(`/api/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => navigate("/"));
  };

  if (!product) return <div className="container loading-state">Loading product details...</div>;

  const isWish = isInWishlist(product._id);

  const handleWish = () => {
    toggleWishlist(product);
    if (isWish) {
      toast.info(`Removed ${product.name} from wishlist`);
    } else {
      toast.success(`Saved ${product.name} to wishlist! 💖`);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      toast.error("Please add a comment");
      return;
    }
    setSubmittingReview(true);
    try {
      const { data } = await axios.post(`/api/products/${id}/reviews`, {
        rating: reviewRating,
        comment: reviewComment,
      });
      toast.success("Thank you for your review! ✨");
      setReviewComment("");
      setReviewRating(5);
      // Update local product reviews and rating aggregates
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    } finally {
      setSubmittingReview(false);
    }
  };

  // Star Builder Helper
  const renderStars = (ratingValue) => {
    const stars = Math.round(ratingValue);
    return (
      <span className="star-display">
        {"★".repeat(stars) + "☆".repeat(5 - stars)}
      </span>
    );
  };

  return (
    <div className="container product-detail-page">
      <div className="pd-grid">
        
        {/* Left Column: Image Showcase */}
        <div className="pd-image-sec">
          <div className="pd-image-container">
            <img src={product.image} alt={product.name} className="pd-main-image" />
            {product.isFeatured && <span className="pd-badge">Best Seller</span>}
            <button 
              onClick={handleWish} 
              className={`pd-wishlist-toggle ${isWish ? "active" : ""}`}
              title="Add to Wishlist"
            >
              {isWish ? "❤️ Saved" : "🤍 Save to Wishlist"}
            </button>
          </div>
        </div>

        {/* Right Column: Premium Details */}
        <div className="pd-info-sec">
          <span className="pd-brand">{product.brand}</span>
          <h1 className="pd-title">{product.name}</h1>
          
          <div className="pd-meta-rating" onClick={() => setActiveTab("reviews")}>
            {renderStars(product.rating)}
            <span className="pd-rating-text">{product.rating.toFixed(1)} / 5</span>
            <span className="pd-reviews-count">({product.numReviews || product.reviews?.length || 0} reviews)</span>
          </div>

          <p className="pd-price">${product.price.toFixed(2)}</p>

          <p className={`pd-stock-label ${product.stock === 0 ? "out-of-stock" : product.stock < 5 ? "low-stock" : "in-stock"}`}>
            {product.stock === 0 ? "Out of Stock" : product.stock < 5 ? `Only ${product.stock} left in stock!` : "In Stock & Ready to Ship"}
          </p>

          {/* Action Tools */}
          <div className="pd-actions-card">
            <div className="pd-qty-selector-wrap">
              <span className="qty-label">Quantity:</span>
              <div className="qty-picker">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  disabled={product.stock === 0}
                >
                  −
                </button>
                <span className="qty-val">{qty}</span>
                <button 
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  disabled={product.stock === 0}
                >
                  +
                </button>
              </div>
            </div>

            <button
              className="btn btn-primary btn-full btn-pd-add"
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, qty);
                toast.success(`${qty}x ${product.name} added to cart! 🛍️`);
              }}
            >
              {product.stock === 0 ? "Sold Out" : `Add to Cart — $${(product.price * qty).toFixed(2)}`}
            </button>
          </div>

          {/* Tabs Navigation */}
          <div className="pd-tabs-nav">
            <button 
              className={`pd-tab-link ${activeTab === "details" ? "active" : ""}`}
              onClick={() => setActiveTab("details")}
            >
              Details
            </button>
            <button 
              className={`pd-tab-link ${activeTab === "ingredients" ? "active" : ""}`}
              onClick={() => setActiveTab("ingredients")}
            >
              Ingredients
            </button>
            <button 
              className={`pd-tab-link ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews ({product.reviews?.length || 0})
            </button>
          </div>

          {/* Tab Contents */}
          <div className="pd-tab-content">
            
            {/* Description Tab */}
            {activeTab === "details" && (
              <div className="tab-details-pane animate-fade">
                <p className="pd-description">{product.description}</p>
                <div className="pd-highlights">
                  <div className="hl-item">🌿 Cruelty-Free & Vegan</div>
                  <div className="hl-item">🧪 Dermatologist Tested</div>
                  <div className="hl-item">✨ Non-comedogenic</div>
                </div>
              </div>
            )}

            {/* Ingredients Tab */}
            {activeTab === "ingredients" && (
              <div className="tab-ingredients-pane animate-fade">
                {product.ingredients && product.ingredients.length > 0 ? (
                  <div>
                    <p className="ingredients-intro">Premium extracts formulated for maximum performance:</p>
                    <div className="ingredients-badge-grid">
                      {product.ingredients.map((ing, i) => (
                        <span key={i} className="ingredient-badge">{ing}</span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="no-ingredients">Ingredients list not specified for this item. Contact support for allergy inquiries.</p>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div className="tab-reviews-pane animate-fade">
                <div className="reviews-section-header">
                  <h3>Customer Reviews</h3>
                  <div className="average-rating-summary">
                    <span className="big-rating-number">{product.rating.toFixed(1)}</span>
                    <div>
                      {renderStars(product.rating)}
                      <p className="small-reviews-count">Based on {product.reviews?.length || 0} reviews</p>
                    </div>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="reviews-list">
                  {!product.reviews || product.reviews.length === 0 ? (
                    <p className="no-reviews-msg">No reviews yet. Be the first to share your experience!</p>
                  ) : (
                    product.reviews.map((rev) => (
                      <div key={rev._id} className="review-card">
                        <div className="review-card-header">
                          <span className="reviewer-name">{rev.name}</span>
                          <span className="review-date">
                            {new Date(rev.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        <div className="review-card-rating">
                          {renderStars(rev.rating)}
                        </div>
                        <p className="review-card-comment">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Submit review Form */}
                <div className="review-submit-section">
                  <h4>Write a Review</h4>
                  {user ? (
                    <form className="review-form" onSubmit={handleReviewSubmit}>
                      <div className="form-group">
                        <label>Rating</label>
                        <div className="rating-input-stars">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              className={`star-input-btn ${reviewRating >= star ? "active" : ""}`}
                              onClick={() => setReviewRating(star)}
                            >
                              ★
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Comment</label>
                        <textarea
                          rows={4}
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Share your honest thoughts about this product's texture, effectiveness, scent..."
                          required
                        />
                      </div>

                      <button 
                        type="submit" 
                        className="btn btn-primary"
                        disabled={submittingReview}
                      >
                        {submittingReview ? "Submitting..." : "Submit Review"}
                      </button>
                    </form>
                  ) : (
                    <div className="review-login-required">
                      <p>You must be signed in to submit a review.</p>
                      <Link to="/login" className="btn btn-outline btn-sm">Sign In Now</Link>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetailPage;