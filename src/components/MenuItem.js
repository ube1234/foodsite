import React from 'react';
import { FaPlus } from 'react-icons/fa';
import './MenuItem.css';

function MenuItem({ item, onAddToCart }) {
  return (
    <div className="menu-item">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
        {item.isVeg && <span className="veg-badge">🌱 VEG</span>}
      </div>
      <div className="item-details">
        <h4>{item.name}</h4>
        <p className="description">{item.description}</p>
        <div className="item-footer">
          <div className="price-info">
            {item.originalPrice ? (
              <>
                <span className="current-price">₹{item.price}</span>
                <span className="original-price">₹{item.originalPrice}</span>
                {item.discount && <span className="discount-percent">{item.discount}% OFF</span>}
              </>
            ) : (
              <span className="current-price">₹{item.price}</span>
            )}
          </div>
          <button
            className="add-btn"
            onClick={() => onAddToCart(item)}
            title="Add to cart"
          >
            <FaPlus />
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuItem;
