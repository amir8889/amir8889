import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faEye } from '@fortawesome/free-solid-svg-icons';
import { useApp } from './AppContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const {
    addToCart,
    toggleFavorite,
    isFavorite,
    currentUser
  } = useApp();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  const handleViewDetails = () => {
    // Здесь можно добавить модальное окно или переход на страницу товара
    console.log('View details for:', product.name);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button
            className={`overlay-btn ${isFavorite(product.id) ? 'active' : ''}`}
            onClick={handleToggleFavorite}
            title={isFavorite(product.id) ? 'Удалить из избранного' : 'Добавить в избранное'}
          >
            <FontAwesomeIcon icon={faHeart} />
          </button>
          <button
            className="overlay-btn"
            onClick={handleViewDetails}
            title="Посмотреть детали"
          >
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-price">${product.price}</div>
        
        <button
          className={`add-to-cart-btn ${!currentUser ? 'disabled' : ''}`}
          onClick={handleAddToCart}
          disabled={!currentUser}
          title={!currentUser ? 'Войдите для добавления в корзину' : 'Добавить в корзину'}
        >
          <FontAwesomeIcon icon={faShoppingCart} />
          {currentUser ? 'В корзину' : 'Войти'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard; 