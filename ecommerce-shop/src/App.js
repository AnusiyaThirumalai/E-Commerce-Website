import { useState, useEffect } from "react";
import "./App.css";

// --------------- PRODUCTS DATA (local fallback) ---------------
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

// ---------------- NAVBAR ----------------

function Navbar({ cartCount, currentView, setCurrentView }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span
          style={{ cursor: "pointer" }}
          onClick={() => setCurrentView("home")}
        >
          🛍 MyShop
        </span>
      </div>
      <nav className="navbar-links">
        <button
          className={currentView === "home" ? "active-link" : ""}
          onClick={() => setCurrentView("home")}
        >
          Home
        </button>
        <button
          className={currentView === "shop" ? "active-link" : ""}
          onClick={() => setCurrentView("shop")}
        >
          Shop
        </button>
        <button
          className={
            currentView === "cart" || currentView === "checkout"
              ? "active-link"
              : ""
          }
          onClick={() => setCurrentView("cart")}
        >
          Cart ({cartCount})
        </button>
        <button
          className={currentView === "orders" ? "active-link" : ""}
          onClick={() => setCurrentView("orders")}
        >
          Orders
        </button>
      </nav>
    </header>
  );
}

// ---------------- HOME ----------------

function HomePage({ goToShop }) {
  return (
    <section className="home">
      <div className="home-text">
        <h1>Welcome to MyShop</h1>
        <p>
          A mini Amazon-like store built with React and Node. Browse products,
          add to cart, checkout and view orders.
        </p>
        <button className="btn-primary" onClick={goToShop}>
          Start Shopping
        </button>
      </div>
      <div className="home-image">
        <img
          src="https://images.pexels.com/photos/5632371/pexels-photo-5632371.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Shopping"
        />
      </div>
    </section>
  );
}

// ---------- PRODUCT DETAIL MODAL ----------

function ProductDetailModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-image-wrapper">
          <img src={product.image} alt={product.name} className="modal-image" />
        </div>
        <div className="modal-content">
          <h2>{product.name}</h2>
          <p className="product-category">{product.category}</p>
          <p className="modal-description">{product.description}</p>
          <p className="modal-price">₹{product.price}</p>
          <div className="modal-actions">
            <button
              className="btn-primary"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              Add to Cart
            </button>
            <button className="btn-link" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- PRODUCT CARD ----------------

function ProductCard({ product, onAddToCart, onSelect }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-image" />
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-bottom">
          <span className="product-price">₹{product.price}</span>
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              className="btn-secondary"
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>
            <button className="btn-link" onClick={() => onSelect(product)}>
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- SHOP PAGE ----------------

function ShopPage({ products, addToCart, onSelectProduct, loading, error }) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const filtered = products.filter((p) => {
    const matchesCategory =
      categoryFilter === "All" || p.category === categoryFilter;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch;
  });

  return (
    <section>
      <h2 className="page-title">Shop Products</h2>

      {error && (
        <p style={{ color: "yellow", marginBottom: "8px", fontSize: "13px" }}>
          {error}
        </p>
      )}

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------- CART PAGE ----------------

function CartPage({
  cart,
  cartTotal,
  updateQuantity,
  removeFromCart,
  clearCart,
  onCheckout,
}) {
  return (
    <section className="cart-page">
      <div>
        <h2 className="page-title">Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.product.id}>
                <div className="cart-item-info">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="cart-item-image"
                  />
                  <div>
                    <h3>{item.product.name}</h3>
                    <p className="cart-item-price">
                      Price: ₹{item.product.price}
                    </p>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="btn-link"
                    onClick={() => removeFromCart(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <p>
            Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}
          </p>
          <p className="summary-total">Total: ₹{cartTotal}</p>
          <button className="btn-primary" onClick={onCheckout}>
            Proceed to Checkout
          </button>
          <br />
          <button className="btn-link" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      )}
    </section>
  );
}

// ---------------- CHECKOUT PAGE ----------------

