import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './CarDetailPage.css';
import CarBrandLogo from './CarBrandLogo';
import CarSpecs from './CarSpecs';
import { carDatabaseWithSpecs } from '../data/carDataWithSpecs';
import { newCarDatabase } from '../data/newCarData';
import { formatPrice } from '../data/carDataWithSpecs';

const CarDetailPage = () => {
  const { carId, type } = useParams(); // type: 'used' hoặc 'new'
  const [car, setCar] = useState(null);
  const [relatedCars, setRelatedCars] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [financing, setFinancing] = useState({
    downPayment: 0,
    term: 60,
    interestRate: 7.5
  });
  const [paymentMethod, setPaymentMethod] = useState('installment'); // 'installment' hoặc 'cash'

  useEffect(() => {
    // Tìm xe theo ID và type
    const database = type === 'new' ? newCarDatabase : carDatabaseWithSpecs;
    const foundCar = database.find(c => c.id === parseInt(carId));
    
    if (foundCar) {
      setCar(foundCar);
      
      // Tìm xe liên quan (cùng hãng hoặc cùng khoảng giá)
      const related = database
        .filter(c => c.id !== foundCar.id && 
          (c.make === foundCar.make || 
           Math.abs(c.price - foundCar.price) < foundCar.price * 0.3))
        .slice(0, 6);
      setRelatedCars(related);
    }
  }, [carId, type]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Xử lý gửi form liên hệ
    console.log('Contact form submitted:', contactForm);
    alert('Yêu cầu thông tin đã được gửi!');
  };

  const calculateMonthlyPayment = () => {
    if (!car) return 0;
    const principal = car.price - financing.downPayment;
    const monthlyRate = financing.interestRate / 100 / 12;
    const numPayments = financing.term;
    
    if (monthlyRate === 0) return principal / numPayments;
    
    return principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
           (Math.pow(1 + monthlyRate, numPayments) - 1);
  };

  const calculateCashDiscount = () => {
    if (!car) return 0;
    // Giảm 5% khi trả tiền mặt
    return car.price * 0.05;
  };

  const getCashPrice = () => {
    if (!car) return 0;
    return car.price - calculateCashDiscount();
  };

  if (!car) {
    return (
      <div className="car-detail-page">
        <div className="container">
          <div className="loading">Đang tải thông tin xe...</div>
        </div>
      </div>
    );
  }

  const isNewCar = type === 'new';
  const monthlyPayment = calculateMonthlyPayment();

  return (
    <div className="car-detail-page">
      {/* Navigation */}
      <div className="detail-nav">
        <div className="container">
          <Link to={isNewCar ? "/new-cars" : "/used-cars"} className="back-link">
            ← Quay lại kết quả
          </Link>
          <div className="nav-arrows">
            <button className="nav-btn">‹ Trước</button>
            <button className="nav-btn">Tiếp ›</button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="detail-content">
          {/* Left Column - Images & Details */}
          <div className="detail-left">
            {/* Main Image */}
            <div className="main-image-container">
              <div className="dealer-banner">
                <CarBrandLogo brandName={car.make} size="small" />
                <span className="dealer-name">{car.dealer || `${car.make} Dealer`}</span>
              </div>
              <div className="main-image">
                <CarBrandLogo brandName={car.make} size="extra-large" />
                <div className="image-badge">
                  <span className="badge-text">{isNewCar ? 'XE MỚI' : 'XE CŨ'}</span>
                </div>
              </div>
              <div className="website-url">{car.dealer || `${car.make.toLowerCase()}dealer.com`}</div>
            </div>

            {/* Image Gallery */}
            <div className="image-gallery">
              <div className="gallery-header">
                <span>Hình ảnh (5)</span>
              </div>
              <div className="gallery-thumbnails">
                {[1, 2, 3, 4, 5].map((index) => (
                  <div 
                    key={index} 
                    className={`thumbnail ${selectedImage === index - 1 ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index - 1)}
                  >
                    <CarBrandLogo brandName={car.make} size="medium" />
                  </div>
                ))}
                <div className="view-all-media">
                  <button>Xem tất cả ảnh</button>
                </div>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="vehicle-details">
              <div className="price-drop-badge">
                <span>Giá giảm gần đây</span>
              </div>
              <h1 className="vehicle-title">
                {isNewCar ? 'Mới' : 'Đã sử dụng'} {car.year} {car.make} {car.model}
                {car.specs?.bodyType && ` ${car.specs.bodyType}`}
              </h1>
              
              <div className="key-features">
                <div className="feature-item">
                  <span className="feature-icon">🚗</span>
                  <span>Xe được trang bị đầy đủ</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📏</span>
                  <span>{car.specs?.mileage || '0 km'}</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔧</span>
                  <span>{car.specs?.engine || 'Động cơ'}</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span>{car.specs?.color || 'Màu sắc'}</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🪑</span>
                  <span>{car.specs?.seats || '5 chỗ'}</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">⚙️</span>
                  <span>{car.specs?.transmission || 'Hộp số'}</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🚙</span>
                  <span>{car.specs?.driveType || 'Dẫn động'}</span>
                </div>
              </div>

              {/* Detailed Specs */}
              {car.specs && <CarSpecs specs={car.specs} isNewCar={isNewCar} />}
            </div>
          </div>

          {/* Right Column - Pricing & Contact */}
          <div className="detail-right">
            {/* Pricing Section */}
            <div className="pricing-section">
              <div className="price-badge">
                <span className="badge-text">GIÁ TỐT</span>
                <span className="badge-subtext">Dưới thị trường 500 triệu</span>
              </div>
              
              <div className="main-price">
                <span className="price-amount">{formatPrice(car.price)}</span>
                <Link to="#" className="price-details-link">Xem chi tiết giá và thanh toán</Link>
              </div>

              {/* Payment Options */}
              <div className="payment-options">
                <div className="payment-tabs">
                  <button 
                    className={`payment-tab ${paymentMethod === 'installment' ? 'active' : ''}`}
                    onClick={() => setPaymentMethod('installment')}
                  >
                    Trả góp
                  </button>
                  <button 
                    className={`payment-tab ${paymentMethod === 'cash' ? 'active' : ''}`}
                    onClick={() => setPaymentMethod('cash')}
                  >
                    Tiền mặt
                  </button>
                </div>
                
                <div className="payment-details">
                  {paymentMethod === 'installment' ? (
                    <>
                      <div className="monthly-payment">
                        <span className="payment-amount">{formatPrice(monthlyPayment)}/tháng</span>
                      </div>
                      <div className="financing-info">
                        <span>{financing.interestRate}% lãi suất trong {financing.term} tháng</span>
                        <Link to="#" className="apply-link">Đăng ký vay</Link>
                      </div>
                      <div className="financing-calculator">
                        <div className="calculator-row">
                          <label>Trả trước:</label>
                          <input 
                            type="number" 
                            value={financing.downPayment} 
                            onChange={(e) => setFinancing({...financing, downPayment: parseInt(e.target.value) || 0})}
                            className="calculator-input"
                          />
                        </div>
                        <div className="calculator-row">
                          <label>Kỳ hạn:</label>
                          <select 
                            value={financing.term} 
                            onChange={(e) => setFinancing({...financing, term: parseInt(e.target.value)})}
                            className="calculator-select"
                          >
                            <option value={36}>36 tháng</option>
                            <option value={48}>48 tháng</option>
                            <option value={60}>60 tháng</option>
                            <option value={72}>72 tháng</option>
                            <option value={84}>84 tháng</option>
                          </select>
                        </div>
                        <div className="calculator-row">
                          <label>Lãi suất:</label>
                          <select 
                            value={financing.interestRate} 
                            onChange={(e) => setFinancing({...financing, interestRate: parseFloat(e.target.value)})}
                            className="calculator-select"
                          >
                            <option value={6.5}>6.5%</option>
                            <option value={7.0}>7.0%</option>
                            <option value={7.5}>7.5%</option>
                            <option value={8.0}>8.0%</option>
                            <option value={8.5}>8.5%</option>
                          </select>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="cash-price">
                        <span className="payment-amount">{formatPrice(getCashPrice())}</span>
                        <div className="cash-discount">
                          <span className="original-price">{formatPrice(car.price)}</span>
                          <span className="discount-amount">Tiết kiệm {formatPrice(calculateCashDiscount())}</span>
                        </div>
                      </div>
                      <div className="cash-benefits">
                        <div className="benefit-item">
                          <span className="benefit-icon">💰</span>
                          <span>Giảm 5% khi trả tiền mặt</span>
                        </div>
                        <div className="benefit-item">
                          <span className="benefit-icon">⚡</span>
                          <span>Nhận xe ngay lập tức</span>
                        </div>
                        <div className="benefit-item">
                          <span className="benefit-icon">🎁</span>
                          <span>Tặng kèm phụ kiện</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-section">
              <h3>Có câu hỏi? Liên hệ đại lý</h3>
              
              <form onSubmit={handleContactSubmit} className="contact-form">
                <div className="form-group">
                  <select className="form-field">
                    <option>Tình trạng xe này</option>
                    <option>Giá cả</option>
                    <option>Lịch hẹn xem xe</option>
                    <option>Thông tin tài chính</option>
                  </select>
                </div>
                
                <div className="form-row">
                  <input
                    type="text"
                    placeholder="Tên"
                    className="form-field"
                    value={contactForm.firstName}
                    onChange={(e) => setContactForm({...contactForm, firstName: e.target.value})}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Họ"
                    className="form-field"
                    value={contactForm.lastName}
                    onChange={(e) => setContactForm({...contactForm, lastName: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-row">
                  <input
                    type="email"
                    placeholder="Email"
                    className="form-field"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Số điện thoại (tùy chọn)"
                    className="form-field"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  />
                </div>
                
                <textarea
                  className="form-field message-field"
                  placeholder={`${isNewCar ? 'Mới' : 'Đã sử dụng'} ${car.year} ${car.make} ${car.model} với giá ${formatPrice(car.price)} còn có sẵn không?`}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  rows="3"
                />
                
                <button type="submit" className="request-info-btn">
                  Yêu cầu thông tin
                </button>
                
                <div className="form-checkbox">
                  <input type="checkbox" id="alerts" defaultChecked />
                  <label htmlFor="alerts">
                    Có, tôi muốn nhận thông báo giá cho xe này và thông tin mua sắm hữu ích từ AutoHunt & các đối tác.
                  </label>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Related Cars Section */}
        {relatedCars.length > 0 && (
          <section className="related-cars-section">
            <h2>Bạn cũng có thể thích những xe tương tự từ đại lý này</h2>
            <div className="related-cars-grid">
              {relatedCars.map((relatedCar) => (
                <Link 
                  key={relatedCar.id} 
                  to={`/car-detail/${relatedCar.id}/${isNewCar ? 'new' : 'used'}`}
                  className="related-car-card"
                >
                  <div className="related-car-image">
                    <CarBrandLogo brandName={relatedCar.make} size="large" />
                    <div className="related-car-badge">
                      <span>Giá giảm gần đây</span>
                    </div>
                    <div className="related-car-save">♡</div>
                  </div>
                  <div className="related-car-info">
                    <div className="related-car-condition">Đã sử dụng</div>
                    <div className="related-car-title">
                      {relatedCar.year} {relatedCar.make} {relatedCar.model}
                    </div>
                    <div className="related-car-specs">
                      {relatedCar.specs?.mileage || '0 km'}
                    </div>
                    <div className="related-car-price">{formatPrice(relatedCar.price)}</div>
                    <div className="related-car-rating">
                      <span className="rating-badge">GIÁ TỐT</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CarDetailPage;
