# FoodHub - Food Delivery Website

A modern, full-featured food delivery web application built with React, similar to Zomato. Users can browse restaurants, view menus, add items to cart, and place orders.

## Features

✨ **Key Features:**
- 🏪 Browse multiple restaurants
- 🍽️ View detailed restaurant menus
- 🛒 Shopping cart management
- 💳 Secure checkout process
- 📦 Order management
- 🎨 Beautiful, responsive UI
- 📱 Mobile-friendly design
- ⚡ Fast and smooth user experience

## Tech Stack

- **Frontend:** React 18.2.0
- **Routing:** React Router v6
- **Icons:** React Icons
- **HTTP Client:** Axios
- **Build Tool:** Create React App
- **Styling:** CSS3 with responsive design

## Project Structure

```
src/
├── components/
│   ├── Header.js          # App header with search and cart
│   ├── Footer.js          # App footer
│   ├── RestaurantCard.js  # Restaurant card component
│   └── MenuItem.js        # Menu item component
├── pages/
│   ├── Home.js            # Home page with restaurant list
│   ├── RestaurantDetails.js # Restaurant menu details
│   ├── Cart.js            # Shopping cart page
│   └── Checkout.js        # Checkout/payment page
├── App.js                 # Main app component with routing
├── App.css                # App styles
├── index.js               # React entry point
└── index.css              # Global styles
public/
└── index.html             # HTML template
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd c:\development\Websitehub\Food
```

2. Install dependencies:
```bash
npm install
```

### Running the App

Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000` in your browser.

## Usage

1. **Browse Restaurants:** The home page displays a list of available restaurants
2. **View Menu:** Click on any restaurant to see its menu items
3. **Add to Cart:** Click the plus icon to add items to your cart
4. **View Cart:** Click the cart icon in the header to view selected items
5. **Checkout:** Proceed to checkout, fill in delivery details, and payment info
6. **Place Order:** Complete the order placement process

## Features in Detail

### Home Page
- Displays hero section with welcome message
- Shows a grid of popular restaurants
- Each restaurant card displays rating, delivery time, cuisine, and special offers

### Restaurant Details Page
- Large restaurant image header
- Restaurant information (rating, delivery time, location)
- Complete menu with item descriptions and prices
- Add to cart functionality

### Shopping Cart
- View all selected items
- Adjust quantities
- Remove items
- View order summary with subtotal, delivery charges, and taxes

### Checkout
- Delivery address form
- Payment information form
- Order summary
- Order confirmation

## Customization

### Adding New Restaurants

Edit [src/pages/Home.js](src/pages/Home.js) and add restaurant objects to the `restaurants` array:

```javascript
{
  id: 7,
  name: 'Restaurant Name',
  cuisine: 'Cuisine Type',
  rating: 4.5,
  deliveryTime: 30,
  costFor2: '300-500',
  location: 'Location',
  image: 'image-url',
  offer: '20% OFF'
}
```

### Adding Menu Items

Edit [src/pages/RestaurantDetails.js](src/pages/RestaurantDetails.js) and add items to the menu array:

```javascript
{
  id: 501,
  name: 'Dish Name',
  description: 'Dish description',
  price: 250,
  isVeg: true,
  image: 'image-url'
}
```

### Styling

All components have separate CSS files for easy customization. Modify colors, fonts, and layouts in the respective CSS files.

## Future Enhancements

- Backend API integration
- User authentication and accounts
- Order history and tracking
- Real-time order status updates
- Reviews and ratings
- Search and filter functionality
- Multiple payment gateways
- Delivery address autocomplete
- Promo code system
- Admin dashboard

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Ordering! 🍕🍔🍜**
