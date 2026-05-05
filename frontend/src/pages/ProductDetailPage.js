import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import "./ProductDetailPage.css";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    axios
      .get(`/api/products/${id}`)
      .then(({ data }) => setProduct(data))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  if (!product) return <div className="container loading">Loading...</div>;

  return (
    <div className="container product-detail">
      <div className="pd-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="pd-info">
        <span className="pd-brand">{product.brand}</span>
        <h1>{product.name}</h1>
        <div className="pd-rating">
          {"★".repeat(Math.floor(product.rating))}{"☆".repeat(5 - Math.floor(product.rating))}
          <span>{product.rating} / 5</span>
        </div>
        <p className="pd-price">${product.price.toFixed(2)}</p>
        <p className="pd-desc">{product.description}</p>

        {product.ingredients.length > 0 && (
          <div className="pd-ingredients">
            <h4>Key Ingredients</h4>
            <ul>
              {product.ingredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </div>
        )}

        <p className={`pd-stock ${product.stock < 5 ? "low-stock" : ""}`}>
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        <div className="pd-actions">
          <div className="qty-selector">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
          </div>
          <button
            className="btn btn-primary"
            disabled={product.stock === 0}
            onClick={() => {
              addToCart(product, qty);
              toast.success(`${qty}x ${product.name} added to cart!`);
            }}
          >
            Add to Cart — ${(product.price * qty).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;