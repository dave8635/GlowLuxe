import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.append("category", category);
    if (sort) params.append("sort", sort);
    if (search) params.append("search", search);

    axios
      .get(`/api/products?${params.toString()}`)
      .then(({ data }) => setProducts(data))
      .catch((err) => console.error(err));
  }, [category, sort, search]);

  const categories = ["", "skincare", "makeup", "fragrance", "haircare", "bodycare", "tools"];

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Glow</h1>
          <p>Premium cosmetics crafted for radiance, confidence, and self-expression.</p>
          <a href="#products" className="btn btn-primary">Shop Now</a>
        </div>
      </section>

      {/* Filters */}
      <div className="container filters-section" id="products">
        <h2>Our Collection</h2>
        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c ? c.charAt(0).toUpperCase() + c.slice(1) : "All Categories"}
              </option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">Newest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container products-grid">
        {products.length === 0 ? (
          <p className="no-products">No products found.</p>
        ) : (
          products.map((p) => <ProductCard key={p._id} product={p} />)
        )}
      </div>
    </div>
  );
}

export default HomePage;