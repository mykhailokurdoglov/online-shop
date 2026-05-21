import { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState("");

  function loadCart() {
    fetch("http://localhost:3001/cart")
      .then((response) => response.json())
      .then((data) => setCartItems(data))
      .catch((error) => console.log("Error loading cart:", error));
  }

  useEffect(() => {
    loadCart();
  }, []);

  function removeFromCart(id) {
    fetch(`http://localhost:3001/cart/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        loadCart();
      })
      .catch((error) => console.log("Error removing item:", error));
  }

  function createOrder() {
    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const order = {
      items: cartItems,
      total: totalPrice,
      date: new Date().toLocaleString()
    };

    fetch("http://localhost:3001/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    })
      .then((response) => response.json())
      .then(() => {
        const deleteRequests = cartItems.map((item) =>
          fetch(`http://localhost:3001/cart/${item.id}`, {
            method: "DELETE"
          })
        );

        Promise.all(deleteRequests).then(() => {
          setCartItems([]);
          setMessage("Order created successfully!");
        });
      })
      .catch((error) => console.log("Error creating order:", error));
  }

  const totalPrice = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <div>
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <strong>${item.price}</strong>
                </div>

                <button
                  className="danger-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total: ${totalPrice}</h2>

            <button className="button" onClick={createOrder}>
              Create Order
            </button>
          </div>
        </>
      )}

      {message && <p className="success-message">{message}</p>}
    </div>
  );
}

export default Cart;