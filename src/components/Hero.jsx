import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Tìm Xe Ưng Ý - Bán Xe Nhanh Chóng</h1>
          <p className="hero-subtitle">
            Khám phá hàng nghìn xe cũ và xe mới với giá tốt nhất từ các đại lý uy tín và người bán tư nhân
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50,000+</span>
              <span className="stat-label">Xe đang bán</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1,000+</span>
              <span className="stat-label">Đại lý uy tín</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Hãng xe</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;