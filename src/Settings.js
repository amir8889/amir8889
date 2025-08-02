import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faBell, faShieldAlt, faPalette, faGlobe, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useApp } from './AppContext';
import './Settings.css';

const Settings = () => {
  const { currentUser, logout } = useApp();
  const [activeTab, setActiveTab] = useState('profile');

  const handleLogout = () => {
    logout();
  };

  if (!currentUser) {
    return (
      <div className="settings-container">
        <div className="settings-empty">
          <h2>Настройки недоступны</h2>
          <p>Пожалуйста, войдите в систему для доступа к настройкам</p>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-page">
      {/* Hero секция */}
      <section className="settings-hero">
        <div className="settings-hero-content">
          <h1>Настройки</h1>
          <p>Управление аккаунтом и предпочтениями</p>
        </div>
      </section>

      {/* Контент */}
      <section className="settings-content">
        <div className="settings-container">
          <div className="settings-sidebar">
            <div className="sidebar-item" onClick={() => setActiveTab('profile')}>
              <FontAwesomeIcon icon={faUser} />
              <span>Профиль</span>
            </div>
            <div className="sidebar-item" onClick={() => setActiveTab('notifications')}>
              <FontAwesomeIcon icon={faBell} />
              <span>Уведомления</span>
            </div>
            <div className="sidebar-item" onClick={() => setActiveTab('security')}>
              <FontAwesomeIcon icon={faShieldAlt} />
              <span>Безопасность</span>
            </div>
            <div className="sidebar-item" onClick={() => setActiveTab('appearance')}>
              <FontAwesomeIcon icon={faPalette} />
              <span>Внешний вид</span>
            </div>
            <div className="sidebar-item" onClick={() => setActiveTab('language')}>
              <FontAwesomeIcon icon={faGlobe} />
              <span>Язык</span>
            </div>
            <div className="sidebar-item logout" onClick={handleLogout}>
              <FontAwesomeIcon icon={faSignOutAlt} />
              <span>Выйти</span>
            </div>
          </div>

          <div className="settings-main">
            {activeTab === 'profile' && (
              <div className="settings-section">
                <h2>Профиль пользователя</h2>
                <div className="profile-info">
                  <div className="profile-avatar">
                    <img src={`https://via.placeholder.com/100x100/667eea/FFFFFF?text=${currentUser.name.charAt(0)}`} alt="Avatar" />
                  </div>
                  <div className="profile-details">
                    <h3>{currentUser.name}</h3>
                    <p>{currentUser.email}</p>
                  </div>
                </div>
                <form className="profile-form">
                  <div className="form-group">
                    <label>Имя</label>
                    <input type="text" defaultValue={currentUser.name} />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue={currentUser.email} />
                  </div>
                  <button type="submit" className="save-btn">Сохранить изменения</button>
                </form>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2>Настройки уведомлений</h2>
                <div className="notification-settings">
                  <div className="notification-item">
                    <div className="notification-info">
                      <h3>Email уведомления</h3>
                      <p>Получать уведомления о заказах и акциях на email</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="notification-item">
                    <div className="notification-info">
                      <h3>SMS уведомления</h3>
                      <p>Получать SMS о статусе заказа</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="notification-item">
                    <div className="notification-info">
                      <h3>Пуш-уведомления</h3>
                      <p>Получать уведомления в браузере</p>
                    </div>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="settings-section">
                <h2>Безопасность</h2>
                <div className="security-settings">
                  <div className="security-item">
                    <h3>Изменить пароль</h3>
                    <form className="password-form">
                      <div className="form-group">
                        <label>Текущий пароль</label>
                        <input type="password" />
                      </div>
                      <div className="form-group">
                        <label>Новый пароль</label>
                        <input type="password" />
                      </div>
                      <div className="form-group">
                        <label>Подтвердите новый пароль</label>
                        <input type="password" />
                      </div>
                      <button type="submit" className="save-btn">Изменить пароль</button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="settings-section">
                <h2>Внешний вид</h2>
                <div className="appearance-settings">
                  <div className="appearance-item">
                    <h3>Тема</h3>
                    <div className="theme-options">
                      <label className="theme-option">
                        <input type="radio" name="theme" value="light" defaultChecked />
                        <span>Светлая</span>
                      </label>
                      <label className="theme-option">
                        <input type="radio" name="theme" value="dark" />
                        <span>Темная</span>
                      </label>
                      <label className="theme-option">
                        <input type="radio" name="theme" value="auto" />
                        <span>Авто</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="settings-section">
                <h2>Язык</h2>
                <div className="language-settings">
                  <div className="language-item">
                    <h3>Выберите язык</h3>
                    <select className="language-select">
                      <option value="ru">Русский</option>
                      <option value="en">English</option>
                      <option value="de">Deutsch</option>
                      <option value="fr">Français</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Settings; 