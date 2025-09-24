import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import SignInModal from './SignInModal';
import SignUpModal from './SignUpModal';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const handleSignInClick = () => {
    setIsSignInOpen(true);
  };


  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const closeUserMenu = () => {
    setIsUserMenuOpen(false);
  };

  const handleCloseModals = () => {
    setIsSignInOpen(false);
    setIsSignUpOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserMenuOpen]);

  const handleSwitchToSignUp = () => {
    setIsSignInOpen(false);
    setIsSignUpOpen(true);
  };

  const handleSwitchToSignIn = () => {
    setIsSignUpOpen(false);
    setIsSignInOpen(true);
  };
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-text">CarS</span>
          <div className="logo-icon">C</div>
        </Link>
        
    <nav className="navigation">
      <ul className="nav-list">
        <li><Link to="/used-cars">Xe Cũ</Link></li>
        <li><Link to="/new-cars">Xe Mới</Link></li>
        <li><Link to="/sell-my-car">Bán Xe Của Tôi</Link></li>
      </ul>
    </nav>
        
    <div className="header-actions">
      <div className="dollar-icon">💰</div>
      {user ? (
        <div className="user-menu" ref={userMenuRef}>
          <div className="user-info" onClick={toggleUserMenu}>
            <span className="user-icon">👤</span>
            <span className="user-name">{user.name}</span>
            {isAdmin() && <span className="admin-badge">ADMIN</span>}
            <span className="dropdown-arrow">▼</span>
          </div>
          
          {isUserMenuOpen && (
            <div className="user-dropdown">
              <div className="dropdown-header">
                <div className="user-avatar">👤</div>
                <div className="user-details">
                  <h4>{user.name}</h4>
                  <p>{user.email}</p>
                  {isAdmin() && <span className="admin-badge-small">ADMIN</span>}
                </div>
              </div>
              
              <div className="dropdown-menu">
                <Link to="/profile" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">👤</span>
                  <span>Thông tin cá nhân</span>
                </Link>
                
                <Link to="/seller-dashboard" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">📊</span>
                  <span>Dashboard bán xe</span>
                </Link>
                
                <Link to="/my-listings" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">🚗</span>
                  <span>Tin đăng của tôi</span>
                </Link>
                
                <Link to="/favorites" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">❤️</span>
                  <span>Xe yêu thích</span>
                </Link>
                
                <Link to="/messages" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">💬</span>
                  <span>Tin nhắn</span>
                </Link>
                
                <Link to="/notifications" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">🔔</span>
                  <span>Thông báo</span>
                </Link>
                
                {isAdmin() && (
                  <Link to="/admin" className="dropdown-item admin-item" onClick={closeUserMenu}>
                    <span className="item-icon">⚙️</span>
                    <span>Quản trị hệ thống</span>
                  </Link>
                )}
                
                <div className="dropdown-divider"></div>
                
                <Link to="/settings" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">⚙️</span>
                  <span>Cài đặt</span>
                </Link>
                
                <Link to="/help" className="dropdown-item" onClick={closeUserMenu}>
                  <span className="item-icon">❓</span>
                  <span>Trợ giúp</span>
                </Link>
                
                <button className="dropdown-item logout-item" onClick={handleLogout}>
                  <span className="item-icon">🚪</span>
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="signin-link" onClick={handleSignInClick}>
          <span className="user-icon">👤</span>
          Đăng Nhập
        </div>
      )}
    </div>
      </div>
      
      <SignInModal 
        isOpen={isSignInOpen}
        onClose={handleCloseModals}
        onSwitchToSignUp={handleSwitchToSignUp}
      />
      
      <SignUpModal 
        isOpen={isSignUpOpen}
        onClose={handleCloseModals}
        onSwitchToSignIn={handleSwitchToSignIn}
      />
    </header>
  );
};

export default Header;
