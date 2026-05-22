import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log("Error loading home products:", error));
  }, []);

  const categories = [...new Set(products.map((product) => product.category))];
  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      <section className="hero-section">
        <div>
          <h1>Welcome to Online Shop</h1>
          <p>
            Discover useful products, add them to your cart and create orders
            easily.
          </p>

          <Link className="hero-button" to="/products">
            Browse Products
          </Link>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <h2>{products.length}</h2>
          <p>Products</p>
        </div>

        <div className="stat-card">
          <h2>{categories.length}</h2>
          <p>Categories</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Online Access</p>
        </div>
      </section>

      <section>
        <h2>Featured Products</h2>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="product-card-content">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <strong>${product.price}</strong>

                <Link className="button" to={`/products/${product.id}`}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;