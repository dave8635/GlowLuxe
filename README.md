# ✦ GlowLuxe Cosmetics

GlowLuxe is a premium, state-of-the-art e-commerce platform designed for luxury beauty, skincare, and cosmetics. Built on the modern MERN stack (MongoDB, Express, React, Node.js) with a focus on rich aesthetics, glassmorphism UI elements, smooth theme transitions, and client-side and server-side features.

![GlowLuxe Banner](https://images.unsplash.com/photo-1570194065650-d99fb4ee8e38?w=1200&h=400&fit=crop)

---

## ✨ Features

### 🛍️ Client Shopping Experience
- **Elegant Curated Hero Section**: Stunning visuals and smooth navigation designed to feel like a high-end beauty store.
- **Horizontal Category Navigator**: Fast, tabbed sorting to browse skincare, makeup, fragrance, haircare, bodycare, and tools.
- **Interactive Review & Rating System**: Sub-document MongoDB tracking allows logged-in customers to submit reviews and star ratings. Averages and count totals update dynamically in real time.
- **Personalized Wishlist**: Seamlessly bookmark items to a local storage persisted list. Quick checkout integration to transfer items directly into the cart.
- **Advanced Cart & Checkout**: Calculate totals, view stock availability flags (e.g. Low Stock alerts), clear or adjust cart items.
- **Sleek Light/Dark Mode Transitions**: Glassmorphism accents, soft cream background rules, and obsidian dark modes.

### 👑 Business Administrative Operations
- **Interactive Sales Dashboard**: High-level statistics detailing active counts of products, order numbers, and cumulative revenue.
- **Administrative Product Management**: Create, update, or remove inventory. Supports full image file uploads via a custom Multer setup.
- **Detailed Order Tracking**: View order histories and alter order statuses (`pending`, `processing`, `shipped`, `delivered`, `cancelled`).

---

## 🛠️ Architecture & Tech Stack

### Frontend
- **React (v18)**: Single Page Application with component-driven architecture.
- **React Router (v6)**: Responsive Client-Side Declarative Routing.
- **Vanilla CSS (3)**: Completely custom UI tokens, gradients, animations, and typography (`Playfair Display` + `Inter`).
- **Axios**: Promised-based HTTP client for API transactions.

### Backend
- **Node.js & Express**: High-speed REST APIs.
- **MongoDB & Mongoose**: Structured models with validation constraints and schemas.
- **JWT (JSON Web Tokens)**: Secure authentication headers and role authorization checks.
- **BcryptJS**: Hashed credential storage.
- **Multer**: Multi-part upload handler.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- [MongoDB](https://www.mongodb.com/) daemon running locally (on port `27017`) or a remote connection string.

### Configuration
Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/cosmetics-ecommerce
JWT_SECRET=your_luxury_secret_key_here
```

### Installation

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd Cosmo
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Seeding Data & Admin Credentials
You can seed the database with sample luxury products and default customer/admin login profiles:
```bash
cd ../backend
npm run seed
```
- **Seeded Admin Account**: `admin@glowluxe.com` | Password: `admin123`
- **Seeded Customer Account**: `jane@example.com` | Password: `customer123`

### Run Development Servers

1. **Start Express Server**:
   ```bash
   cd backend
   npm run dev
   ```
   *Server will launch on `http://localhost:5000`.*

2. **Start React Application**:
   ```bash
   cd ../frontend
   npm start
   ```
   *React dev server will launch on `http://localhost:3000`.*
