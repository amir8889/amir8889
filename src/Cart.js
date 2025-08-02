import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faMinus, faPlus, faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { useApp } from './AppContext';
import './Cart.css';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    currentUser
  } = useApp();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    alert('Функция оформления заказа будет добавлена в будущем!');
  };

  if (!currentUser) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <FontAwesomeIcon icon={faShoppingCart} className="empty-icon" />
          <h2>Корзина недоступна</h2>
          <p>Пожалуйста, войдите в систему для доступа к корзине</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-empty">
          <FontAwesomeIcon icon={faShoppingCart} className="empty-icon" />
          <h2>Корзина пуста</h2>
          <p>Добавьте товары в корзину для покупки</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Корзина</h1>
        <p>Товаров в корзине: {cart.length}</p>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
              </div>
              
              <div className="item-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="item-price">${item.price}</div>
              </div>

              <div className="item-quantity">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  <FontAwesomeIcon icon={faMinus} />
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  <FontAwesomeIcon icon={faPlus} />
                </button>
              </div>

              <div className="item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                title="Удалить из корзины"
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Итого</h3>
          <div className="summary-item">
            <span>Товары ({cart.length}):</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>Доставка:</span>
            <span>Бесплатно</span>
          </div>
          <div className="summary-total">
            <span>К оплате:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          
          <button className="checkout-btn" onClick={handleCheckout}>
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart; 