function CheckoutPage({ cart, cartTotal, onPlaceOrder }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !address || !phone) {
      alert("Please fill name, address and phone.");
      return;
    }
    onPlaceOrder({ name, email, address, phone });
  };

  return (
    <section className="checkout-page">
      <div className="checkout-form">
        <h2 className="page-title">Checkout</h2>
        <form onSubmit={handleSubmit}>
          <div className="checkout-field">
            <label>Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </div>
          <div className="checkout-field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email (optional)"
            />
          </div>
          <div className="checkout-field">
            <label>Phone *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Mobile number"
            />
          </div>
          <div className="checkout-field">
            <label>Address *</label>
            <textarea
              rows="3"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no, street, city, pincode"
            />
          </div>
          <button type="submit" className="btn-primary">
            Place Order (Demo)
          </button>
        </form>
      </div>

      <div className="checkout-summary">
        <h3>Order Summary</h3>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <>
            <ul>
              {cart.map((item) => (
                <li key={item.product.id}>
                  {item.product.name} x {item.quantity} = ₹
                  {item.product.price * item.quantity}
                </li>
              ))}
            </ul>
            <p className="summary-total" style={{ marginTop: "10px" }}>
              Total: ₹{cartTotal}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

// ---------------- NEW: ORDERS PAGE (ADMIN VIEW) ----------------

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch("http://localhost:5000/api/orders");
        if (!res.ok) {
          throw new Error("Failed to fetch orders");
        }
        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError("Could not load orders from server.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <section className="orders-page">
      <h2 className="page-title">All Orders</h2>

      {error && (
        <p style={{ color: "yellow", marginBottom: "8px", fontSize: "13px" }}>
          {error}
        </p>
      )}

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span className="order-id">Order #{order.id}</span>
                <span className="order-date">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
              </div>
              <p>
                <strong>Name:</strong> {order.customer?.name}
              </p>
              <p>
                <strong>Phone:</strong> {order.customer?.phone}
              </p>
              {order.customer?.address && (
                <p>
                  <strong>Address:</strong> {order.customer.address}
                </p>
              )}
              <p>
                <strong>Total:</strong> ₹{order.total}
              </p>
              <div className="order-items">
                <strong>Items:</strong>
                <ul>
                  {order.cart.map((item) => (
                    <li key={item.product.id}>
                      {item.product.name} x {item.quantity} = ₹
                      {item.product.price * item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ---------------- MAIN APP ----------------

function App() {
  const [currentView, setCurrentView] = useState("home"); // "home" | "shop" | "cart" | "checkout" | "orders"
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Cart with localStorage load
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("myshop_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Products from backend (fallback to local)
  const [products, setProducts] = useState(PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productError, setProductError] = useState("");

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("myshop_cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch products from backend on first load
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        setProductError("");
        const res = await fetch("http://localhost:5000/api/products");
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setProductError(
          "Could not load products from server. Showing local data."
        );
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: newQty } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handlePlaceOrder = async (details) => {
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart,
          total: cartTotal,
          customer: details,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to place order");
      }

      const data = await res.json();

      alert(
        `Order placed successfully!\n\nOrder ID: ${data.orderId}\nName: ${details.name}\nPhone: ${details.phone}\nTotal: ₹${cartTotal}`
      );

      clearCart();
      setCurrentView("home");
    } catch (err) {
      console.error(err);
      alert("Sorry, something went wrong while placing your order.");
    }
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cartCount}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <div className="main-content">
        <div className="main-inner">
          {currentView === "home" && (
            <HomePage goToShop={() => setCurrentView("shop")} />
          )}

          {currentView === "shop" && (
            <ShopPage
              products={products}
              loading={loadingProducts}
              error={productError}
              addToCart={addToCart}
              onSelectProduct={(p) => setSelectedProduct(p)}
            />
          )}

          {currentView === "cart" && (
            <CartPage
              cart={cart}
              cartTotal={cartTotal}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
              onCheckout={() => setCurrentView("checkout")}
            />
          )}

          {currentView === "checkout" && (
            <CheckoutPage
              cart={cart}
              cartTotal={cartTotal}
              onPlaceOrder={handlePlaceOrder}
            />
          )}

          {currentView === "orders" && <OrdersPage />}
        </div>
      </div>

      {/* Product details modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <footer className="footer">
        <p>© {new Date().getFullYear()} My E-Commerce Shop</p>
      </footer>
    </div>
  );
}

export default App;
