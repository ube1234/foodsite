import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import './Header.css';

function Header({ cartCount, onDishSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Pass search query to parent or navigate with search results
      if (onDishSearch) {
        onDishSearch(searchQuery);
      }
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
    {/* Navigation Bar */}
      <nav className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <h1>FoodHub</h1>
          </Link>

          <form className="search-bar" onSubmit={handleSearch}>
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search dishes, cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <Link to="/cart" className="cart-link">
            <FaShoppingCart className="cart-icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </nav>
      {/* Hero Header with Background Image */}
      <header className="header-hero">
        <div className="header-overlay"></div>
        <img 
          src="https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop" 
          alt="Food Header" 
          className="header-bg-image"
        />
        <div className="header-content">
          <h1 className="header-title">FoodHub</h1>
          <p className="header-subtitle">Order Food Online</p>
          <p className="header-description">Discover delicious food from top restaurants</p>
          <form className="hero-search-bar" onSubmit={handleSearch}>
            <FaSearch className="hero-search-icon" />
            <input
              type="text"
              placeholder="Search dishes, cuisines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
      </header>

      
    </>
  );
}

export default Header;
