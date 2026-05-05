import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ products: 0, orders: 0, revenue: 0 });

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }

    async function fetchStats() {
      try {
        const [prodRes, orderRes] = await Promise.all([
          axios.get("/api/products"),
          axios.get("/api/orders"),
        ]);
        const orders = orderRes.data;
        const revenue = orders
          .filter((o) => o.status !== "cancelled")
          .reduce((sum, o) => sum + o.totalPrice, 0);

        setStats({
          products: prodRes.data.length,
          orders: orders.length,
          revenue,
        });
      } catch (err) {
        console.error(err);
      }
    }

    fetchStats();
  }, [user, navigate]);

  if (!user || user.role !== "admin") return null;

  return (
    <div className="container admin-dashboard">
      <h2>Admin Dashboard</h2>
      <p className="admin-welcome">Welcome, {user.name}! Manage your store from here.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">🛍️</span>
          <h3>{stats.products}</h3>
          <p>Total Products</p>
          <Link to="/admin/products">Manage Products →</Link>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <h3>{stats.orders}</h3>
          <p>Total Orders</p>
          <Link to="/admin/orders">View Orders →</Link>
        </div>
        <div className="stat-card">
          <span className="stat-icon">💰</span>
          <h3>${stats.revenue.toFixed(2)}</h3>
          <p>Total Revenue</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;