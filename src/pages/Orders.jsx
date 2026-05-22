import { useEffect, useState } from "react";

function Orders() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    fetch(`http://localhost:3001/orders?userId=${currentUser.id}`)
      .then((response) => response.json())
      .then((data) => setOrders(data))
      .catch((error) => console.log("Error loading orders:", error));
  }, []);

  if (!currentUser) {
    return (
      <div>
        <h1>My Orders</h1>
        <p>Please log in to view your orders.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>My Orders</h1>
      <p>Here you can see your created orders.</p>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Date: {order.date}</p>
              <h4>Total: ${order.total}</h4>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        Quantity: {item.quantity} | Price: ${item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;