import React from 'react';
import './FeatureCards.css';

const FeatureCards = () => {
  const features = [
    {
      icon: '🚗💸',
      title: 'Bán Xe Của Tôi',
      description: 'Kiếm nhiều tiền hơn khi bạn tự bán xe của mình.',
      link: 'Đăng tin bán xe',
      linkColor: '#3b82f6'
    },
    {
      icon: '📈💎',
      title: 'Tìm Hiểu Giá Trị Xe Của Bạn',
      description: 'Nhận được giá trị của chiếc xe bạn muốn bán hoặc mua.',
      link: 'Định giá xe',
      linkColor: '#3b82f6'
    },
    {
      icon: '⚡💳',
      title: 'Nhận Báo Giá Tiền Mặt Tức Thì',
      description: 'Sử dụng báo giá để mua xe khác hoặc nhận tiền mặt. Lựa chọn là của bạn.',
      link: 'Bắt đầu báo giá',
      linkColor: '#3b82f6'
    },
    {
      icon: '🏆✨',
      title: 'Tìm Xe Chính Hãng',
      description: 'Tiết kiệm tiền và có được xe cũ chất lượng khi mua xe Certified Pre-Owned (CPO).',
      link: 'Tìm xe chính hãng',
      linkColor: '#3b82f6'
    }
  ];

  return (
    <section className="feature-cards">
      <div className="cards-container">
        <div className="cards-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="card-icon">
                <span className="icon">{feature.icon}</span>
              </div>
              
              <div className="card-content">
                <h3 className="card-title">{feature.title}</h3>
                <p className="card-description">{feature.description}</p>
                <a 
                  href="#" 
                  className="card-link"
                  style={{ color: feature.linkColor }}
                >
                  {feature.link}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
