import React, { useState } from "react";
import "../componentsCSS/Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Classic Black Frame",
      price: 2499,
      quantity: 1,
      image: "/images/glasses.png"
    }
  ]);

  const updateQuantity = (id, type) => {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? {
            ...item,
            quantity:
              type === "inc" ? item.quantity + 1 : Math.max(1, item.quantity - 1)
          }
        : item
    ));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, "dec")}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, "inc")}>+</button>
                </div>
              </div>

              <div className="item-total">
                ₹{item.price * item.quantity}
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Total: ₹{total}</h2>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
