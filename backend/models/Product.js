const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: {
      type: String,
      enum: ["skincare", "makeup", "fragrance", "haircare", "bodycare", "tools"],
      required: true,
    },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "https://placehold.co/400x400/f8e1f4/333?text=Cosmetics" },
    stock: { type: Number, required: true, default: 1 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema],
    ingredients: [String],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);