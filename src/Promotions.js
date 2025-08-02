import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGift, faStar, faFire, faRocket } from '@fortawesome/free-solid-svg-icons';
import './Promotions.css';

const Promotions = () => {
  const promotions = [
    {
      id: 1,
      title: "Черная пятница",
      description: "Скидки до 70% на всю технику. Только 24 часа!",
      discount: "70%",
      type: "limited",
      icon: faFire,
      color: "#e74c3c",
      image: "https://via.placeholder.com/400x250/e74c3c/FFFFFF?text=Black+Friday"
    },
    {
      id: 2,
      title: "Подарок при покупке",
      description: "Получите бесплатную доставку при заказе от 5000₽",
      discount: "Бесплатно",
      type: "gift",
      icon: faGift,
      color: "#27ae60",
      image: "https://via.placeholder.com/400x250/27ae60/FFFFFF?text=Free+Gift"
    },
    {
      id: 3,
      title: "VIP клиенты",
      description: "Эксклюзивные предложения для постоянных покупателей",
      discount: "VIP",
      type: "vip",
      icon: faStar,
      color: "#f39c12",
      image: "https://via.placeholder.com/400x250/f39c12/FFFFFF?text=VIP+Offers"
    },
    {
      id: 4,
      title: "Быстрая доставка",
      description: "Доставка в день заказа по Москве",
      discount: "24ч",
      type: "delivery",
      icon: faRocket,
      color: "#3498db",
      image: "https://via.placeholder.com/400x250/3498db/FFFFFF?text=Fast+Delivery"
    }
  ];

  return (
    <div className="promotions-page">
      {/* Hero секция */}
      <section className="promotions-hero">
        <div className="promotions-hero-content">
          <h1>Специальные акции</h1>
          <p>Эксклюзивные предложения и бонусы для наших клиентов</p>
        </div>
      </section>

      {/* Акции */}
      <section className="promotions-content">
        <div className="promotions-container">
          <div className="promotions-header">
            <h2>Текущие акции</h2>
            <p>Участвуйте в акциях и получайте дополнительные бонусы</p>
          </div>

          <div className="promotions-grid">
            {promotions.map(promotion => (
              <div key={promotion.id} className="promotion-card">
                <div className="promotion-image">
                  <img src={promotion.image} alt={promotion.title} />
                  <div className="promotion-badge" style={{ backgroundColor: promotion.color }}>
                    <FontAwesomeIcon icon={promotion.icon} />
                    <span>{promotion.discount}</span>
                  </div>
                </div>

                <div className="promotion-info">
                  <h3>{promotion.title}</h3>
                  <p>{promotion.description}</p>

                  <button className="promotion-btn" style={{ backgroundColor: promotion.color }}>
                    Участвовать
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Программа лояльности */}
      <section className="loyalty-section">
        <div className="loyalty-container">
          <h2>Программа лояльности</h2>
          <div className="loyalty-grid">
            <div className="loyalty-item">
              <div className="loyalty-icon">
                <FontAwesomeIcon icon={faStar} />
              </div>
              <h3>Бронзовый уровень</h3>
              <p>Скидка 5% на все товары</p>
              <ul>
                <li>Минимальная сумма заказа: 1000₽</li>
                <li>Бесплатная доставка от 3000₽</li>
              </ul>
            </div>

            <div className="loyalty-item">
              <div className="loyalty-icon">
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
              </div>
              <h3>Серебряный уровень</h3>
              <p>Скидка 10% на все товары</p>
              <ul>
                <li>Минимальная сумма заказа: 5000₽</li>
                <li>Бесплатная доставка от 2000₽</li>
                <li>Приоритетная поддержка</li>
              </ul>
            </div>

            <div className="loyalty-item">
              <div className="loyalty-icon">
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
                <FontAwesomeIcon icon={faStar} />
              </div>
              <h3>Золотой уровень</h3>
              <p>Скидка 15% на все товары</p>
              <ul>
                <li>Минимальная сумма заказа: 10000₽</li>
                <li>Бесплатная доставка всегда</li>
                <li>Персональный менеджер</li>
                <li>Эксклюзивные предложения</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Как участвовать */}
      <section className="how-to-section">
        <div className="how-to-container">
          <h2>Как участвовать в акциях</h2>
          <div className="how-to-grid">
            <div className="how-to-item">
              <div className="step-number">1</div>
              <h3>Зарегистрируйтесь</h3>
              <p>Создайте аккаунт на сайте для участия в акциях</p>
            </div>
            <div className="how-to-item">
              <div className="step-number">2</div>
              <h3>Выберите акцию</h3>
              <p>Изучите условия акции и выберите подходящую</p>
            </div>
            <div className="how-to-item">
              <div className="step-number">3</div>
              <h3>Сделайте покупку</h3>
              <p>Оформите заказ с учетом условий акции</p>
            </div>
            <div className="how-to-item">
              <div className="step-number">4</div>
              <h3>Получите бонусы</h3>
              <p>Автоматически получите скидки и бонусы</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Promotions; 