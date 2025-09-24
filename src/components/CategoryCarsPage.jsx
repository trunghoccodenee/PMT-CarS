import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import './CategoryCarsPage.css';
import { carDatabaseWithSpecs } from '../data/carDataWithSpecs';
import { newCarDatabase } from '../data/newCarData';

const CategoryCarsPage = () => {
  const { categoryName } = useParams();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('used'); // 'used' or 'new'

  // Mapping category names to body types and specs
  const categoryMapping = useMemo(() => ({
    'sedan': ['Sedan'],
    'xe-tai': ['Truck', 'Pickup'],
    'suv-crossover': ['SUV', 'Crossover'],
    'coupe': ['Coupe'],
    'hatchback': ['Hatchback'],
    'van-xe-gia-dinh': ['Van', 'Minivan', 'MPV'],
    'xe-mui-tran': ['Convertible'],
    'wagon': ['Wagon'],
    'awd-4wd': ['AWD', '4WD'],
    'xe-hybrid': ['Hybrid'],
    'xe-dien': ['Electric'],
    'xe-thuong-mai': ['Commercial']
  }), []);

  // Get category display name
  const getCategoryDisplayName = (category) => {
    const displayNames = {
      'sedan': 'Sedan',
      'xe-tai': 'Xe Tải',
      'suv-crossover': 'SUV/Crossover',
      'coupe': 'Coupe',
      'hatchback': 'Hatchback',
      'van-xe-gia-dinh': 'Van/Xe Gia Đình',
      'xe-mui-tran': 'Xe Mui Trần',
      'wagon': 'Wagon',
      'awd-4wd': 'AWD/4WD',
      'xe-hybrid': 'Xe Hybrid',
      'xe-dien': 'Xe Điện',
      'xe-thuong-mai': 'Xe Thương Mại'
    };
    return displayNames[category] || category;
  };

  // Filter cars by category
  const filterCarsByCategory = useCallback((carList, category) => {
    const bodyTypes = categoryMapping[category] || [];
    
    return carList.filter(car => {
      // Check body type in specs
      if (car.specs?.bodyType) {
        return bodyTypes.some(type => 
          car.specs.bodyType.toLowerCase().includes(type.toLowerCase())
        );
      }
      
      // Check drive type for AWD/4WD
      if (category === 'awd-4wd' && car.specs?.driveType) {
        return car.specs.driveType.toLowerCase().includes('awd') || 
               car.specs.driveType.toLowerCase().includes('4wd');
      }
      
      // Check fuel type for hybrid/electric
      if (category === 'xe-hybrid' && car.specs?.fuel) {
        return car.specs.fuel.toLowerCase().includes('hybrid');
      }
      
      if (category === 'xe-dien' && car.specs?.fuel) {
        return car.specs.fuel.toLowerCase().includes('electric');
      }
      
      // Check make/model for commercial vehicles
      if (category === 'xe-thuong-mai') {
        const commercialMakes = ['Ford', 'Mercedes', 'Volkswagen', 'Toyota'];
        const commercialModels = ['Transit', 'Sprinter', 'Crafter', 'Hiace'];
        return commercialMakes.includes(car.make) || 
               commercialModels.some(model => car.model.includes(model));
      }
      
      return false;
    });
  }, [categoryMapping]);

  useEffect(() => {
    setLoading(true);
    
    // Get cars based on selected type
    let allCars = [];
    if (selectedType === 'used') {
      const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
      allCars = [...carDatabaseWithSpecs, ...userListings];
    } else {
      allCars = newCarDatabase;
    }
    
    // Filter cars by category
    const filteredCars = filterCarsByCategory(allCars, categoryName);
    setCars(filteredCars);
    setLoading(false);
  }, [categoryName, selectedType, filterCarsByCategory]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  if (loading) {
    return (
      <div className="category-cars-page">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="category-cars-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>{getCategoryDisplayName(categoryName)}</h1>
          <p>Khám phá các mẫu xe {getCategoryDisplayName(categoryName).toLowerCase()} với giá tốt nhất</p>
        </div>

        {/* Type Toggle */}
        <div className="type-toggle">
          <button
            className={`toggle-btn ${selectedType === 'used' ? 'active' : ''}`}
            onClick={() => setSelectedType('used')}
          >
            Xe Cũ ({filterCarsByCategory([...carDatabaseWithSpecs, ...JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]')], categoryName).length})
          </button>
          <button
            className={`toggle-btn ${selectedType === 'new' ? 'active' : ''}`}
            onClick={() => setSelectedType('new')}
          >
            Xe Mới ({filterCarsByCategory(newCarDatabase, categoryName).length})
          </button>
        </div>

        {/* Results */}
        <div className="results-section">
          <div className="results-header">
            <h2>Tìm thấy {cars.length} xe {getCategoryDisplayName(categoryName).toLowerCase()}</h2>
            <p>
              {selectedType === 'used' ? 'Xe cũ' : 'Xe mới'} • 
              {getCategoryDisplayName(categoryName)}
            </p>
          </div>

          {cars.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🚗</div>
              <h3>Không tìm thấy xe nào</h3>
              <p>Hiện tại chưa có xe {getCategoryDisplayName(categoryName).toLowerCase()} {selectedType === 'used' ? 'cũ' : 'mới'} nào.</p>
              <Link to={selectedType === 'used' ? '/used-cars' : '/new-cars'} className="browse-all-btn">
                Xem tất cả xe {selectedType === 'used' ? 'cũ' : 'mới'}
              </Link>
            </div>
          ) : (
            <div className="cars-grid">
              {cars.map((car, index) => (
                <Link
                  key={index}
                  to={`/car-detail/${car.id}/${selectedType}`}
                  className="car-card"
                >
                  <div className="car-image">
                    <div className="car-placeholder">🚗</div>
                  </div>
                  <div className="car-info">
                    <h3>{car.year} {car.make} {car.model}</h3>
                    <p className="car-price">{formatPrice(car.price)}</p>
                    <p className="car-location">📍 {car.location}</p>
                    <div className="car-specs">
                      {car.specs?.mileage && (
                        <span className="spec-item">
                          🛣️ {car.specs.mileage.toLocaleString('vi-VN')} km
                        </span>
                      )}
                      {car.specs?.transmission && (
                        <span className="spec-item">
                          ⚙️ {car.specs.transmission}
                        </span>
                      )}
                      {car.specs?.fuel && (
                        <span className="spec-item">
                          ⛽ {car.specs.fuel}
                        </span>
                      )}
                    </div>
                    <div className="car-seller">
                      {selectedType === 'used' ? (
                        <span className="seller-type">
                          {car.owner === 'Đại lý' ? '🏢 Đại lý' : '👤 Tư nhân'}
                        </span>
                      ) : (
                        <span className="seller-type">🏢 Đại lý</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryCarsPage;
