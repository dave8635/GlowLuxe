const express = require("express");
const Product = require("../models/Product");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Cart is stored in localStorage on the frontend
// These endpoints validate cart items server-side

// POST /api/cart/validate — validate cart items & return current prices
router.post("/validate", protect, async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, quantity }]
    const validated = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product && product.stock > 0) {
        validated.push({
          productId: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: Math.min(item.quantity, product.stock),
          stock: product.stock,
        });
      }
    }

    const total = validated.reduce((sum, i) => sum + i.price * i.quantity, 0);
    res.json({ items: validated, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;