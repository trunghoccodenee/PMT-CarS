import React, { useState } from 'react';
import './ShopByBudget.css';

const ShopByBudget = () => {
  const [budget, setBudget] = useState('450');
  const [period, setPeriod] = useState('month');

  const handleBudgetChange = (e) => {
    setBudget(e.target.value);
  };

  const handlePeriodChange = (e) => {
    setPeriod(e.target.value);
  };

  const handleContinue = () => {
    console.log('Budget:', budget, 'Period:', period);
  };

  return (
    <section className="shop-by-budget">
      <div className="budget-container">
        <div className="budget-content">
          <div className="budget-left">
            <h2 className="budget-title">Shop by Budget</h2>
            <p className="budget-subtitle">
            
            </p>
            
            <div className="budget-form">
              <div className="budget-inputs">
                <div className="budget-field">
                  <span className="dollar-sign">$</span>
                  <input 
                    type="text" 
                    value={budget}
                    onChange={handleBudgetChange}
                    className="budget-amount"
                  />
                </div>
                
                <div className="budget-field">
                  <select 
                    value={period}
                    onChange={handlePeriodChange}
                    className="budget-period"
                  >
                    <option value="month">per month</option>
                    <option value="year">per year</option>
                  </select>
                </div>
              </div>
              
              <button className="continue-btn" onClick={handleContinue}>
                Continue
              </button>
            </div>
          </div>
          
          <div className="budget-right">
            <div className="budget-illustration">
              <div className="illustration-bg">
                <div className="city-skyline"></div>
              </div>
              
              <div className="people-cars">
                <div className="person-car left">
                  <div className="person-icon">👩</div>
                  <div className="car-icon">🚗</div>
                  <div className="money-bubble">$</div>
                </div>
                
                <div className="center-car">
                  <div className="car-icon orange">🚙</div>
                </div>
                
                <div className="person-car right">
                  <div className="person-icon">👨</div>
                  <div className="car-icon">🚗</div>
                  <div className="money-bubble">$$</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopByBudget;
