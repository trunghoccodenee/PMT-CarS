import React, { useState } from 'react';
import './SignUpModal.css';
import { useAuth } from '../hooks/useAuth';

const SignUpModal = ({ isOpen, onClose, onSwitchToSignIn }) => {
  const { register, loading } = useAuth();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [registerError, setRegisterError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setRegisterError('');
    
    // Validation
    if (formData.password.length < 6) {
      setRegisterError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }
    
    const result = await register(
      formData.email, 
      formData.password, 
      `${formData.firstName} ${formData.lastName}`
    );
    
    if (result.success) {
      onClose();
      setFormData({ firstName: '', lastName: '', email: '', password: '' });
    } else {
      setRegisterError(result.error);
    }
  };

  const handleSocialLogin = (provider) => {
    console.log(`Sign up with ${provider}`);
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
          
          <h2 className="signup-title">Đăng Ký Tài Khoản</h2>
          <p className="signup-description">
          </p>
        </div>

        <div className="modal-body">
          <div className="signup-section">
            <form className="signup-form" onSubmit={handleSubmit}>
              {registerError && (
                <div className="error-message">
                  {registerError}
                </div>
              )}
              <div className="form-row">
                <div className="form-group">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Tên *"
                    className="form-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Họ *"
                    className="form-input"
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email *"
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
                  placeholder="Mật Khẩu *"
                  className="form-input"
                  required
                />
              </div>
              
              <button type="submit" className="signup-btn" disabled={loading}>
                {loading ? 'Đang đăng ký...' : 'Đăng Ký'}
              </button>
            </form>
            
            <p className="signin-prompt">
              Đã có tài khoản CarS?{' '}
              <button className="signin-link" onClick={onSwitchToSignIn}>
                Đăng nhập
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
        
        <div className="modal-footer">
          <p className="terms-text">
            Bằng cách tạo tài khoản, bạn đồng ý với các điều khoản của{' '}
            <a href="#" className="terms-link">Tuyên Bố Bảo Mật</a>,{' '}
            <a href="#" className="terms-link">Thỏa Thuận Khách Truy Cập Trao Đổi Người Bán Tư Nhân (PSX)</a>{' '}
            và <a href="#" className="terms-link">Thỏa Thuận Khách Truy Cập</a> của chúng tôi.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
