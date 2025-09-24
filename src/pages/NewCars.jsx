import React from 'react';
import { Link } from 'react-router-dom';
import './NewCars.css';
import CarBrandLogo from '../components/CarBrandLogo';
import CarSearch from '../components/CarSearch';
import { 
  countNewCarsByPriceRange, 
  countNewCarsByMake, 
  getMinNewCarPriceInRange, 
  formatPrice 
} from '../data/newCarData';

const NewCars = () => {

  // Dữ liệu xe mới theo hãng với models và đếm thực tế
  const newCarMakes = [
    { 
      name: "Toyota", 
      count: countNewCarsByMake("Toyota"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Toyota")),
      models: ["Vios", "Corolla Cross", "Camry", "RAV4", "Highlander", "Alphard", "Land Cruiser", "Prius", "Yaris Cross", "Innova"]
    },
    { 
      name: "Honda", 
      count: countNewCarsByMake("Honda"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Honda")),
      models: ["City", "Civic", "Accord", "CR-V", "HR-V", "Pilot", "Odyssey", "Fit", "BR-V", "Ridgeline"]
    },
    { 
      name: "BMW", 
      count: countNewCarsByMake("BMW"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "BMW")),
      models: ["3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "X7", "Z4", "i3", "i8", "iX", "i4"]
    },
    { 
      name: "Mercedes", 
      count: countNewCarsByMake("Mercedes"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Mercedes")),
      models: ["A-Class", "C-Class", "E-Class", "S-Class", "GLA", "GLC", "GLE", "GLS", "CLA", "CLS", "EQC", "EQS"]
    },
    { 
      name: "Audi", 
      count: countNewCarsByMake("Audi"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Audi")),
      models: ["A3", "A4", "A6", "A8", "Q3", "Q5", "Q7", "Q8", "TT", "R8", "e-tron", "e-tron GT"]
    },
    { 
      name: "Hyundai", 
      count: countNewCarsByMake("Hyundai"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Hyundai")),
      models: ["Accent", "Elantra", "Sonata", "Tucson", "Santa Fe", "Palisade", "Kona", "Venue", "Ioniq", "Genesis"]
    },
    { 
      name: "Kia", 
      count: countNewCarsByMake("Kia"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Kia")),
      models: ["Morning", "Rio", "Forte", "K5", "Seltos", "Sportage", "Sorento", "Telluride", "Soul", "EV6"]
    },
    { 
      name: "Mazda", 
      count: countNewCarsByMake("Mazda"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Mazda")),
      models: ["Mazda2", "Mazda3", "Mazda6", "CX-3", "CX-5", "CX-9", "MX-5", "CX-30", "BT-50", "MX-30"]
    },
    { 
      name: "Nissan", 
      count: countNewCarsByMake("Nissan"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Nissan")),
      models: ["Almera", "Sentra", "Altima", "Kicks", "Rogue", "Murano", "Pathfinder", "Armada", "Leaf", "Ariya"]
    },
    { 
      name: "Suzuki", 
      count: countNewCarsByMake("Suzuki"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Suzuki")),
      models: ["Swift", "Ciaz", "Ertiga", "XL7", "Jimny", "Vitara", "S-Cross", "Carry", "APV", "Ignis"]
    },
    { 
      name: "Ford", 
      count: countNewCarsByMake("Ford"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Ford")),
      models: ["Fiesta", "Focus", "Fusion", "EcoSport", "Escape", "Explorer", "Expedition", "F-150", "Mustang", "Bronco"]
    },
    { 
      name: "Chevrolet", 
      count: countNewCarsByMake("Chevrolet"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Chevrolet")),
      models: ["Spark", "Sonic", "Cruze", "Malibu", "Trax", "Equinox", "Traverse", "Tahoe", "Suburban", "Camaro"]
    },
    { 
      name: "Lexus", 
      count: countNewCarsByMake("Lexus"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Lexus")),
      models: ["IS", "ES", "GS", "LS", "UX", "NX", "RX", "GX", "LX", "LC", "RC", "LFA"]
    },
    { 
      name: "Porsche", 
      count: countNewCarsByMake("Porsche"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Porsche")),
      models: ["718", "911", "Panamera", "Macan", "Cayenne", "Taycan", "Boxster", "Cayman", "Carrera", "Turbo"]
    },
    { 
      name: "Tesla", 
      count: countNewCarsByMake("Tesla"), 
      startingPrice: formatPrice(getMinNewCarPriceInRange(0, 10000000000, "Tesla")),
      models: ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck", "Roadster", "Semi", "Plaid"]
    }
  ];

  // Dữ liệu xe mới theo giá với đếm thực tế và link
  const newCarPriceRanges = [
    { 
      label: "Xe mới dưới 500 triệu", 
      count: `${countNewCarsByPriceRange(0, 500000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(0, 500000000))}`,
      link: "/new-cars-under-500-million"
    },
    { 
      label: "Xe mới dưới 800 triệu", 
      count: `${countNewCarsByPriceRange(500000000, 800000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(500000000, 800000000))}`,
      link: "/new-cars-under-800-million"
    },
    { 
      label: "Xe mới dưới 1 tỷ", 
      count: `${countNewCarsByPriceRange(800000000, 1000000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(800000000, 1000000000))}`,
      link: "/new-cars-under-1-billion"
    },
    { 
      label: "Xe mới dưới 1.5 tỷ", 
      count: `${countNewCarsByPriceRange(1000000000, 1500000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(1000000000, 1500000000))}`,
      link: "/new-cars-under-1-5-billion"
    },
    { 
      label: "Xe mới dưới 2 tỷ", 
      count: `${countNewCarsByPriceRange(1500000000, 2000000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(1500000000, 2000000000))}`,
      link: "/new-cars-under-2-billion"
    },
    { 
      label: "Xe mới dưới 3 tỷ", 
      count: `${countNewCarsByPriceRange(2000000000, 3000000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(2000000000, 3000000000))}`,
      link: "/new-cars-under-3-billion"
    },
    { 
      label: "Xe mới dưới 5 tỷ", 
      count: `${countNewCarsByPriceRange(3000000000, 5000000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(3000000000, 5000000000))}`,
      link: "/new-cars-under-5-billion"
    },
    { 
      label: "Xe mới trên 5 tỷ", 
      count: `${countNewCarsByPriceRange(5000000000, 10000000000)} xe`, 
      startingPrice: `Từ ${formatPrice(getMinNewCarPriceInRange(5000000000, 10000000000))}`,
      link: "/new-cars-over-5-billion"
    }
  ];

  // Dữ liệu xe mới theo kiểu dáng
  const newCarStyles = [
    { name: "Sedan", count: 8500, image: "/image/sedans/sedan1.jpg" },
    { name: "SUV/Crossover", count: 12000, image: "/image/suvs/suv1.jpg" },
    { name: "Hatchback", count: 3200, image: "/image/hatchbacks/hatchback1.jpg" },
    { name: "Coupe", count: 1800, image: "/image/coupes/coupe1.jpg" },
    { name: "Truck", count: 2500, image: "/image/trucks/truck1.jpg" },
    { name: "Van/Minivan", count: 1500, image: "/image/van-minivans/van1.jpg" },
    { name: "Convertible", count: 800, image: "/image/convertibles/convertible1.jpg" },
    { name: "Wagon", count: 1200, image: "/image/wagons/wagon1.jpg" },
    { name: "AWD/4WD", count: 6800, image: "/image/awd-4wds/awd1.jpg", showIcon: true },
    { name: "Hybrid", count: 4200, image: "/image/hybrids/hybrid1.jpg", showIcon: true },
    { name: "Electric", count: 1800, image: "/image/electrics/electric1.jpg", showIcon: true },
    { name: "Commercial", count: 900, image: "/image/commercial/commercial1.jpg", showIcon: true }
  ];


  return (
    <div className="new-cars-page">
      <CarSearch type="new" />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1>Xe Mới</h1>
          <p>Khám phá các mẫu xe mới với giá tốt nhất từ các đại lý uy tín</p>
        </div>
      </section>

      {/* New Cars by Price */}
      <section className="price-section">
        <div className="container">
          <h2>Xe Mới Đang Bán Theo Giá</h2>
          <div className="price-grid">
            {newCarPriceRanges.map((item, index) => (
              <Link key={index} to={item.link} className="price-item">
                <h3>{item.label}</h3>
                <p className="price-count">{item.count}</p>
                <p className="price-starting">{item.startingPrice}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Cars by Make & Price Quote */}
      <section className="make-quote-section">
        <div className="container">
          <div className="make-quote-content">
            {/* New Cars by Make */}
            <div className="make-section">
              <h2>Xe Mới Đang Bán Theo Hãng</h2>
              <div className="make-grid">
                {newCarMakes.map((make, index) => (
                  <div key={index} className="make-item">
                    <CarBrandLogo brandName={make.name} size="medium" />
                    <span className="make-name">{make.name}</span>
                    <span className="make-count">{make.count} xe</span>
                    <span className="make-price">Từ {make.startingPrice}</span>
                  </div>
                ))}
              </div>
              <button className="additional-btn">Danh Mục Xe Khác</button>
            </div>

            {/* New Car Price Quote */}
            <div className="quote-section">
              <div className="quote-header">
                <h3>Báo Giá Xe Mới</h3>
              </div>
              <div className="quote-content">
                <p>Nhận báo giá tốt nhất cho xe mới! So sánh giá từ ba đại lý địa phương.</p>
                
                <form className="quote-form">
                  <select className="quote-field">
                    <option value="">Năm</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                  
                  <select className="quote-field">
                    <option value="">Hãng xe</option>
                    {newCarMakes.map((make, index) => (
                      <option key={index} value={make.name}>{make.name}</option>
                    ))}
                  </select>
                  
                  <select className="quote-field">
                    <option value="">Dòng xe</option>
                    {newCarMakes.map((make, index) => 
                      make.models.map((model, modelIndex) => (
                        <option key={`${index}-${modelIndex}`} value={model}>{make.name} {model}</option>
                      ))
                    )}
                  </select>
                  
                  <input 
                    type="text" 
                    placeholder="Mã bưu điện" 
                    className="quote-field"
                  />
                  
                  <button type="submit" className="quote-btn">Tìm Đại Lý</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Cars by Style */}
      <section className="style-section">
        <div className="container">
          <h2>Mua Xe Mới Theo Kiểu Dáng</h2>
          <div className="style-grid">
            {newCarStyles.map((style, index) => (
              <div key={index} className="style-item">
                {style.showIcon && (
                  <div className="style-icon">
                    {style.name === "AWD/4WD" && "🏔️⚡"}
                    {style.name === "Hybrid" && "🌿🔋"}
                    {style.name === "Electric" && "⚡🔌"}
                    {style.name === "Commercial" && "🔧💼"}
                  </div>
                )}
                <div className="style-image">
                  <img src={style.image} alt={style.name} />
                </div>
                <h3>Xe Mới {style.name}</h3>
                <p>{style.count.toLocaleString()} xe</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewCars;
