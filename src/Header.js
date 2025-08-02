import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faUser, faSearch, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import { useApp } from './AppContext';
import './Header.css';

const Header = () => {
  const {
    currentUser,
    logout,
    getCartCount,
    getFavoritesCount,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Логотип */}
        <Link to="/" className="logo">
          <h1>TechMarket</h1>
        </Link>

        {/* Навигация */}
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Главная</Link>
          <Link to="/products" onClick={() => setIsMobileMenuOpen(false)}>Товары</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>О нас</Link>
          <Link to="/discounts" onClick={() => setIsMobileMenuOpen(false)}>Скидки</Link>
          <Link to="/promotions" onClick={() => setIsMobileMenuOpen(false)}>Акции</Link>
          <Link to="/settings" onClick={() => setIsMobileMenuOpen(false)}>Настройки</Link>
        </nav>

        {/* Поиск */}
        <div className={`search-container ${isSearchOpen ? 'search-open' : ''}`}>
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
          <button
            className="search-toggle"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FontAwesomeIcon icon={faSearch} />
          </button>
        </div>

        {/* Правая часть */}
        <div className="header-right">
          {/* Избранное */}
          <Link to="/favorites" className="header-icon">
            <FontAwesomeIcon icon={faHeart} />
            {getFavoritesCount() > 0 && (
              <span className="icon-count">{getFavoritesCount()}</span>
            )}
          </Link>

          {/* Корзина */}
          <Link to="/cart" className="header-icon">
            <FontAwesomeIcon icon={faShoppingCart} />
            {getCartCount() > 0 && (
              <span className="icon-count">{getCartCount()}</span>
            )}
          </Link>

          {/* Пользователь */}
          {currentUser ? (
            <div className="user-menu">
              <button className="user-button">
                <FontAwesomeIcon icon={faUser} />
                <span>{currentUser.name}</span>
              </button>
              <div className="user-dropdown">
                <button onClick={handleLogout}>Выйти</button>
              </div>
            </div>
          ) : (
            <Link to="/auth" className="login-button">
              Войти
            </Link>
          )}

          {/* Мобильное меню */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header; 