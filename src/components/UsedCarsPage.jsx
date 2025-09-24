import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './UsedCarsPage.css';
import CarBrandLogo from './CarBrandLogo';
import { 
  carDatabaseWithSpecs, 
  countCarsByPriceRange,
  getMinPriceInRange,
  formatPrice 
} from '../data/carDataWithSpecs';

const UsedCarsPage = () => {
  const [allUsedCars, setAllUsedCars] = useState(carDatabaseWithSpecs);

  // Merge data from localStorage (user listings) with original database
  useEffect(() => {
    const userListings = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
    const mergedData = [...carDatabaseWithSpecs, ...userListings];
    setAllUsedCars(mergedData);
  }, []);

  // Helper functions to count cars from merged data
  const countCarsByPriceRangeMerged = (minPrice, maxPrice) => {
    return allUsedCars.filter(car => car.price >= minPrice && car.price < maxPrice).length;
  };

  const getMinPriceInRangeMerged = (minPrice, maxPrice) => {
    const filteredCars = allUsedCars.filter(car => car.price >= minPrice && car.price < maxPrice);
    if (filteredCars.length === 0) return 0;
    return Math.min(...filteredCars.map(car => car.price));
  };

  const countCarsByMakeMerged = (makeName) => {
    return allUsedCars.filter(car => car.make === makeName).length;
  };

  // Tự động tính toán số lượng xe theo khoảng giá thực tế
  const priceRanges = [
    { 
      label: "Xe cũ dưới 200 triệu", 
      minPrice: 0, 
      maxPrice: 200000000,
      count: `${countCarsByPriceRangeMerged(0, 200000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(0, 200000000))}`,
      link: "/under-200-million"
    },
    { 
      label: "Xe cũ từ 200-300 triệu", 
      minPrice: 200000000, 
      maxPrice: 300000000,
      count: `${countCarsByPriceRangeMerged(200000000, 300000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(200000000, 300000000))}`,
      link: "/under-300-million"
    },
    { 
      label: "Xe cũ từ 300-500 triệu", 
      minPrice: 300000000, 
      maxPrice: 500000000,
      count: `${countCarsByPriceRangeMerged(300000000, 500000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(300000000, 500000000))}`,
      link: "/under-500-million"
    },
    { 
      label: "Xe cũ từ 500-800 triệu", 
      minPrice: 500000000, 
      maxPrice: 800000000,
      count: `${countCarsByPriceRangeMerged(500000000, 800000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(500000000, 800000000))}`,
      link: "/under-800-million"
    },
    { 
      label: "Xe cũ từ 800 triệu - 1 tỷ", 
      minPrice: 800000000, 
      maxPrice: 1000000000,
      count: `${countCarsByPriceRangeMerged(800000000, 1000000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(800000000, 1000000000))}`,
      link: "/under-1-billion"
    },
    { 
      label: "Xe cũ từ 1-2 tỷ", 
      minPrice: 1000000000, 
      maxPrice: 2000000000,
      count: `${countCarsByPriceRangeMerged(1000000000, 2000000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(1000000000, 2000000000))}`,
      link: "/under-2-billion"
    },
    { 
      label: "Xe cũ từ 2-3 tỷ", 
      minPrice: 2000000000, 
      maxPrice: 3000000000,
      count: `${countCarsByPriceRangeMerged(2000000000, 3000000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(2000000000, 3000000000))}`,
      link: "/under-3-billion"
    },
    { 
      label: "Xe cũ từ 3-5 tỷ", 
      minPrice: 3000000000, 
      maxPrice: 5000000000,
      count: `${countCarsByPriceRangeMerged(3000000000, 5000000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(3000000000, 5000000000))}`,
      link: "/under-5-billion"
    },
    { 
      label: "Xe cũ từ 5-7 tỷ", 
      minPrice: 5000000000, 
      maxPrice: 7000000000,
      count: `${countCarsByPriceRangeMerged(5000000000, 7000000000)} xe từ ${formatPrice(getMinPriceInRangeMerged(5000000000, 7000000000))}`,
      link: "/under-7-billion"
    }
  ];

  // Tự động tính toán số lượng xe bán tư nhân
  const ownerRanges = [
    { 
      label: "Xe bán tư nhân dưới 200 triệu", 
      minPrice: 0, 
      maxPrice: 200000000,
      count: `${countCarsByPriceRange(0, 200000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 200000000, 'private'))}` 
    },
    { 
      label: "Xe bán tư nhân dưới 500 triệu", 
      minPrice: 0, 
      maxPrice: 500000000,
      count: `${countCarsByPriceRange(0, 500000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 500000000, 'private'))}` 
    },
    { 
      label: "Xe bán tư nhân dưới 1 tỷ", 
      minPrice: 0, 
      maxPrice: 1000000000,
      count: `${countCarsByPriceRange(0, 1000000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 1000000000, 'private'))}` 
    },
    { 
      label: "Xe bán tư nhân dưới 2 tỷ", 
      minPrice: 0, 
      maxPrice: 2000000000,
      count: `${countCarsByPriceRange(0, 2000000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 2000000000, 'private'))}` 
    },
    { 
      label: "Xe bán tư nhân dưới 3 tỷ", 
      minPrice: 0, 
      maxPrice: 3000000000,
      count: `${countCarsByPriceRange(0, 3000000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 3000000000, 'private'))}` 
    },
    { 
      label: "Xe bán tư nhân dưới 5 tỷ", 
      minPrice: 0, 
      maxPrice: 5000000000,
      count: `${countCarsByPriceRange(0, 5000000000, 'private')} xe từ ${formatPrice(getMinPriceInRange(0, 5000000000, 'private'))}` 
    }
  ];

  // Tự động tính toán số lượng xe theo hãng từ dữ liệu thực tế
  const carMakes = [
    { name: "Audi", logo: "🔗", models: ["A3", "A4", "A6", "A8", "Q3", "Q5", "Q7", "Q8", "TT", "R8"], count: countCarsByMakeMerged("Audi") },
    { name: "BMW", logo: "🔗", models: ["3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X7", "Z4", "i3", "i8"], count: countCarsByMakeMerged("BMW") },
    { name: "Chevrolet", logo: "🔗", models: ["Camaro", "Corvette", "Cruze", "Equinox", "Malibu", "Silverado", "Suburban", "Tahoe", "Traverse", "Volt"], count: countCarsByMakeMerged("Chevrolet") },
    { name: "Ford", logo: "🔗", models: ["F-150", "Mustang", "Explorer", "Escape", "Edge", "Expedition", "Focus", "Fusion", "Ranger", "Bronco"], count: countCarsByMakeMerged("Ford") },
    { name: "Honda", logo: "🔗", models: ["Civic", "Accord", "CR-V", "Pilot", "HR-V", "Passport", "Ridgeline", "Insight", "Fit", "Odyssey"], count: countCarsByMakeMerged("Honda") },
    { name: "Hyundai", logo: "🔗", models: ["Elantra", "Sonata", "Tucson", "Santa Fe", "Palisade", "Kona", "Veloster", "Genesis", "Ioniq", "Nexo"], count: countCarsByMakeMerged("Hyundai") },
    { name: "Kia", logo: "🔗", models: ["Forte", "Optima", "Sorento", "Sportage", "Telluride", "Soul", "Stinger", "Niro", "Seltos", "Carnival"], count: countCarsByMakeMerged("Kia") },
    { name: "Mazda", logo: "🔗", models: ["Mazda3", "Mazda6", "CX-3", "CX-5", "CX-9", "MX-5 Miata", "CX-30", "Mazda2", "RX-8", "Tribute"], count: countCarsByMakeMerged("Mazda") },
    { name: "Porsche", logo: "🔗", models: ["911", "Cayenne", "Macan", "Panamera", "Taycan", "Boxster", "Cayman", "718", "918 Spyder", "Carrera GT"], count: countCarsByMakeMerged("Porsche") },
    { name: "Tesla", logo: "🔗", models: ["Model S", "Model 3", "Model X", "Model Y", "Roadster", "Cybertruck", "Semi"], count: countCarsByMakeMerged("Tesla") },
    { name: "Toyota", logo: "🔗", models: ["Camry", "Corolla", "RAV4", "Highlander", "Prius", "Tacoma", "Tundra", "4Runner", "Sienna", "Avalon"], count: countCarsByMakeMerged("Toyota") },
    { name: "Mercedes", logo: "🔗", models: ["C-Class", "E-Class", "S-Class", "A-Class", "GLC", "GLE", "GLS", "CLA", "CLS", "AMG GT"], count: countCarsByMakeMerged("Mercedes") },
    { name: "Lexus", logo: "🔗", models: ["ES", "LS", "IS", "GS", "RX", "GX", "LX", "NX", "UX", "LC"], count: countCarsByMakeMerged("Lexus") },
    { name: "Bentley", logo: "🔗", models: ["Continental", "Flying Spur", "Bentayga", "Mulsanne", "Azure", "Arnage"], count: countCarsByMakeMerged("Bentley") }
  ];

  const allMakes = carMakes.map(make => make.name);

  // State cho quote form
  const [selectedQuoteMake, setSelectedQuoteMake] = useState('');
  const [selectedQuoteModel, setSelectedQuoteModel] = useState('');

  // Lấy models dựa trên make đã chọn
  const getModelsByMake = (makeName) => {
    const make = carMakes.find(m => m.name === makeName);
    return make ? make.models : [];
  };

  const handleQuoteMakeChange = (e) => {
    setSelectedQuoteMake(e.target.value);
    setSelectedQuoteModel(''); // Reset model khi đổi make
  };

  return (
    <div className="used-cars-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Xe Cũ</h1>
          <p>Khám phá hàng nghìn xe cũ với giá tốt nhất từ người bán uy tín</p>
        </div>
      </section>

      {/* Used Cars by Price */}
      <section className="price-section">
        <div className="container">
          <h2>Xe Cũ Đang Bán Theo Giá</h2>
              <div className="price-grid">
                {priceRanges.map((item, index) => (
                  <div key={index} className="price-item">
                    <Link to={item.link} className="price-link">{item.label}</Link>
                    <p className="price-count">{item.count}</p>
                  </div>
                ))}
              </div>
        </div>
      </section>

      {/* Cars by Owner */}
      <section className="owner-section">
        <div className="container">
          <h2>Xe Bán Tư Nhân</h2>
          <div className="owner-grid">
            {ownerRanges.map((item, index) => (
              <div key={index} className="owner-item">
                <a href="#" className="owner-link">{item.label}</a>
                <p className="owner-count">{item.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Used Cars by Make & Price Quote */}
      <section className="make-quote-section">
        <div className="container">
          <div className="make-quote-content">
            {/* Used Cars by Make */}
            <div className="make-section">
              <h2>Xe Cũ Đang Bán Theo Hãng</h2>
                  <div className="make-grid">
                    {carMakes.map((make, index) => (
                      <div key={index} className="make-item">
                        <CarBrandLogo brandName={make.name} size="medium" />
                        <span className="make-name">{make.name}</span>
                        <span className="make-count">{make.count} xe</span>
                      </div>
                    ))}
                  </div>
              <button className="additional-btn">Danh Mục Xe Khác</button>
            </div>

            {/* Price Quote Form */}
            <div className="quote-section">
              <div className="quote-card">
                <div className="quote-header">
                  <h3>Báo Giá Xe Cũ</h3>
                </div>
                <div className="quote-content">
                  <p>Nhận giá tốt nhất cho xe cũ! So sánh giá từ ba đại lý địa phương.</p>
                  <form className="quote-form">
                    <select className="quote-field">
                      <option value="">Năm</option>
                      {Array.from({length: 25}, (_, i) => 2024 - i).map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                    <select className="quote-field" value={selectedQuoteMake} onChange={handleQuoteMakeChange}>
                      <option value="">Hãng xe</option>
                      {allMakes.map((make, index) => (
                        <option key={index} value={make}>{make}</option>
                      ))}
                    </select>
                    <select className="quote-field" value={selectedQuoteModel} onChange={(e) => setSelectedQuoteModel(e.target.value)}>
                      <option value="">Dòng xe</option>
                      {selectedQuoteMake ? getModelsByMake(selectedQuoteMake).map((model, index) => (
                        <option key={index} value={model}>{model}</option>
                      )) : null}
                    </select>
                    <input type="text" className="quote-field" placeholder="Mã bưu điện" />
                    <button type="submit" className="quote-btn">Tìm đại lý</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UsedCarsPage;
