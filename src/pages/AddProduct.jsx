import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.name ||
      !formData.category ||
      !formData.price ||
      !formData.image ||
      !formData.description
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    const newProduct = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      image: formData.image,
      description: formData.description
    };

    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newProduct)
    })
      .then((response) => response.json())
      .then(() => {
        setMessage("Product added successfully!");

        setTimeout(() => {
          navigate("/products");
        }, 800);
      })
      .catch((error) => console.log("Error adding product:", error));
  }

  return (
    <div>
      <h1>Add Product</h1>
      <p>Create a new product and add it to the shop catalog.</p>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="name"
          placeholder="Example: Gaming Mouse"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Category</label>
        <input
          type="text"
          name="category"
          placeholder="Example: Electronics"
          value={formData.category}
          onChange={handleChange}
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          placeholder="Example: 59.99"
          value={formData.price}
          onChange={handleChange}
        />

        <label>Image URL</label>
        <input
          type="text"
          name="image"
          placeholder="Paste product image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Write product description"
          value={formData.description}
          onChange={handleChange}
        ></textarea>

        <button className="button" type="submit">
          Add Product
        </button>

        {message && <p className="success-message">{message}</p>}
      </form>
    </div>
  );
}

export default AddProduct;