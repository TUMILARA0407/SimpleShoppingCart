import React, { useState } from "react";
import "./index.css";

const PRODUCTS = [
  { id: 1, name: "T-Shirt", price: 15, img: "https://picsum.photos/200?1" },
  { id: 2, name: "Jeans", price: 40, img: "https://picsum.photos/200?2" },
  { id: 3, name: "Sneakers", price: 60, img: "https://picsum.photos/200?3" },
];

export default function App() {
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);

  const addToCart = (id) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setOpen(true);
  };

  const removeItem = (id) => {
    setCart((c) => {
      const copy = { ...c };
      delete copy[id];
      return copy;
    });
  };

  const items = Object.entries(cart).map(([id, qty]) => {
    const p = PRODUCTS.find((p) => p.id === parseInt(id));
    return { ...p, qty };
  });

  const total = items.reduce((s, it) => s + it.qty * it.price, 0);

  return (
    <>
      <header>
        Simple Shopping Cart
        <button
          style={{ float: "right", background: "white" }}
          onClick={() => setOpen(!open)}
        >
          Cart ({items.length})
        </button>
      </header>

      <div className="container">
        <div className="products">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="product">
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>${p.price}</p>
              <button className="add-btn" onClick={() => addToCart(p.id)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <aside className={`cart-panel ${open ? "open" : ""}`}>
        <h2>Your Cart</h2>
        {items.length === 0 && <p>No items.</p>}
        {items.map((it) => (
          <div key={it.id} className="cart-item">
            <span>
              {it.name} × {it.qty}
            </span>
            <span>${it.price * it.qty}</span>
            <button onClick={() => removeItem(it.id)}>x</button>
          </div>
        ))}
        <h3>Total: ${total}</h3>
      </aside>
    </>
  );
}
