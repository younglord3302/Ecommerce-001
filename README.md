# MERN E-Commerce Website

A full-stack e-commerce application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### Backend
- **User Authentication**: JWT-based registration, login, logout
- **Product Management**: CRUD operations, categories, search, filtering
- **Shopping Cart**: Add/remove items, quantity management
- **Order Processing**: Complete order lifecycle, payment integration ready
- **MongoDB Database**: Comprehensive data models with validation

### Frontend
- **Responsive Design**: Mobile-first approach with Bootstrap
- **User Authentication**: Context-based state management
- **Product Catalog**: Browse, search, and filter products
- **Shopping Cart**: Real-time cart updates
- **Modern UI**: Clean, intuitive interface

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS support

### Frontend
- React with Hooks
- React Router for navigation
- Axios for API calls
- Bootstrap for styling
- Context API for state management

## Installation & Setup

### Prerequisites
- Node.js (v14+ recommended)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file in server directory:
   ```bash
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-jwt-secret-here-make-it-long-and-random
   JWT_EXPIRE=30d
   JWT_COOKIE_EXPIRE=30
   MONGODB_URI=mongodb://127.0.0.1:27017/mern-ecommerce

   # For payments (optional)
   # STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
   # STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   ```

4. Start MongoDB service (if using local MongoDB)

5. Seed the database (optional):
   ```bash
   npm run seed
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/logout` - Logout user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/featured/all` - Get featured products
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search/:keyword` - Search products
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get single order
- `GET /api/orders/me/all` - Get user's orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (Admin)
- `DELETE /api/orders/:id` - Delete order (Admin)

## Database Models

### User Model
- name, email, password
- role (user/admin)
- address, phone
- verification status

### Product Model
- name, description, price
- images, category, brand
- stock, SKU, weight
- rating, reviews
- SEO fields

### Cart Model
- user reference
- items (product, quantity, variants)
- total calculations

### Order Model
- user reference
- items, addresses
- payment/order status
- totals and tracking

## Testing the Application

1. **Start Backend**: Ensure the server is running on port 5000
2. **Start Frontend**: React app should be accessible on port 3000
3. **Test API**: Use tools like Postman or curl to test endpoints
4. **Data Seeding**: Use `npm run seed` to populate sample data

### Sample API Test
```bash
# Test server connectivity
curl http://localhost:5000/

# View all products
curl http://localhost:5000/api/products
```

## Project Structure

```
mern-ecommerce/
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── seeder.js
│   ├── package.json
│   └── .env
└── client/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   └── App.js
    ├── package.json
    └── public/
```

## Development Notes

- **Security**: JWT tokens for authentication, bcrypt for password hashing
- **Validation**: Comprehensive input validation with error handling
- **Scalability**: Modular structure with separate concerns
- **Performance**: Optimized queries with MongoDB indexing
- **Responsive**: Mobile-first design with Bootstrap

## Future Enhancements

- Payment gateway integration (Stripe)
- Admin dashboard
- Product reviews and ratings
- Wishlist functionality
- Email notifications
- Advanced search and filtering
- Inventory management
- Analytics and reporting

## License

This project is for educational purposes and can be modified according to your needs.
