import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MenuItem from '../components/MenuItem';
import { FaStar, FaClock, FaArrowLeft, FaFire, FaBox } from 'react-icons/fa';
import './RestaurantDetails.css';

function RestaurantDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [restaurant] = useState({
    1: {
      id: 1,
      name: 'Spice Fusion',
      cuisine: 'Indian, Asian, Chinese',
      rating: 4.5,
      deliveryTime: 30,
      location: 'Downtown, City Center',
      image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      todaysSpecials: [
        { id: 'special1', name: 'Spice Fusion Special Thali', description: 'Complete meal with curry, bread, rice & dessert', price: 349, originalPrice: 499, discount: 30, image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'special2', name: 'Tandoori Chicken Special', description: 'Half tandoori chicken with naan & gravy', price: 279, originalPrice: 399, discount: 30, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      comboOffers: [
        { id: 'combo1', name: 'Family Feast Combo', description: '2 Curries + 2 Naan + 1 Rice + Dessert', price: 699, originalPrice: 999, discount: 30, items: ['Butter Chicken', 'Paneer Tikka', 'Tandoori Naan x2', 'Basmati Rice', 'Gulab Jamun'], image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'combo2', name: 'Lunch Value Pack', description: 'Any 1 Main + Naan/Rice + Drink', price: 349, originalPrice: 499, discount: 30, items: ['1 Curry', '1 Bread/Rice', '1 Drink'], image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      menu: [
        { id: 101, name: 'Butter Chicken', description: 'Creamy tomato-based curry', price: 280, originalPrice: 350, discount: 20, category: 'main-course', isVeg: false, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 102, name: 'Paneer Tikka', description: 'Grilled cottage cheese with spices', price: 250, originalPrice: 350, discount: 28, category: 'main-course', isVeg: true, image: 'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 103, name: 'Tandoori Naan', description: 'Traditional Indian bread', price: 80, originalPrice: 100, discount: 20, category: 'breads', isVeg: true, image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 104, name: 'Biryani', description: 'Fragrant rice with meat/vegetables', price: 220, originalPrice: 300, discount: 26, category: 'rice-bowls', isVeg: false, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 105, name: 'Garlic Naan', description: 'Soft naan with garlic butter', price: 90, originalPrice: 120, discount: 25, category: 'breads', isVeg: true, image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 106, name: 'Lamb Curry', description: 'Tender lamb in aromatic spices', price: 320, originalPrice: 400, discount: 20, category: 'main-course', isVeg: false, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      ]
    },
    2: {
      id: 2,
      name: 'Burger Palace',
      cuisine: 'Fast Food, Burgers, Shakes',
      rating: 4.2,
      deliveryTime: 20,
      location: 'Midtown',
      image: 'https://images.pexels.com/photos/5632635/pexels-photo-5632635.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      todaysSpecials: [
        { id: 'special3', name: 'Mega Burger Combo', description: 'Burger + Fries + Drink + Dessert', price: 299, originalPrice: 449, discount: 33, image: 'https://images.pexels.com/photos/5632635/pexels-photo-5632635.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'special4', name: 'Double Cheese Burger', description: 'Two patties with double cheese', price: 249, originalPrice: 349, discount: 28, image: 'https://images.pexels.com/photos/5632635/pexels-photo-5632635.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      comboOffers: [
        { id: 'combo3', name: 'Meal Deal', description: 'Burger + Fries + Drink', price: 199, originalPrice: 349, discount: 43, items: ['1 Burger', 'Medium Fries', '1 Drink'], image: 'https://images.pexels.com/photos/5632635/pexels-photo-5632635.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'combo4', name: 'Party Pack', description: '4 Burgers + 2 Fries + 4 Drinks', price: 799, originalPrice: 1199, discount: 33, items: ['4 Burgers', '2 Fries', '4 Drinks'], image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      menu: [
        { id: 201, name: 'Classic Burger', description: 'Beef patty with lettuce and cheese', price: 180, originalPrice: 249, discount: 27, category: 'burgers', isVeg: false, image: 'https://images.pexels.com/photos/5632635/pexels-photo-5632635.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 202, name: 'Veggie Burger', description: 'Plant-based patty with fresh veggies', price: 150, originalPrice: 249, discount: 39, category: 'burgers', isVeg: true, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 203, name: 'Cheese Fries', description: 'Crispy fries with melted cheese', price: 120, originalPrice: 179, discount: 32, category: 'sides', isVeg: true, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 204, name: 'Milkshake', description: 'Creamy vanilla/chocolate shake', price: 100, originalPrice: 149, discount: 32, category: 'drinks', isVeg: true, image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      ]
    },
    3: {
      id: 3,
      name: 'Pizza Heaven',
      cuisine: 'Italian, Pizza, Pasta',
      rating: 4.7,
      deliveryTime: 25,
      location: 'Uptown',
      image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      todaysSpecials: [
        { id: 'special5', name: 'Supreme Pizza Deal', description: 'Large pizza + 2 garlic breads + drink', price: 449, originalPrice: 699, discount: 35, image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'special6', name: 'Pasta Night Special', description: 'Any pasta + breadstick + dessert', price: 299, originalPrice: 449, discount: 33, image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      comboOffers: [
        { id: 'combo5', name: 'Pizza Party', description: 'Large + Medium Pizza + Garlic Bread', price: 699, originalPrice: 1099, discount: 36, items: ['1 Large Pizza', '1 Medium Pizza', '1 Garlic Bread'], image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'combo6', name: 'Dinner for Two', description: 'Medium Pizza + Pasta + Garlic Bread', price: 549, originalPrice: 849, discount: 35, items: ['1 Medium Pizza', '1 Pasta', '1 Garlic Bread'], image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      menu: [
        { id: 301, name: 'Margherita Pizza', description: 'Classic pizza with basil and mozzarella', price: 250, originalPrice: 349, discount: 28, category: 'pizza', isVeg: true, image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 302, name: 'Pepperoni Pizza', description: 'Pizza with spicy pepperoni slices', price: 280, originalPrice: 399, discount: 29, category: 'pizza', isVeg: false, image: 'https://images.pexels.com/photos/1410960/pexels-photo-1410960.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 303, name: 'Pasta Carbonara', description: 'Creamy pasta with bacon and cheese', price: 240, originalPrice: 349, discount: 31, category: 'pasta', isVeg: false, image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 304, name: 'Garlic Bread', description: 'Toasted bread with garlic butter', price: 100, originalPrice: 149, discount: 32, category: 'sides', isVeg: true, image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      ]
    },
    4: {
      id: 4,
      name: 'Sushi Masters',
      cuisine: 'Japanese, Sushi, Asian',
      rating: 4.8,
      deliveryTime: 35,
      location: 'Premium District',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      todaysSpecials: [
        { id: 'special7', name: 'Sushi Platter Deluxe', description: '20pc assorted sushi + miso soup', price: 599, originalPrice: 899, discount: 33, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'special8', name: 'Salmon Lover', description: 'Salmon sashimi + salmon roll combo', price: 499, originalPrice: 749, discount: 33, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      comboOffers: [
        { id: 'combo7', name: 'Premium Combo', description: '3 Rolls + Sashimi + Miso Soup', price: 699, originalPrice: 1099, discount: 36, items: ['3 Rolls', 'Sashimi Platter', 'Miso Soup'], image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 'combo8', name: 'Couple Special', description: '2 Rolls + 2 Sashimi + Soup', price: 549, originalPrice: 849, discount: 35, items: ['2 Rolls', '2 Sashimi', '1 Soup'], image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' }
      ],
      menu: [
        { id: 401, name: 'California Roll', description: 'Crab, avocado, cucumber', price: 320, originalPrice: 449, discount: 28, category: 'rolls', isVeg: false, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 402, name: 'Veggie Roll', description: 'Fresh vegetables in rice and seaweed', price: 250, originalPrice: 349, discount: 28, category: 'rolls', isVeg: true, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 403, name: 'Salmon Sashimi', description: 'Fresh sliced salmon', price: 350, originalPrice: 499, discount: 29, category: 'sashimi', isVeg: false, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
        { id: 404, name: 'Miso Soup', description: 'Traditional Japanese soup', price: 120, originalPrice: 179, discount: 32, category: 'soups', isVeg: true, image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop' },
      ]
    }
  });

  const currentRestaurant = restaurant[id];

  if (!currentRestaurant) {
    return <div className="container"><p>Restaurant not found</p></div>;
  }

  const categories = ['all', ...new Set(currentRestaurant.menu.map(item => item.category))];
  const filteredMenu = selectedCategory === 'all' 
    ? currentRestaurant.menu 
    : currentRestaurant.menu.filter(item => item.category === selectedCategory);

  return (
    <div className="restaurant-details">
      <div className="restaurant-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <FaArrowLeft /> Back
        </button>
        <img src={currentRestaurant.image} alt={currentRestaurant.name} className="header-image" />
      </div>

      <div className="container">
        <div className="restaurant-info">
          <h1>{currentRestaurant.name}</h1>
          <p className="cuisine">{currentRestaurant.cuisine}</p>
          <div className="info-meta">
            <span><FaStar /> {currentRestaurant.rating}</span>
            <span><FaClock /> {currentRestaurant.deliveryTime} mins</span>
            <span>{currentRestaurant.location}</span>
          </div>
        </div>

        {/* Today's Specials Section */}
        {currentRestaurant.todaysSpecials && currentRestaurant.todaysSpecials.length > 0 && (
          <section className="specials-section">
            <h2><FaFire /> Today's Specials</h2>
            <div className="specials-grid">
              {currentRestaurant.todaysSpecials.map((special) => (
                <div key={special.id} className="special-card">
                  <img src={special.image} alt={special.name} />
                  <div className="discount-badge">{special.discount}% OFF</div>
                  <div className="special-info">
                    <h4>{special.name}</h4>
                    <p>{special.description}</p>
                    <div className="price-section">
                      <span className="discounted-price">₹{special.price}</span>
                      <span className="original-price">₹{special.originalPrice}</span>
                    </div>
                    <button className="add-btn" onClick={() => addToCart({ ...special, restaurantId: currentRestaurant.id })}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Combo Offers Section */}
        {currentRestaurant.comboOffers && currentRestaurant.comboOffers.length > 0 && (
          <section className="combos-section">
            <h2><FaBox /> Combo Offers</h2>
            <div className="combos-grid">
              {currentRestaurant.comboOffers.map((combo) => (
                <div key={combo.id} className="combo-card">
                  <img src={combo.image} alt={combo.name} />
                  <div className="discount-badge combo-badge">{combo.discount}% OFF</div>
                  <div className="combo-info">
                    <h4>{combo.name}</h4>
                    <p className="combo-desc">{combo.description}</p>
                    <div className="combo-items">
                      {combo.items.map((item, idx) => (
                        <span key={idx} className="item-tag">{item}</span>
                      ))}
                    </div>
                    <div className="price-section">
                      <span className="discounted-price">₹{combo.price}</span>
                      <span className="original-price">₹{combo.originalPrice}</span>
                    </div>
                    <button className="add-btn" onClick={() => addToCart({ ...combo, restaurantId: currentRestaurant.id })}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Menu Section with Categories */}
        <div className="menu-section">
          <h2>Menu</h2>
          <div className="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? 'All Items' : cat.replace('-', ' ').toUpperCase()}
              </button>
            ))}
          </div>
          <div className="menu-items">
            {filteredMenu.map((item) => (
              <div key={item.id} className="menu-item-wrapper">
                <MenuItem
                  item={{ ...item, restaurantId: currentRestaurant.id }}
                  onAddToCart={addToCart}
                />
                {item.discount && (
                  <div className="menu-discount-badge">{item.discount}% OFF</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RestaurantDetails;
