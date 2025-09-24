import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './CarSearch.css';
import { carDatabaseWithSpecs } from '../data/carDataWithSpecs';
import { newCarDatabase } from '../data/newCarData';

const CarSearch = ({ type = 'used', onSearchResults }) => {
  const [selectedMake, setSelectedMake] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchCategory, setSearchCategory] = useState(type === 'new' ? 'new' : 'used');

  // Lấy danh sách hãng xe dựa trên category
  const getAvailableMakes = (category) => {
    let data = [];
    if (category === 'used') {
      const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
      data = [...carDatabaseWithSpecs, ...userListings];
    } else if (category === 'new') {
      data = newCarDatabase;
    }
    const makes = [...new Set(data.map(car => car.make))].sort();
    return makes;
  };

  // Lấy danh sách model dựa trên category và make
  const getAvailableModels = (category, make) => {
    if (!make) return [];
    let data = [];
    if (category === 'used') {
      const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
      data = [...carDatabaseWithSpecs, ...userListings];
    } else if (category === 'new') {
      data = newCarDatabase;
    }
    const models = [...new Set(data.filter(car => car.make === make).map(car => car.model))].sort();
    return models;
  };

  // Danh sách địa điểm
  const locations = [
    'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ', 
    'An Giang', 'Bà Rịa - Vũng Tàu', 'Bắc Giang', 'Bắc Kạn', 'Bạc Liêu',
    'Bắc Ninh', 'Bến Tre', 'Bình Định', 'Bình Dương', 'Bình Phước',
    'Bình Thuận', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Đắk Nông',
    'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Giang',
    'Hà Nam', 'Hà Tĩnh', 'Hải Dương', 'Hậu Giang', 'Hòa Bình',
    'Hưng Yên', 'Khánh Hòa', 'Kiên Giang', 'Kon Tum', 'Lai Châu',
    'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Long An', 'Nam Định',
    'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên',
    'Quảng Bình', 'Quảng Nam', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị',
    'Sóc Trăng', 'Sơn La', 'Tây Ninh', 'Thái Bình', 'Thái Nguyên',
    'Thanh Hóa', 'Thừa Thiên Huế', 'Tiền Giang', 'Trà Vinh', 'Tuyên Quang',
    'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái'
  ];

  // Cập nhật searchCategory khi type prop thay đổi
  const performSearch = useCallback(async () => {
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      let results = [];
      let allCars = [];
      
      if (searchCategory === 'used') {
        // Get data from localStorage (user listings) and original database
        const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
        allCars = [...carDatabaseWithSpecs, ...userListings];
      } else if (searchCategory === 'new') {
        // Get new car data
        allCars = newCarDatabase;
      }
      
      results = allCars.filter(car => {
        const makeMatch = !selectedMake || car.make === selectedMake;
        const modelMatch = !selectedModel || car.model === selectedModel;
        const locationMatch = !selectedLocation || car.location.includes(selectedLocation);
        return makeMatch && modelMatch && locationMatch;
      });
      
      setSearchResults(results);
      if (onSearchResults) {
        onSearchResults(results);
      }
      setIsSearching(false);
    }, 500);
  }, [selectedMake, selectedModel, selectedLocation, searchCategory, onSearchResults]);

  useEffect(() => {
    setSearchCategory(type === 'new' ? 'new' : 'used');
  }, [type]);

  // Tìm kiếm xe khi thay đổi
  useEffect(() => {
    if (selectedMake || selectedModel || selectedLocation) {
      performSearch();
    } else {
      setSearchResults([]);
      if (onSearchResults) {
        onSearchResults([]);
      }
    }
  }, [selectedMake, selectedModel, selectedLocation, searchCategory, onSearchResults, performSearch]);

  const handleMakeChange = (e) => {
    setSelectedMake(e.target.value);
    setSelectedModel(''); // Reset model when make changes
  };

  const handleModelChange = (e) => {
    setSelectedModel(e.target.value);
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSearchCategory(category);
    setSelectedMake('');
    setSelectedModel('');
    setSelectedLocation('');
    setSearchResults([]);
    if (onSearchResults) {
      onSearchResults([]);
    }
  };

  const clearSearch = () => {
    setSelectedMake('');
    setSelectedModel('');
    setSelectedLocation('');
    setSearchResults([]);
    if (onSearchResults) {
      onSearchResults([]);
    }
  };

  const getTitle = () => {
    if (type === 'used') return 'Xe Cũ Đang Bán Gần Bạn';
    if (type === 'new') return 'Xe Mới Đang Bán Gần Bạn';
    return 'Tìm Kiếm Xe Đang Bán';
  };

  const getSubtitle = () => {
    if (type === 'used') return 'Tìm kiếm xe cũ với giá tốt nhất từ người bán uy tín';
    if (type === 'new') return 'Tìm kiếm xe mới với giá tốt nhất từ các đại lý uy tín';
    return 'Tìm kiếm xe cũ hoặc xe mới với các tiêu chí của bạn';
  };

  return (
    <div className="car-search-section">
      <div className="search-header">
        <h2>{getTitle()}</h2>
        <p>{getSubtitle()}</p>
      </div>

      {/* Category Toggle - Only show on homepage */}
      {type !== 'used' && type !== 'new' && (
        <div className="category-toggle">
          <button
            className={`toggle-btn ${searchCategory === 'used' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('used')}
          >
            Xe Cũ
          </button>
          <button
            className={`toggle-btn ${searchCategory === 'new' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('new')}
          >
            Xe Mới
          </button>
        </div>
      )}

      <div className="search-form-container">
        <div className="search-form">
          <div className="form-row">
            <div className="form-group">
              <label>Hãng xe</label>
              <select 
                value={selectedMake} 
                onChange={handleMakeChange}
                className="form-select"
              >
                <option value="">Bất kỳ hãng xe</option>
                {getAvailableMakes(searchCategory).map(make => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Dòng xe</label>
              <select 
                value={selectedModel} 
                onChange={handleModelChange}
                className="form-select"
                disabled={!selectedMake}
              >
                <option value="">Bất kỳ dòng xe</option>
                {getAvailableModels(searchCategory, selectedMake).map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Địa điểm</label>
              <select 
                value={selectedLocation} 
                onChange={handleLocationChange}
                className="form-select"
              >
                <option value="">Bất kỳ địa điểm</option>
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="clear-btn"
              onClick={clearSearch}
            >
              Xóa bộ lọc
            </button>
            
            {isSearching && (
              <div className="searching-indicator">
                <span>Đang tìm kiếm...</span>
              </div>
            )}
          </div>
        </div>

        {searchResults.length > 0 && (
          <div className="search-results">
            <div className="results-header">
              <h3>Tìm thấy {searchResults.length} xe phù hợp</h3>
              <p>
                {selectedMake && `Hãng: ${selectedMake}`}
                {selectedModel && ` • Model: ${selectedModel}`}
                {selectedLocation && ` • Địa điểm: ${selectedLocation}`}
              </p>
            </div>
            
            <div className="results-grid">
              {searchResults.slice(0, 6).map((car, index) => (
                <div key={index} className="result-card">
                  <div className="car-image">
                    <div className="car-placeholder">🚗</div>
                  </div>
                  <div className="car-info">
                    <h4>{car.year} {car.make} {car.model}</h4>
                    <p className="car-price">
                      {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND'
                      }).format(car.price)}
                    </p>
                    <p className="car-location">📍 {car.location}</p>
                    <p className="car-specs">
                      {car.specs?.mileage || 'N/A'} • {car.specs?.transmission || 'N/A'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {searchResults.length > 6 && (
              <div className="view-more">
                <Link 
                  to={searchCategory === 'used' ? '/used-cars' : '/new-cars'} 
                  className="view-more-btn"
                >
                  Xem thêm {searchResults.length - 6} xe khác
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarSearch;
