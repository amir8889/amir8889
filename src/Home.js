import React, { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { products } from './data';
import { useApp } from './AppContext';
import ProductCard from './ProductCard';
import './Home.css';

const Home = () => {
  const {
    searchQuery,
    selectedCategory,
    sortBy,
    setSearchQuery,
    setCategory,
    setSort
  } = useApp();

  const [showFilters, setShowFilters] = useState(false);

  // Фильтрация и сортировка товаров
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Фильтр по поиску
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Фильтр по категории
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Сортировка
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  const categories = [
    { id: 'all', name: 'Все товары' },
    { id: 'headphones', name: 'Наушники' },
    { id: 'phones', name: 'Телефоны' },
    { id: 'tvs', name: 'Телевизоры' },
    { id: 'pcs', name: 'ПК' },
    { id: 'mice', name: 'Мышки' },
    { id: 'tablets', name: 'Планшеты' }
  ];

  const sortOptions = [
    { id: 'name', name: 'По названию' },
    { id: 'price-low', name: 'По цене (возрастание)' },
    { id: 'price-high', name: 'По цене (убывание)' }
  ];

  return (
    <div className="home">
      {/* Hero секция */}
      <section className="hero">
        <div className="hero-content">
          <h1>Добро пожаловать в TechMarket</h1>
          <p>Лучшие технологии по лучшим ценам</p>
          <div className="hero-search">
            <FontAwesomeIcon icon={faSearch} />
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Фильтры */}
      <section className="filters-section">
        <div className="filters-container">
          <button
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FontAwesomeIcon icon={faFilter} />
            Фильтры
          </button>

          <div className={`filters ${showFilters ? 'show' : ''}`}>
            {/* Категории */}
            <div className="filter-group">
              <label>Категория:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Сортировка */}
            <div className="filter-group">
              <label>Сортировка:</label>
              <select
                value={sortBy}
                onChange={(e) => setSort(e.target.value)}
              >
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Товары */}
      <section className="products-section">
        <div className="products-container">
          {filteredProducts.length > 0 ? (
            <>
              <div className="products-header">
                <h2>Найдено товаров: {filteredProducts.length}</h2>
              </div>
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="no-products">
              <h3>Товары не найдены</h3>
              <p>Попробуйте изменить параметры поиска или фильтры</p>
            </div>
          )}
        </div>
      </section>

      {/* О нас */}
      <section className="about-section">
        <div className="about-container">
          <h2>О TechMarket</h2>
          <p>
            Мы предлагаем широкий ассортимент качественной техники от ведущих производителей. 
            Наша миссия - сделать современные технологии доступными для каждого.
          </p>
          <div className="features">
            <div className="feature">
              <h3>Качество</h3>
              <p>Только проверенные бренды</p>
            </div>
            <div className="feature">
              <h3>Цены</h3>
              <p>Лучшие цены на рынке</p>
            </div>
            <div className="feature">
              <h3>Сервис</h3>
              <p>Профессиональная поддержка</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 