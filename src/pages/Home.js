import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import './Home.css';

function Home() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [restaurants] = useState([
    {
      id: 1,
      name: 'Spice Fusion',
      cuisine: 'Indian, Asian, Chinese',
      rating: 4.5,
      deliveryTime: 30,
      costFor2: '400-600',
      location: 'Downtown, City Center',
      image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: '30% OFF',
      dishes: ['Butter Chicken', 'Paneer Tikka', 'Tandoori Naan', 'Biryani', 'Garlic Naan', 'Lamb Curry']
    },
    {
      id: 2,
      name: 'Burger Palace',
      cuisine: 'Fast Food, Burgers, Shakes',
      rating: 4.2,
      deliveryTime: 20,
      costFor2: '300-500',
      location: 'Midtown',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: '50% OFF',
      dishes: ['Classic Burger', 'Veggie Burger', 'Cheese Fries', 'Milkshake']
    },
    {
      id: 3,
      name: 'Pizza Heaven',
      cuisine: 'Italian, Pizza, Pasta',
      rating: 4.7,
      deliveryTime: 25,
      costFor2: '350-550',
      location: 'Uptown',
      image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: '20% OFF',
      dishes: ['Margherita Pizza', 'Pepperoni Pizza', 'Pasta Carbonara', 'Garlic Bread']
    },
    {
      id: 4,
      name: 'Sushi Masters',
      cuisine: 'Japanese, Sushi, Asian',
      rating: 4.8,
      deliveryTime: 35,
      costFor2: '600-900',
      location: 'Premium District',
      image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: null,
      dishes: ['California Roll', 'Veggie Roll', 'Salmon Sashimi', 'Miso Soup']
    },
    {
      id: 5,
      name: 'Taco Fiesta',
      cuisine: 'Mexican, Tacos, Burritos',
      rating: 4.4,
      deliveryTime: 28,
      costFor2: '300-450',
      location: 'West Side',
      image: 'https://images.pexels.com/photos/2769274/pexels-photo-2769274.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: '25% OFF',
      dishes: ['Chicken Tacos', 'Veggie Tacos', 'Burritos', 'Quesadillas']
    },
    {
      id: 6,
      name: 'Cafe Aroma',
      cuisine: 'Cafe, Desserts, Coffee',
      rating: 4.6,
      deliveryTime: 15,
      costFor2: '200-350',
      location: 'Market Street',
      image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
      offer: '40% OFF',
      dishes: ['Espresso', 'Cappuccino', 'Cheesecake', 'Chocolate Brownie']
    }
  ]);

  // Filter restaurants based on dish search
  const filteredRestaurants = searchQuery.trim() 
    ? restaurants.filter(restaurant => {
        const query = searchQuery.toLowerCase();
        return (
          restaurant.name.toLowerCase().includes(query) ||
          restaurant.cuisine.toLowerCase().includes(query) ||
          restaurant.dishes.some(dish => dish.toLowerCase().includes(query))
        );
      })
    : restaurants;

  return (
    <div className="home">
      {/* <section className="hero">
        <div className="hero-content">
          <h1>Order Food Online</h1>
          <p>Discover delicious food from top restaurants</p>
        </div>
      </section> */}

      <section className="restaurants-section">
        <div className="container">
          {searchQuery && (
            <div className="search-results-header">
              <h2>Search Results for "{searchQuery}"</h2>
              <p>{filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found</p>
            </div>
          )}
          {!searchQuery && <h2>Popular Restaurants</h2>}
          
          {filteredRestaurants.length > 0 ? (
            <div className="restaurants-grid">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No restaurants found for "{searchQuery}"</p>
              <p>Try searching for different dishes or cuisines</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
