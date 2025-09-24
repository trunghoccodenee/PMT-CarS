import React from 'react';
import './AutoIntelligence.css';

const AutoIntelligence = () => {
  const handleLearnMore = () => {
    console.log('Learn more about Auto Intelligence');
  };

  return (
    <section className="auto-intelligence">
      <div className="intelligence-container">
        <div className="intelligence-content">
          <div className="intelligence-left">
            <div className="intelligence-illustration">
              <div className="person-icon">👨</div>
              <div className="glowing-a">A</div>
            </div>
          </div>
          
          <div className="intelligence-right">
            <h2 className="intelligence-title">This is Auto Intelligence.</h2>
            <p className="intelligence-subtitle">Only on CarS</p>
            <p className="intelligence-description">
              Where buying a car is totally synced to you.
            </p>
            
            <button className="learn-more-btn" onClick={handleLearnMore}>
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutoIntelligence;
