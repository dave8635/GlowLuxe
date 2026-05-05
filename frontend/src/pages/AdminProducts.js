import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./AdminProducts.css";

const emptyProduct = {
  name: "",
  brand: "",
  category: "skincare",
  price: "",
  description: "",
  image: "",
  stock: "",
  ingredients: "",
  isFeatured: false,
};

function AdminProducts() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [imageType, setImageType] = useState("url");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }
    fetchProducts();
  }, [user, navigate]);

  const fetchProducts = async () => {
    const { data } = await axios.get("/api/products");
    setProducts(data);
  };

  const handleChange = (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      setUploading(true);
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await axios.post("/api/uploads", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setForm((f) => ({ ...f, image: data.url }));
      toast.success("Image uploaded");
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        ingredients: form.ingredients
          ? form.ingredients.split(",").map((s) => s.trim())
          : [],
      };

      if (editing) {
        await axios.put(`/api/products/${editing}`, payload);
        toast.success("Product updated!");
      } else {
        await axios.post("/api/products", payload);
        toast.success("Product added!");
      }

      setForm(emptyProduct);
      setEditing(null);
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error saving product");
    }
  };

  const handleEdit = (product) => {
    setForm({
      ...product,
      ingredients: product.ingredients.join(", "),
    });
    setEditing(product._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`/api/products/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  if (!user || user.role !== "admin") return null;

  return (
    <div className="container admin-products">
      <div className="ap-header">
        <h2>Manage Products</h2>
        <button
          className="btn btn-primary"
          onClick={() => {
            setForm(emptyProduct);
            setEditing(null);
            setShowForm(!showForm);
            setImageType("url");
          }}
        >
          {showForm ? "Close Form" : "+ Add Product"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="ap-form">
          <h3>{editing ? "Edit Product" : "New Product"}</h3>
          <div className="ap-form-grid">
            <input name="name" placeholder="Product Name" required value={form.name} onChange={handleChange} />
            <input name="brand" placeholder="Brand" required value={form.brand} onChange={handleChange} />
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="skincare">Skincare</option>
              <option value="makeup">Makeup</option>
              <option value="fragrance">Fragrance</option>
              <option value="haircare">Haircare</option>
              <option value="bodycare">Bodycare</option>
              <option value="tools">Tools</option>
            </select>
            <input name="price" type="number" step="0.01" placeholder="Price" required value={form.price} onChange={handleChange} />
            <input name="stock" type="number" placeholder="Stock" required value={form.stock} onChange={handleChange} />

            <div className="image-field">
              <label>
                <select value={imageType} onChange={(e) => setImageType(e.target.value)}>
                  <option value="url">Use URL</option>
                  <option value="upload">Upload file</option>
                </select>
              </label>

              {imageType === "url" ? (
                <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
              ) : (
                <div>
                  <input type="file" accept="image/*" onChange={handleFileChange} />
                  {uploading && <div>Uploading...</div>}
                  {form.image && (
                    <div style={{ marginTop: 8 }}>
                      <img src={form.image} alt="preview" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 6 }} />
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
          <textarea name="description" placeholder="Description" required value={form.description} onChange={handleChange} rows={3} />
          <input name="ingredients" placeholder="Ingredients (comma-separated)" value={form.ingredients} onChange={handleChange} />
          <label className="checkbox-label">
            <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
            Featured / Best Seller
          </label>
          <button type="submit" className="btn btn-primary">
            {editing ? "Update Product" : "Add Product"}
          </button>
        </form>
      )}

      {/* Products Table */}
      <div className="ap-table-wrap">
        <table className="ap-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td><img src={p.image} alt={p.name} className="ap-thumb" /></td>
                <td>{p.name}</td>
                <td>{p.brand}</td>
                <td>{p.category}</td>
                <td>${p.price.toFixed(2)}</td>
                <td className={p.stock < 5 ? "low-stock" : ""}>{p.stock}</td>
                <td className="ap-actions">
                  <button className="btn btn-outline btn-xs" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn btn-danger btn-xs" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminProducts;