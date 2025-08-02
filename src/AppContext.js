import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  cart: [],
  favorites: [],
  currentUser: null,
  searchQuery: '',
  selectedCategory: 'all',
  sortBy: 'name'
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingCartItem = state.cart.find(item => item.id === action.payload.id);
      if (existingCartItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'TOGGLE_FAVORITE':
      const isFavorite = state.favorites.includes(action.payload);
      return {
        ...state,
        favorites: isFavorite
          ? state.favorites.filter(id => id !== action.payload)
          : [...state.favorites, action.payload]
      };

    case 'SET_USER':
      return {
        ...state,
        currentUser: action.payload
      };

    case 'LOGOUT':
      return {
        ...state,
        currentUser: null
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };

    case 'SET_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload
      };

    case 'SET_SORT':
      return {
        ...state,
        sortBy: action.payload
      };

    case 'LOAD_STATE':
      return {
        ...state,
        ...action.payload
      };

    default:
      return state;
  }
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Загрузка состояния из localStorage при инициализации
  useEffect(() => {
    const savedState = localStorage.getItem('techmarket-state');
    if (savedState) {
      const parsedState = JSON.parse(savedState);
      dispatch({ type: 'LOAD_STATE', payload: parsedState });
    }
  }, []);

  // Сохранение состояния в localStorage при изменении
  useEffect(() => {
    localStorage.setItem('techmarket-state', JSON.stringify({
      cart: state.cart,
      favorites: state.favorites,
      currentUser: state.currentUser
    }));
  }, [state.cart, state.favorites, state.currentUser]);

  const addToCart = (product) => {
    if (!state.currentUser) {
      alert('Пожалуйста, войдите в систему для добавления товаров в корзину');
      return;
    }
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id: productId, quantity } });
    }
  };

  const toggleFavorite = (productId) => {
    if (!state.currentUser) {
      alert('Пожалуйста, войдите в систему для добавления товаров в избранное');
      return;
    }
    dispatch({ type: 'TOGGLE_FAVORITE', payload: productId });
  };

  const login = (user) => {
    dispatch({ type: 'SET_USER', payload: user });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const setCategory = (category) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
  };

  const setSort = (sortBy) => {
    dispatch({ type: 'SET_SORT', payload: sortBy });
  };

  const getCartTotal = () => {
    return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
  };

  const getFavoritesCount = () => {
    return state.favorites.length;
  };

  const isFavorite = (productId) => {
    return state.favorites.includes(productId);
  };

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    toggleFavorite,
    login,
    logout,
    setSearchQuery,
    setCategory,
    setSort,
    getCartTotal,
    getCartCount,
    getFavoritesCount,
    isFavorite
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}; 