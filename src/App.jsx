import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import LandingPage from './pages/LandingPage';
import Login from './pages/auth/Login';
import Marketplace from './pages/marketplace/Marketplace';
import ProductDetails from './pages/marketplace/ProductDetails';

// Dashboards
import FarmerDashboard from './pages/dashboards/FarmerDashboard';
import ConsumerDashboard from './pages/dashboards/ConsumerDashboard';
import TransportDashboard from './pages/dashboards/TransportDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/farmer" element={<FarmerDashboard />} />
          <Route path="/consumer" element={<ConsumerDashboard />} />
          <Route path="/transport" element={<TransportDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Catch-all route to LandingPage */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
