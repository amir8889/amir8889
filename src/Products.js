import React, { useState, useMemo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { products } from './data';
import { useApp } from './AppContext';
import ProductCard from './ProductCard';
import './Products.css';

const Products = () => {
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
    <div className="products-page">
      {/* Заголовок */}
      <section className="products-hero">
        <div className="products-hero-content">
          <h1>Каталог товаров</h1>
          <p>Широкий ассортимент качественной техники</p>
        </div>
      </section>

      {/* Фильтры */}
      <section className="products-filters">
        <div className="filters-container">
          <div className="filters-header">
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FontAwesomeIcon icon={faFilter} />
              Фильтры
            </button>
            <div className="search-container">
              <FontAwesomeIcon icon={faSearch} />
              <input
                type="text"
                placeholder="Поиск товаров..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={`filters ${showFilters ? 'show' : ''}`}>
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
      <section className="products-content">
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
    </div>
  );
};

export default Products; 