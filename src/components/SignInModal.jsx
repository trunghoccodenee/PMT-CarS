import React, { useState } from 'react';
import './SignInModal.css';
import { useAuth } from '../hooks/useAuth';

const SignInModal = ({ isOpen, onClose, onSwitchToSignUp }) => {
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loginError, setLoginError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    
    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      onClose();
      setFormData({ email: '', password: '' });
    } else {
      setLoginError(result.error);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="modal-header">
          <div className="brand-logos">
            <div className="cars-logo">
              <span className="logo-text">CarS</span>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="signin-section">
            <h2 className="signin-title">Đăng Nhập</h2>
            
            <form className="signin-form" onSubmit={handleSubmit}>
              {loginError && (
                <div className="error-message">
                  {loginError}
                </div>
              )}
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email"
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Mật Khẩu"
                  className="form-input"
                  required
                />
              </div>
              
              <button type="submit" className="signin-btn" disabled={loading}>
                {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
              </button>
            </form>
            
            <a href="#" className="forgot-password">Quên mật khẩu?</a>
            
            <p className="signup-prompt">
              Chưa có tài khoản CarS?{' '}
              <button className="signup-link" onClick={onSwitchToSignUp}>
                Đăng ký
              </button>
            </p>
          </div>
          
          <div className="divider">
            <span>hoặc</span>
          </div>
          
          <div className="social-section">
            <button 
              className="social-btn google-btn"
              onClick={() => handleSocialLogin('Google')}
            >
              <i className="fab fa-google"></i>
              Tiếp tục với Google
            </button>
            
            <button 
              className="social-btn apple-btn"
              onClick={() => handleSocialLogin('Apple')}
            >
              <i className="fab fa-apple"></i>
              Tiếp tục với Apple
            </button>
            
            <button 
              className="social-btn facebook-btn"
              onClick={() => handleSocialLogin('Facebook')}
            >
              <i className="fab fa-facebook-f"></i>
              Tiếp tục với Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignInModal;
