import React, { useState } from 'react';
import RestaurantCard from '../components/RestaurantCard';
import './Home.css';

function Home() {
  const [restaurants] = useState([
    {
      id: 1,
      name: 'Spice Fusion',
      cuisine: 'Indian, Asian, Chinese',
      rating: 4.5,
      deliveryTime: 30,
      costFor2: '400-600',
      location: 'Downtown, City Center',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
      offer: '30% OFF'
    },
    {
      id: 2,
      name: 'Burger Palace',
      cuisine: 'Fast Food, Burgers, Shakes',
      rating: 4.2,
      deliveryTime: 20,
      costFor2: '300-500',
      location: 'Midtown',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
      offer: '50% OFF'
    },
    {
      id: 3,
      name: 'Pizza Heaven',
      cuisine: 'Italian, Pizza, Pasta',
      rating: 4.7,
      deliveryTime: 25,
      costFor2: '350-550',
      location: 'Uptown',
      image: 'https://images.unsplash.com/photo-1614707267537-b85faf00021d?w=400&h=300&fit=crop',
      offer: '20% OFF'
    },
    {
      id: 4,
      name: 'Sushi Masters',
      cuisine: 'Japanese, Sushi, Asian',
      rating: 4.8,
      deliveryTime: 35,
      costFor2: '600-900',
      location: 'Premium District',
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
      offer: null
    },
    {
      id: 5,
      name: 'Taco Fiesta',
      cuisine: 'Mexican, Tacos, Burritos',
      rating: 4.4,
      deliveryTime: 28,
      costFor2: '300-450',
      location: 'West Side',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
      offer: '25% OFF'
    },
    {
      id: 6,
      name: 'Cafe Aroma',
      cuisine: 'Cafe, Desserts, Coffee',
      rating: 4.6,
      deliveryTime: 15,
      costFor2: '200-350',
      location: 'Market Street',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
      offer: '40% OFF'
    }
  ]);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Order Food Online</h1>
          <p>Discover delicious food from top restaurants</p>
        </div>
      </section>

      <section className="restaurants-section">
        <div className="container">
          <h2>Popular Restaurants</h2>
          <div className="restaurants-grid">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
