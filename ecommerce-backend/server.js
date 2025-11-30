const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ------- PRODUCTS (same as frontend) -------
const PRODUCTS = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    price: 499,
    category: "Clothing",
    image:
      "https://images.pexels.com/photos/1002638/pexels-photo-1002638.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Soft cotton t-shirt for everyday comfort.",
  },
  {
    id: 2,
    name: "Running Shoes",
    price: 1699,
    category: "Footwear",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    description: "Lightweight running shoes with cushioned sole.",
  },
  {
    id: 3,
    name: "Analog Wrist Watch",
    price: 2199,
    category: "Accessories",
    image:
      "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Minimalist watch with brown leather strap.",
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 1399,
    category: "Bags",
    image:
      "https://images.pexels.com/photos/374574/pexels-photo-374574.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Spacious brown leather backpack for daily use.",
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: 2499,
    category: "Electronics",
    image:
      "https://images.pexels.com/photos/3394664/pexels-photo-3394664.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Over-ear wireless headphones with deep bass.",
  },
  {
    id: 6,
    name: "Smartphone Case",
    price: 299,
    category: "Accessories",
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Shock-absorbing matte finish case.",
  },
  {
    id: 7,
    name: "Gaming Laptop",
    price: 58999,
    category: "Electronics",
    image:
      "https://images.pexels.com/photos/2115217/pexels-photo-2115217.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "High performance laptop for gaming and work.",
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 799,
    category: "Accessories",
    image:
      "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Stylish sunglasses with UV protection.",
  },
  {
    id: 9,
    name: "Hoodie",
    price: 899,
    category: "Clothing",
    image:
      "https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Cozy hoodie for everyday wear.",
  },
  {
    id: 10,
    name: "Casual Sandals",
    price: 649,
    category: "Footwear",
    image:
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    description: "Comfortable sandals for daily use.",
  },
  {
    id: 11,
    name: "DSLR Camera",
    price: 32999,
    category: "Electronics",
    image:
      "https://images.pexels.com/photos/212372/pexels-photo-212372.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Capture high quality photos and videos.",
  },
  {
    id: 12,
    name: "Power Bank 10000mAh",
    price: 1299,
    category: "Electronics",
    image:
      "https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Compact power bank with fast charging.",
  },
];

// ------- In-memory orders store (just an array) -------
let orders = [];
let nextOrderId = 1;

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// Get products
app.get("/api/products", (req, res) => {
  res.json(PRODUCTS);
});

// Create order
app.post("/api/orders", (req, res) => {
  const { cart, total, customer } = req.body;

  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const newOrder = {
    id: nextOrderId++,
    cart,
    total,
    customer,
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);

  console.log("New order received:", newOrder);

  res.status(201).json({
    message: "Order created successfully",
    orderId: newOrder.id,
  });
});

// (Optional) view all orders (for testing)
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
