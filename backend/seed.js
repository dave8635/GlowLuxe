require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Product = require("./models/Product");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/cosmetics-ecommerce";

const products = [
  {
    name: "Radiance Face Serum",
    brand: "GlowLuxe",
    category: "skincare",
    price: 49.99,
    description: "Vitamin C brightening serum with hyaluronic acid for a dewy, youthful glow.",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4ee8e38?w=400&h=400&fit=crop",
    stock: 25,
    rating: 4.8,
    ingredients: ["Vitamin C", "Hyaluronic Acid", "Niacinamide", "Vitamin E"],
    isFeatured: true,
  },
  {
    name: "Velvet Matte Lipstick",
    brand: "LuxeColor",
    category: "makeup",
    price: 24.99,
    description: "Long-wearing matte lipstick in Ruby Wine — bold, creamy, and transfer-proof.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    stock: 50,
    rating: 4.5,
    ingredients: ["Castor Oil", "Shea Butter", "Vitamin E", "Jojoba Oil"],
    isFeatured: true,
  },
  {
    name: "Rose Petal Toner",
    brand: "GlowLuxe",
    category: "skincare",
    price: 32.00,
    description: "Alcohol-free rose water toner that balances pH and tightens pores.",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400&h=400&fit=crop",
    stock: 40,
    rating: 4.6,
    ingredients: ["Rose Water", "Witch Hazel", "Aloe Vera", "Glycerin"],
    isFeatured: false,
  },
  {
    name: "Silk Foundation SPF 25",
    brand: "LuxeColor",
    category: "makeup",
    price: 39.99,
    description: "Buildable medium-coverage liquid foundation with a natural satin finish.",
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&h=400&fit=crop",
    stock: 30,
    rating: 4.4,
    ingredients: ["Titanium Dioxide", "Glycerin", "Dimethicone", "Vitamin E"],
    isFeatured: true,
  },
  {
    name: "Midnight Bloom Eau de Parfum",
    brand: "Fleur",
    category: "fragrance",
    price: 78.00,
    description: "Enchanting floral-woody fragrance with notes of jasmine, sandalwood, and vanilla.",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=400&h=400&fit=crop",
    stock: 15,
    rating: 4.9,
    ingredients: ["Alcohol Denat.", "Fragrance Oils", "Jasmine Extract", "Sandalwood Oil"],
    isFeatured: true,
  },
  {
    name: "Argan Oil Hair Elixir",
    brand: "PureTress",
    category: "haircare",
    price: 28.50,
    description: "Pure Moroccan argan oil to hydrate, tame frizz, and add brilliant shine.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop",
    stock: 60,
    rating: 4.7,
    ingredients: ["Argan Oil", "Vitamin E", "Linoleic Acid", "Omega-6"],
    isFeatured: false,
  },
  {
    name: "Coconut Body Butter",
    brand: "PureTress",
    category: "bodycare",
    price: 22.00,
    description: "Rich whipped body butter with coconut & shea for deep, lasting moisture.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=400&fit=crop",
    stock: 45,
    rating: 4.3,
    ingredients: ["Shea Butter", "Coconut Oil", "Jojoba Oil", "Vitamin E"],
    isFeatured: false,
  },
  {
    name: "Pro Blending Sponge Set",
    brand: "GlamTools",
    category: "tools",
    price: 15.99,
    description: "Set of 4 latex-free blending sponges for flawless foundation application.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    stock: 100,
    rating: 4.2,
    ingredients: [],
    isFeatured: true,
  },
  {
    name: "Hydrating Sheet Mask (5-Pack)",
    brand: "GlowLuxe",
    category: "skincare",
    price: 18.99,
    description: "Korean hydrogel masks infused with aloe, green tea & peptides.",
    image: "https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400&h=400&fit=crop",
    stock: 80,
    rating: 4.5,
    ingredients: ["Aloe Vera", "Green Tea", "Peptides", "Hyaluronic Acid"],
    isFeatured: false,
  },
  {
    name: "Setting Spray - Dewy Finish",
    brand: "LuxeColor",
    category: "makeup",
    price: 19.99,
    description: "Micro-fine mist that locks in makeup for 16 hours with a dewy glow.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
    stock: 55,
    rating: 4.6,
    ingredients: ["Water", "Glycerin", "Aloe Vera", "Panthenol"],
    isFeatured: false,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log("🧹 Cleared existing data");

    // Create admin
    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash("admin123", salt);
    await User.create({
      name: "Admin",
      email: "admin@glowluxe.com",
      password: adminPass,
      role: "admin",
    });
    console.log("👤 Admin created — email: admin@glowluxe.com | password: admin123");

    // Create sample customer
    const customerPass = await bcrypt.hash("customer123", salt);
    await User.create({
      name: "Jane Doe",
      email: "jane@example.com",
      password: customerPass,
      role: "customer",
      address: "123 Beauty Lane, Glam City",
      phone: "+1-555-0123",
    });
    console.log("👤 Customer created — email: jane@example.com | password: customer123");

    // Insert products
    await Product.insertMany(products);
    console.log(`🛍️  ${products.length} products seeded`);

    await mongoose.disconnect();
    console.log("✅ Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
}

seed();