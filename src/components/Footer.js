import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>FoodHub</h4>
          <ul>
            <li><a href="#home">About Us</a></li>
            <li><a href="#careers">Careers</a></li>
            <li><a href="#press">Press</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For Users</h4>
          <ul>
            <li><a href="#codes">Promo Codes</a></li>
            <li><a href="#restaurants">All Restaurants</a></li>
            <li><a href="#offers">Special Offers</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For Restaurants</h4>
          <ul>
            <li><a href="#partner">Partner with us</a></li>
            <li><a href="#business">Business Solutions</a></li>
            <li><a href="#grow">Grow Your Business</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>Email: info@foodhub.com</li>
            <li>Phone: +1-800-FOOD-HUB</li>
            <li>Address: 123 Food Street, City</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 FoodHub. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
