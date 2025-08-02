import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPercent, faClock, faTag } from '@fortawesome/free-solid-svg-icons';
import './Discounts.css';

const Discounts = () => {
  const discounts = [
    {
      id: 1,
      title: "Скидка на наушники",
      description: "Скидка 20% на все наушники премиум класса",
      discount: "20%",
      endDate: "2024-12-31",
      category: "Наушники",
      image: "https://via.placeholder.com/400x250/4A90E2/FFFFFF?text=Headphones+Sale"
    },
    {
      id: 2,
      title: "Акция на смартфоны",
      description: "Скидка до 30% на флагманские смартфоны",
      discount: "30%",
      endDate: "2024-11-30",
      category: "Смартфоны",
      image: "https://via.placeholder.com/400x250/50C878/FFFFFF?text=Phones+Sale"
    },
    {
      id: 3,
      title: "Распродажа телевизоров",
      description: "Скидка 25% на все 4K телевизоры",
      discount: "25%",
      endDate: "2024-10-31",
      category: "Телевизоры",
      image: "https://via.placeholder.com/400x250/FF6B6B/FFFFFF?text=TV+Sale"
    },
    {
      id: 4,
      title: "Игровые ПК со скидкой",
      description: "Скидка 15% на игровые компьютеры",
      discount: "15%",
      endDate: "2024-12-15",
      category: "ПК",
      image: "https://via.placeholder.com/400x250/9B59B6/FFFFFF?text=PC+Sale"
    },
    {
      id: 5,
      title: "Мышки для геймеров",
      description: "Скидка 40% на игровые мышки",
      discount: "40%",
      endDate: "2024-11-15",
      category: "Мышки",
      image: "https://via.placeholder.com/400x250/F39C12/FFFFFF?text=Mice+Sale"
    },
    {
      id: 6,
      title: "Планшеты со скидкой",
      description: "Скидка 35% на все планшеты",
      discount: "35%",
      endDate: "2024-12-20",
      category: "Планшеты",
      image: "https://via.placeholder.com/400x250/3498DB/FFFFFF?text=Tablets+Sale"
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
  };

  const getDaysLeft = (dateString) => {
    const endDate = new Date(dateString);
    const today = new Date();
    const diffTime = endDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  return (
    <div className="discounts-page">
      {/* Hero секция */}
      <section className="discounts-hero">
        <div className="discounts-hero-content">
          <h1>Скидки и акции</h1>
          <p>Лучшие предложения на качественную технику</p>
        </div>
      </section>

      {/* Акции */}
      <section className="discounts-content">
        <div className="discounts-container">
          <div className="discounts-header">
            <h2>Текущие акции</h2>
            <p>Не упустите возможность сэкономить на покупке техники</p>
          </div>

          <div className="discounts-grid">
            {discounts.map(discount => (
              <div key={discount.id} className="discount-card">
                <div className="discount-image">
                  <img src={discount.image} alt={discount.title} />
                  <div className="discount-badge">
                    <FontAwesomeIcon icon={faPercent} />
                    <span>{discount.discount}</span>
                  </div>
                </div>

                <div className="discount-info">
                  <div className="discount-category">
                    <FontAwesomeIcon icon={faTag} />
                    <span>{discount.category}</span>
                  </div>

                  <h3>{discount.title}</h3>
                  <p>{discount.description}</p>

                  <div className="discount-timer">
                    <FontAwesomeIcon icon={faClock} />
                    <span>
                      До {formatDate(discount.endDate)} 
                      ({getDaysLeft(discount.endDate)} дней)
                    </span>
                  </div>

                  <button className="discount-btn">
                    Перейти к акции
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Информация о скидках */}
      <section className="discounts-info">
        <div className="info-container">
          <h2>Как получить скидку</h2>
          <div className="info-grid">
            <div className="info-item">
              <h3>1. Выберите товар</h3>
              <p>Найдите товар, на который действует скидка</p>
            </div>
            <div className="info-item">
              <h3>2. Добавьте в корзину</h3>
              <p>Добавьте товар в корзину по акционной цене</p>
            </div>
            <div className="info-item">
              <h3>3. Оформите заказ</h3>
              <p>Завершите покупку и получите скидку</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Discounts; 