import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';

// Placeholder components (to be implemented)
const HomePage = () => <div className="container mt-5"><h1>Welcome to MERNShop</h1><p>Your modern e-commerce experience</p></div>;
const ProductsPage = () => <div className="container mt-5"><h1>Products</h1><p>Coming soon...</p></div>;
const CartPage = () => <div className="container mt-5"><h1>Shopping Cart</h1><p>Coming soon...</p></div>;
const LoginPage = () => <div className="container mt-5"><h1>Login</h1><p>Coming soon...</p></div>;
const RegisterPage = () => <div className="container mt-5"><h1>Register</h1><p>Coming soon...</p></div>;

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
        <footer className="bg-dark text-light text-center py-4 mt-5">
          <div className="container">
            <p>&copy; 2025 MERNShop. Built with MERN Stack.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
