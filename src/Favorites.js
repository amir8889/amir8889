import React, { useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faTrash } from '@fortawesome/free-solid-svg-icons';
import { products } from './data';
import { useApp } from './AppContext';
import ProductCard from './ProductCard';
import './Favorites.css';

const Favorites = () => {
  const {
    favorites,
    toggleFavorite,
    currentUser
  } = useApp();

  const favoriteProducts = useMemo(() => {
    return products.filter(product => favorites.includes(product.id));
  }, [favorites]);

  const handleRemoveFromFavorites = (productId) => {
    toggleFavorite(productId);
  };

  if (!currentUser) {
    return (
      <div className="favorites-container">
        <div className="favorites-empty">
          <FontAwesomeIcon icon={faHeart} className="empty-icon" />
          <h2>Избранное недоступно</h2>
          <p>Пожалуйста, войдите в систему для доступа к избранному</p>
        </div>
      </div>
    );
  }

  if (favoriteProducts.length === 0) {
    return (
      <div className="favorites-container">
        <div className="favorites-empty">
          <FontAwesomeIcon icon={faHeart} className="empty-icon" />
          <h2>Избранное пусто</h2>
          <p>Добавьте товары в избранное для быстрого доступа</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <h1>Избранное</h1>
        <p>Товаров в избранном: {favoriteProducts.length}</p>
      </div>

      <div className="favorites-content">
        <div className="favorites-grid">
          {favoriteProducts.map(product => (
            <div key={product.id} className="favorite-item">
              <ProductCard product={product} />
              <button
                className="remove-favorite-btn"
                onClick={() => handleRemoveFromFavorites(product.id)}
                title="Удалить из избранного"
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites; 