import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", phone: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [orderError, setOrderError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState("");
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const getAuthHeaders = () => {
    const token = localStorage.getItem("elyon_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem("elyon_token");
    if (!token) return;

    try {
      const res = await axios.get("http://localhost:5000/api/me", {
        headers: getAuthHeaders(),
      });
      setUser(res.data);
    } catch {
      localStorage.removeItem("elyon_token");
      setUser(null);
    }
  };

  const fetchOrders = async () => {
    if (!user) return;

    setOrdersLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/orders", {
        headers: getAuthHeaders(),
      });
      setOrders(res.data);
    } catch (error) {
      console.log("Unable to fetch orders", error);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products", {
        params: {
          search: searchQuery,
          category: selectedCategory,
        },
      })
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        const uniqueCategories = Array.from(
          new Set(res.data.map((product) => product.category))
        );
        setCategories(uniqueCategories);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleAuthInput = (field, value) => {
    setAuthForm({ ...authForm, [field]: value });
  };

  const handleAuthSubmit = async () => {
    setAuthError("");

    const url = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload = {
      phone: authForm.phone,
      password: authForm.password,
      ...(authMode === "register" ? { name: authForm.name } : {}),
    };

    try {
      const res = await axios.post(`http://localhost:5000${url}`, payload);
      localStorage.setItem("elyon_token", res.data.token);
      setUser(res.data.user);
      setAuthForm({ name: "", phone: "", password: "" });
    } catch (error) {
      const message = error?.response?.data?.error || "Unable to authenticate.";
      setAuthError(message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("elyon_token");
    setUser(null);
    setOrders([]);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const checkout = async () => {
    setOrderError("");
    setOrderSuccess("");

    if (!user) {
      setOrderError("Please log in to place an order.");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const headers = getAuthHeaders();

    try {
      await Promise.all(
        cart.map((item) =>
          axios.post(
            "http://localhost:5000/api/orders",
            {
              productId: item.id,
              quantity: 1,
              total: item.price,
            },
            { headers }
          )
        )
      );

      let message = "Hello Elyon Beauty, I want to order:%0A";
      cart.forEach((item) => {
        message += `- ${item.name} (KSh ${item.price})%0A`;
      });
      message += `%0ATotal: KSh ${total}`;

      setOrderSuccess("Order placed successfully! Redirecting to WhatsApp...");
      setCart([]);

      window.open(
        `https://wa.me/254717079788?text=${message}`,
        "_blank"
      );
    } catch (error) {
      const message = error?.response?.data?.error || "Unable to place order.";
      setOrderError(message);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "1200px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "24px",
          border: "1px solid #eee",
          borderRadius: "12px",
          padding: "16px",
          background: "#fafafa",
        }}
      >
        <div>
          <h1 style={{ margin: 0 }}>💄 Elyon Beauty Shop</h1>
          <p style={{ margin: "6px 0 0", color: "#555" }}>
            {user ? `Welcome back, ${user.name}` : "Please log in or register to continue."}
          </p>
        </div>

        {user ? (
          <button
            onClick={handleLogout}
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              background: "#d32f2f",
              color: "white",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <div style={{ minWidth: "220px" }}>
              <div style={{ marginBottom: "10px" }}>
                <button
                  onClick={() => setAuthMode("login")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: authMode === "login" ? "2px solid #6a1b9a" : "1px solid #ccc",
                    background: authMode === "login" ? "#6a1b9a" : "white",
                    color: authMode === "login" ? "white" : "#333",
                    cursor: "pointer",
                    marginRight: "8px",
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => setAuthMode("register")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: authMode === "register" ? "2px solid #6a1b9a" : "1px solid #ccc",
                    background: authMode === "register" ? "#6a1b9a" : "white",
                    color: authMode === "register" ? "white" : "#333",
                    cursor: "pointer",
                  }}
                >
                  Register
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {authMode === "register" && (
                  <input
                    type="text"
                    value={authForm.name}
                    onChange={(e) => handleAuthInput("name", e.target.value)}
                    placeholder="Name"
                    style={{
                      padding: "10px",
                      borderRadius: "8px",
                      border: "1px solid #ccc",
                    }}
                  />
                )}
                <input
                  type="tel"
                  value={authForm.phone}
                  onChange={(e) => handleAuthInput("phone", e.target.value)}
                  placeholder="Phone number"
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => handleAuthInput("password", e.target.value)}
                  placeholder="Password"
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                  }}
                />
                {authError && (
                  <p style={{ color: "#d32f2f", margin: 0 }}>{authError}</p>
                )}
                <button
                  onClick={handleAuthSubmit}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#6a1b9a",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  {authMode === "login" ? "Login" : "Create account"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="search"
          placeholder="Search products"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: "1 1 260px",
            minWidth: "220px",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            minWidth: "180px",
          }}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "14px",
              borderRadius: "12px",
              flex: "1 1 220px",
              minWidth: "220px",
              maxWidth: "260px",
              boxShadow: "0 1px 6px rgba(0, 0, 0, 0.08)",
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "100%",
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />

            <h3>{p.name}</h3>
            <p style={{ margin: "6px 0", color: "#555" }}>
              Category: {p.category}
            </p>
            <p style={{ margin: "6px 0", fontWeight: "bold" }}>
              KSh {p.price}
            </p>

            <button
              onClick={() => addToCart(p)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "none",
                background: "#6a1b9a",
                color: "white",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h2>🛒 Your Cart</h2>

      {orderError && (
        <p style={{ color: "#d32f2f", margin: "10px 0" }}>{orderError}</p>
      )}
      {orderSuccess && (
        <p style={{ color: "#2e7d32", margin: "10px 0" }}>{orderSuccess}</p>
      )}

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                marginBottom: "10px",
                border: "1px solid #eee",
                borderRadius: "10px",
                padding: "10px",
              }}
            >
              <span>
                {item.name} - KSh {item.price}
              </span>

              <button
                onClick={() => removeItem(index)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  background: "white",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>
            Total: KSh {cart.reduce((sum, item) => sum + item.price, 0)}
          </h3>

          <button
            onClick={checkout}
            style={{
              padding: "12px 18px",
              borderRadius: "10px",
              border: "none",
              background: "#009688",
              color: "white",
              cursor: "pointer",
            }}
          >
            Checkout on WhatsApp 💬
          </button>
        </>
      )}

      {user && (
        <div style={{ marginTop: "30px" }}>
          <h2>📦 Order History</h2>
          {ordersLoading ? (
            <p>Loading your orders...</p>
          ) : orders.length === 0 ? (
            <p>No orders placed yet.</p>
          ) : (
            <div style={{ display: "grid", gap: "12px" }}>
              {orders.map((order) => (
                <div
                  key={order.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "12px",
                    background: "#fff",
                  }}
                >
                  <p style={{ margin: 0, fontWeight: "bold" }}>
                    Order ID: {order.id}
                  </p>
                  <p style={{ margin: "4px 0" }}>
                    Product: {order.product?.name || order.productId}
                  </p>
                  <p style={{ margin: "4px 0" }}>
                    Quantity: {order.quantity}
                  </p>
                  <p style={{ margin: "4px 0" }}>
                    Total: KSh {order.total}
                  </p>
                  <p style={{ margin: "4px 0", color: "#555" }}>
                    Status: {order.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;