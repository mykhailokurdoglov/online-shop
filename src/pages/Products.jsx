import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log("Error loading products:", error));
  }, []);

  return (
    <div>
      <h1>Products</h1>
      <p>Browse our available products.</p>

      <div className="products-grid">
        {products.map((product) => (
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
    </div>
  );
}

export default Products;