import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import './Cart.css';

function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const navigate = useNavigate();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Add items from restaurants to get started</p>
          <button onClick={() => navigate('/')} className="continue-btn">
            Continue Ordering
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-content">
        <h1>Shopping Cart</h1>

        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={`${item.restaurantId}-${item.id}`} className="cart-item">
              <img src={item.image} alt={item.name} className="item-image" />
              <div className="item-info">
                <h4>{item.name}</h4>
                <p className="item-desc">{item.description}</p>
              </div>
              <div className="item-price">₹{item.price}</div>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id, item.restaurantId, item.quantity - 1)}>
                  <FaMinus />
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.restaurantId, item.quantity + 1)}>
                  <FaPlus />
                </button>
              </div>
              <div className="item-total">₹{item.price * item.quantity}</div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id, item.restaurantId)}
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>₹{total}</span>
          </div>
          <div className="summary-row">
            <span>Delivery Charge:</span>
            <span>₹50</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>₹{Math.round(total * 0.1)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>₹{total + 50 + Math.round(total * 0.1)}</span>
          </div>
          <button onClick={() => navigate('/checkout')} className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
