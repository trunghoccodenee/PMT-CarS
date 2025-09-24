import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PriceRangePage.css';
import CarBrandLogo from './CarBrandLogo';
import CarSpecs from './CarSpecs';
import { 
  carDatabaseWithSpecs, 
  formatPrice 
} from '../data/carDataWithSpecs';

const PriceRangePage = ({ minPrice, maxPrice, title, description }) => {
  const [allCars, setAllCars] = useState(carDatabaseWithSpecs);

  // Merge data from localStorage (user listings) with original database
  useEffect(() => {
    const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
    const mergedData = [...carDatabaseWithSpecs, ...userListings];
    setAllCars(mergedData);
  }, []);

  // Lọc xe theo khoảng giá (không bao gồm khoảng giá thấp hơn)
  const filteredCars = allCars.filter(car => 
    car.price >= minPrice && car.price < maxPrice
  );

  // State cho search form
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');

  // Lấy danh sách hãng xe từ dữ liệu
  const carMakes = [...new Set(filteredCars.map(car => car.make))];
  
  // Lấy models dựa trên make đã chọn
  const getModelsByMake = (makeName) => {
    return [...new Set(filteredCars
      .filter(car => car.make === makeName)
      .map(car => car.model)
    )];
  };

  const handleMakeChange = (e) => {
    setSelectedMake(e.target.value);
    setSelectedModel(''); // Reset model khi đổi make
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search data:', { selectedMake, selectedModel });
  };

  return (
    <div className="price-range-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          <div className="search-form">
            <div className="search-fields">
              <select className="search-field" value={selectedMake} onChange={handleMakeChange}>
                <option value="">Bất Kỳ Hãng Nào</option>
                {carMakes.map((make, index) => (
                  <option key={index} value={make}>{make}</option>
                ))}
              </select>
              <select className="search-field" value={selectedModel} onChange={(e) => setSelectedModel(e.target.value)}>
                <option value="">Bất Kỳ Dòng Nào</option>
                {selectedMake ? getModelsByMake(selectedMake).map((model, index) => (
                  <option key={index} value={model}>{model}</option>
                )) : null}
              </select>
              <input type="text" className="search-field" placeholder="Mã bưu điện" />
              <button className="search-btn" onClick={handleSearch}>Tìm kiếm</button>
            </div>
            <div className="search-links">
              <a href="#">Duyệt theo hãng</a>
              <span>|</span>
              <a href="#">Mua xe cũ</a>
              <span>|</span>
              <a href="#">Tìm kiếm nâng cao</a>
            </div>
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <section className="results-section">
        <div className="container">
          <div className="results-header">
            <h2>{filteredCars.length} Xe Phù Hợp</h2>
            <div className="sort-options">
              <select className="sort-select">
                <option value="relevance">Sắp xếp theo: Mức độ liên quan</option>
                <option value="price-low">Giá: Thấp đến Cao</option>
                <option value="price-high">Giá: Cao đến Thấp</option>
                <option value="year-new">Năm: Mới nhất</option>
                <option value="year-old">Năm: Cũ nhất</option>
                <option value="mileage-low">Số km: Ít nhất</option>
                <option value="mileage-high">Số km: Nhiều nhất</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Car Listings */}
      <section className="listings-section">
        <div className="container">
          <div className="listings-grid">
            {filteredCars.map((car) => (
              <Link key={car.id} to={`/car-detail/${car.id}/used`} className="car-listing">
                <div className="car-image">
                  <div className="car-placeholder">
                    <span className="car-icon">🚗</span>
                  </div>
                  <div className="car-badges">
                    {car.price < maxPrice * 0.7 && (
                      <span className="price-badge">GIÁ TỐT</span>
                    )}
                    <span className="heart-icon">♡</span>
                  </div>
                </div>
                <div className="car-info">
                  <div className="car-details">
                    <span className="car-condition">Đã sử dụng</span>
                    <h3 className="car-title">{car.year} {car.make} {car.model}</h3>
                    <p className="car-specs">{car.specs?.mileage || "150K km"}</p>
                    <div className="car-features">
                      <span className="feature-tag">Không tai nạn</span>
                    </div>
                  </div>
                  <div className="car-pricing">
                    <div className="car-price">{formatPrice(car.price)}</div>
                    <div className="financing-info">15 triệu/tháng. Xem chi tiết tài chính</div>
                  </div>
                  <div className="car-seller">
                    <span className="seller-type">{car.owner === 'dealer' ? 'Đại lý' : 'Tư nhân'}</span>
                    <span className="seller-location">{car.location}</span>
                  </div>
                  <div className="car-actions">
                    <button className="request-info-btn">Yêu cầu thông tin</button>
                    <button className="more-options-btn">⋯</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Similar Vehicles */}
      <section className="similar-section">
        <div className="container">
          <h2>Xe Tương Tự Đang Bán</h2>
          <div className="similar-links">
            <a href="#">Xe cũ bán tư nhân dưới {formatPrice(maxPrice)}</a>
          </div>
        </div>
      </section>

      {/* Cars by Make */}
      <section className="make-section">
        <div className="container">
          <h2>Xe Cũ Đang Bán Theo Hãng</h2>
                  <div className="make-grid">
                    {carMakes.slice(0, 12).map((make, index) => {
                      const makeCount = filteredCars.filter(car => car.make === make).length;
                      return (
                        <div key={index} className="make-item">
                          <CarBrandLogo brandName={make} size="medium" />
                          <span className="make-name">{make}</span>
                          <span className="make-count">{makeCount} xe</span>
                        </div>
                      );
                    })}
                  </div>
          <button className="view-all-btn">Xem Tất Cả Hãng</button>
        </div>
      </section>

      {/* Cars by City */}
      <section className="city-section">
        <div className="container">
          <h2>Xe Cũ Đang Bán Theo Thành Phố</h2>
          <div className="city-grid">
            {['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 'Nha Trang', 'Huế', 'Vũng Tàu', 'Quảng Ninh', 'Bình Dương', 'Đồng Nai', 'Long An'].map((city, index) => {
              const cityCount = filteredCars.filter(car => car.location === city).length;
              return (
                <div key={index} className="city-item">
                  <a href="#">Xe Cũ Đang Bán Tại {city}: {cityCount} xe</a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cars by Condition */}
      <section className="condition-section">
        <div className="container">
          <h2>Xe Đang Bán Theo Tình Trạng</h2>
          <div className="condition-links">
            <a href="#">Xe Mới</a>
            <a href="#">Xe Chính Hãng</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PriceRangePage;
