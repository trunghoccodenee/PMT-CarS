import React from 'react';
import { Link } from 'react-router-dom';
import './NewCarPriceRangePage.css';
import CarBrandLogo from './CarBrandLogo';
import CarSpecs from './CarSpecs';
import { 
  newCarDatabase, 
  countNewCarsByMake, 
  getMinNewCarPriceInRange, 
  formatPrice 
} from '../data/newCarData';

const NewCarPriceRangePage = ({ minPrice, maxPrice, title, description }) => {
  // Lọc xe mới theo khoảng giá
  const filteredCars = newCarDatabase.filter(car => 
    car.price >= minPrice && car.price < maxPrice
  );

  // Lấy danh sách hãng xe có trong khoảng giá này
  const uniqueMakes = [...new Set(filteredCars.map(car => car.make))];
  
  // Dữ liệu hãng xe với số lượng thực tế
  const carMakes = uniqueMakes.map(make => ({
    name: make,
    count: countNewCarsByMake(make),
    startingPrice: formatPrice(getMinNewCarPriceInRange(minPrice, maxPrice, make))
  }));

  return (
    <div className="new-car-price-range-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{filteredCars.length}</span>
              <span className="stat-label">Xe Mới</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{uniqueMakes.length}</span>
              <span className="stat-label">Hãng Xe</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{formatPrice(getMinNewCarPriceInRange(minPrice, maxPrice))}</span>
              <span className="stat-label">Giá Thấp Nhất</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="featured-cars-section">
        <div className="container">
          <h2>Xe Mới Nổi Bật</h2>
          <div className="cars-grid">
            {filteredCars.slice(0, 12).map((car) => (
              <Link key={car.id} to={`/car-detail/${car.id}/new`} className="car-card">
                <div className="car-image">
                  <CarBrandLogo brandName={car.make} size="large" />
                </div>
                <div className="car-info">
                  <h3>{car.make} {car.model}</h3>
                  <p className="car-year">{car.year}</p>
                  <p className="car-price">{formatPrice(car.price)}</p>
                  <p className="car-location">📍 {car.location}</p>
                  <p className="car-dealer">🏢 {car.dealer}</p>
                </div>
              </Link>
            ))}
          </div>
          {filteredCars.length > 12 && (
            <button className="view-all-btn">Xem Tất Cả {filteredCars.length} Xe</button>
          )}
        </div>
      </section>

      {/* Cars by Make */}
      <section className="make-section">
        <div className="container">
          <h2>Xe Mới Theo Hãng</h2>
          <div className="make-grid">
            {carMakes.slice(0, 12).map((make, index) => {
              const makeCount = filteredCars.filter(car => car.make === make.name).length;
              return (
                <div key={index} className="make-item">
                  <CarBrandLogo brandName={make.name} size="medium" />
                  <span className="make-name">{make.name}</span>
                  <span className="make-count">{makeCount} xe</span>
                  <span className="make-price">Từ {make.startingPrice}</span>
                </div>
              );
            })}
          </div>
          <button className="view-all-btn">Xem Tất Cả Hãng</button>
        </div>
      </section>

      {/* Price Quote Form */}
      <section className="quote-section">
        <div className="container">
          <div className="quote-content">
            <h2>Nhận Báo Giá Xe Mới</h2>
            <p>So sánh giá từ nhiều đại lý và nhận ưu đãi tốt nhất</p>
            
            <form className="quote-form">
              <div className="form-row">
                <select className="quote-field">
                  <option value="">Năm</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                  <option value="2023">2023</option>
                </select>
                
                <select className="quote-field">
                  <option value="">Hãng xe</option>
                  {uniqueMakes.map((make, index) => (
                    <option key={index} value={make}>{make}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-row">
                <input 
                  type="text" 
                  placeholder="Mã bưu điện" 
                  className="quote-field"
                />
                <input 
                  type="text" 
                  placeholder="Số điện thoại" 
                  className="quote-field"
                />
              </div>
              
              <button type="submit" className="quote-submit-btn">
                Nhận Báo Giá Miễn Phí
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewCarPriceRangePage;
