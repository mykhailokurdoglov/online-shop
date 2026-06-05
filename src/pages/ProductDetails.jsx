import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3001/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.log("Error loading product:", error));
  }, [id]);

  function addToCart() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    setMessage("Please log in to add products to cart.");
    return;
  }

  const cartItem = {
    userId: currentUser.id,
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: 1
  };

  fetch("http://localhost:3001/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cartItem)
  })
    .then((response) => response.json())
    .then(() => {
      setMessage("Product added to cart!");
    })
    .catch((error) => console.log("Error adding to cart:", error));
}

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <Link to="/products" className="back-link">
        ← Back to products
      </Link>

      <div className="details-card">
        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <h1>{product.name}</h1>
          <p className="category">{product.category}</p>
          <p>{product.description}</p>
          <p className="price">${product.price}</p>

          <button className="button" onClick={addToCart}>
            Add to cart
          </button>

          {message && <p className="success-message">{message}</p>}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;