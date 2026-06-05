import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  function logout() {
    localStorage.removeItem("currentUser");
    navigate("/login");
    window.location.reload();
  }

  function isActive(path) {
    return location.pathname === path ? { color: "#7c3aed", background: "#f5f3ff" } : {};
  }

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: "none" }}>
        <h2>🛍️ ShopZone</h2>
      </Link>

      <div className="nav-links">
        <Link to="/" style={isActive("/")}>Home</Link>
        <Link to="/products" style={isActive("/products")}>Products</Link>

        {currentUser && (
          <>
            <Link to="/add-product" style={isActive("/add-product")}>Add Product</Link>
            <Link to="/cart" style={isActive("/cart")}>🛒 Cart</Link>
            <Link to="/orders" style={isActive("/orders")}>Orders</Link>
            <Link to="/profile" style={isActive("/profile")}>Profile</Link>
          </>
        )}

        {!currentUser ? (
          <>
            <Link to="/login" style={isActive("/login")}>Login</Link>
            <Link to="/register" style={isActive("/register")}>Register</Link>
          </>
        ) : (
          <button className="logout-button" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
