import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import Header from './Header';
import Home from './Home';
import Auth from './Auth';
import Cart from './Cart';
import Favorites from './Favorites';
import About from './About';
import Products from './Products';
import Discounts from './Discounts';
import Promotions from './Promotions';
import Settings from './Settings';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/discounts" element={<Discounts />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
