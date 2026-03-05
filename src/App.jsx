import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import SplashScreen from './components/common/SplashScreen';

// Pages
import LandingPage from './pages/LandingPage';
import Join from './pages/auth/Join';
import Marketplace from './pages/marketplace/Marketplace';
import ProductDetails from './pages/marketplace/ProductDetails';
import BookingPage from './pages/marketplace/BookingPage';
import BookingSuccess from './pages/marketplace/BookingSuccess';
import CartPage from './pages/marketplace/CartPage';
import CheckoutPage from './pages/marketplace/CheckoutPage';

// Dashboards
import FarmerDashboard from './pages/dashboards/FarmerDashboard';
import ConsumerDashboard from './pages/dashboards/ConsumerDashboard';
import TransportDashboard from './pages/dashboards/TransportDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <CartProvider>
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/book/:id" element={<BookingPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/booking-success" element={<BookingSuccess />} />
            <Route path="/join" element={<Join />} />
            <Route path="/login" element={<Join />} />
            <Route path="/farmer" element={<FarmerDashboard />} />
            <Route path="/consumer" element={<ConsumerDashboard />} />
            <Route path="/transport" element={<TransportDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Catch-all route to LandingPage */}
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
