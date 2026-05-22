import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "./HomePage.css";

const CATEGORY_ICONS = {
  "": "✨",
  skincare: "🧴",
  makeup: "💄",
  fragrance: "🌸",
  haircare: "💇‍♀️",
  bodycare: "🧼",
  tools: "🖌️",
};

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
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-tagline">Clean. Radiance. Confidence.</span>
          <h1>Discover Your Glow</h1>
          <p>Explore luxury cosmetics formulated with clean, skin-loving ingredients to reveal your natural brilliance.</p>
          <div className="hero-actions">
            <a href="#collection" className="btn btn-primary">Shop The Collection</a>
            <a href="#categories" className="btn btn-outline btn-hero-outline">Browse Categories</a>
          </div>
        </div>
      </section>

      {/* Categories quick selector */}
      <section className="categories-sec container" id="categories">
        <h3 className="section-title">Shop by Category</h3>
        <div className="categories-nav">
          {categories.map((c) => (
            <button
              key={c}
              className={`cat-pill ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              <span className="cat-icon">{CATEGORY_ICONS[c] || "✨"}</span>
              <span className="cat-name">{c ? c.charAt(0).toUpperCase() + c.slice(1) : "All Products"}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Collection Container */}
      <div className="container collection-section" id="collection">
        <div className="collection-header">
          <div>
            <h2 className="section-title">Our Collection</h2>
            <p className="collection-subtitle">Showing {products.length} elegant products</p>
          </div>
          
          {/* Filters and search menu */}
          <div className="filters-toolbar">
            <div className="search-wrap">
              <span className="search-icon-svg">🔍</span>
              <input
                type="text"
                placeholder="Search beauty essentials..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="select-wrap">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="sort-select">
                <option value="">Sort: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {products.length === 0 ? (
            <div className="no-products-state">
              <span className="no-products-emoji">🔍</span>
              <p>No products found matching your search. Please check filters or try another search.</p>
              <button className="btn btn-outline" onClick={() => { setSearch(""); setCategory(""); setSort(""); }}>
                Reset Filters
              </button>
            </div>
          ) : (
            products.map((p) => <ProductCard key={p._id} product={p} />)
          )}
        </div>
      </div>
    </div>
  );
}

export default HomePage;