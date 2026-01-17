import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaClock, FaRupeeSign } from 'react-icons/fa';
import './RestaurantCard.css';

function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card-link">
      <div className="restaurant-card">
        <div className="restaurant-image">
          <img src={restaurant.image} alt={restaurant.name} />
          {restaurant.offer && <span className="offer-badge">{restaurant.offer}</span>}
        </div>
        <div className="restaurant-info">
          <h3>{restaurant.name}</h3>
          <p className="cuisine">{restaurant.cuisine}</p>
          <div className="restaurant-meta">
            <span className="rating">
              <FaStar /> {restaurant.rating}
            </span>
            <span className="delivery-time">
              <FaClock /> {restaurant.deliveryTime} min
            </span>
            <span className="cost">
              <FaRupeeSign /> {restaurant.costFor2}
            </span>
          </div>
          <p className="location">{restaurant.location}</p>
        </div>
      </div>
    </Link>
  );
}

export default RestaurantCard;
