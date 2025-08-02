import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldAlt, faTruck, faHeadset, faAward } from '@fortawesome/free-solid-svg-icons';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero секция */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>О TechMarket</h1>
          <p>Ваш надежный партнер в мире технологий</p>
        </div>
      </section>

      {/* Основная информация */}
      <section className="about-main">
        <div className="about-container">
          <div className="about-content">
            <h2>Наша история</h2>
            <p>
              TechMarket был основан в 2020 году с целью сделать современные технологии 
              доступными для каждого. Мы начали как небольшой магазин электроники и выросли 
              в один из ведущих онлайн-ритейлеров в сфере технологий.
            </p>
            <p>
              Наша миссия - предоставлять качественные товары от проверенных производителей 
              по конкурентоспособным ценам, обеспечивая при этом отличный сервис и поддержку 
              наших клиентов.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <h3>10,000+</h3>
              <p>Довольных клиентов</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Товаров в каталоге</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Поддержка клиентов</p>
            </div>
            <div className="stat-item">
              <h3>3 года</h3>
              <p>На рынке</p>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="about-features">
        <div className="features-container">
          <h2>Почему выбирают нас</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FontAwesomeIcon icon={faShieldAlt} />
              </div>
              <h3>Гарантия качества</h3>
              <p>
                Все товары проходят тщательную проверку качества перед отправкой. 
                Мы работаем только с официальными поставщиками и производителями.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FontAwesomeIcon icon={faTruck} />
              </div>
              <h3>Быстрая доставка</h3>
              <p>
                Доставляем заказы по всей стране в кратчайшие сроки. 
                Бесплатная доставка при заказе от определенной суммы.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <h3>Поддержка 24/7</h3>
              <p>
                Наша команда поддержки готова помочь вам в любое время. 
                Консультации по выбору товаров и техническая поддержка.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FontAwesomeIcon icon={faAward} />
              </div>
              <h3>Лучшие цены</h3>
              <p>
                Регулярные акции и скидки на популярные товары. 
                Программа лояльности для постоянных клиентов.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Команда */}
      <section className="about-team">
        <div className="team-container">
          <h2>Наша команда</h2>
          <p>
            За нашим успехом стоит команда профессионалов, которые любят технологии 
            и стремятся предоставить лучший сервис нашим клиентам.
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <img src="https://via.placeholder.com/150x150/667eea/FFFFFF?text=CEO" alt="CEO" />
              </div>
              <h3>Александр Петров</h3>
              <p>Генеральный директор</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <img src="https://via.placeholder.com/150x150/764ba2/FFFFFF?text=CTO" alt="CTO" />
              </div>
              <h3>Мария Сидорова</h3>
              <p>Технический директор</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <img src="https://via.placeholder.com/150x150/50C878/FFFFFF?text=CMO" alt="CMO" />
              </div>
              <h3>Дмитрий Козлов</h3>
              <p>Маркетинг директор</p>
            </div>
          </div>
        </div>
      </section>

      {/* Контакты */}
      <section className="about-contact">
        <div className="contact-container">
          <h2>Свяжитесь с нами</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>Адрес</h3>
              <p>г. Москва, ул. Технологическая, 123</p>
            </div>
            <div className="contact-item">
              <h3>Телефон</h3>
              <p>+7 (495) 123-45-67</p>
            </div>
            <div className="contact-item">
              <h3>Email</h3>
              <p>info@techmarket.ru</p>
            </div>
            <div className="contact-item">
              <h3>Время работы</h3>
              <p>Пн-Пт: 9:00 - 18:00</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 