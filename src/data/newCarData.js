// Dữ liệu xe mới với giá thực tế thị trường Việt Nam
export const newCarDatabase = [
  // Xe mới dưới 500 triệu (xe nhỏ, sedan phổ thông)
  { 
    id: 1, 
    make: "Kia", 
    model: "Morning", 
    year: 2024, 
    price: 350000000, 
    location: "Hà Nội", 
    dealer: "Kia Hà Nội",
    specs: {
      engine: "1.2L I4",
      power: "87 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "5.2L/100km",
      driveType: "FWD",
      bodyType: "Hatchback",
      warranty: "5 năm/100,000 km"
    }
  },
  { 
    id: 2, 
    make: "Hyundai", 
    model: "i10", 
    year: 2024, 
    price: 380000000, 
    location: "TP.HCM", 
    dealer: "Hyundai TP.HCM",
    specs: {
      engine: "1.1L I4",
      power: "69 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Đỏ",
      seats: "5 chỗ",
      fuelConsumption: "4.8L/100km",
      driveType: "FWD",
      bodyType: "Hatchback",
      warranty: "5 năm/100,000 km"
    }
  },
  { 
    id: 3, 
    make: "Suzuki", 
    model: "Swift", 
    year: 2024, 
    price: 420000000, 
    location: "Đà Nẵng", 
    dealer: "Suzuki Đà Nẵng",
    specs: {
      engine: "1.4L I4",
      power: "95 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Vàng",
      seats: "5 chỗ",
      fuelConsumption: "5.1L/100km",
      driveType: "FWD",
      bodyType: "Hatchback",
      warranty: "3 năm/100,000 km"
    }
  },
  { 
    id: 4, 
    make: "Toyota", 
    model: "Vios", 
    year: 2024, 
    price: 450000000, 
    location: "Hải Phòng", 
    dealer: "Toyota Hải Phòng",
    specs: {
      engine: "1.5L I4",
      power: "107 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Bạc",
      seats: "5 chỗ",
      fuelConsumption: "5.5L/100km",
      driveType: "FWD",
      bodyType: "Sedan",
      warranty: "3 năm/100,000 km"
    }
  },
  { 
    id: 5, 
    make: "Honda", 
    model: "City", 
    year: 2024, 
    price: 480000000, 
    location: "Cần Thơ", 
    dealer: "Honda Cần Thơ",
    specs: {
      engine: "1.5L I4",
      power: "118 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "5.8L/100km",
      driveType: "FWD",
      bodyType: "Sedan",
      warranty: "3 năm/100,000 km"
    }
  },
  { 
    id: 6, 
    make: "Mazda", 
    model: "Mazda2", 
    year: 2024, 
    price: 420000000, 
    location: "Nha Trang", 
    dealer: "Mazda Nha Trang",
    specs: {
      engine: "1.5L I4",
      power: "103 HP",
      transmission: "Số sàn 6 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Xanh",
      seats: "5 chỗ",
      fuelConsumption: "5.3L/100km",
      driveType: "FWD",
      bodyType: "Hatchback",
      warranty: "3 năm/100,000 km"
    }
  },
  { id: 7, make: "Nissan", model: "Almera", year: 2024, price: 390000000, location: "Huế", dealer: "Nissan Huế" },
  { id: 8, make: "Ford", model: "Fiesta", year: 2024, price: 470000000, location: "Vũng Tàu", dealer: "Ford Vũng Tàu" },
  { id: 9, make: "Chevrolet", model: "Spark", year: 2024, price: 360000000, location: "Quảng Ninh", dealer: "Chevrolet Quảng Ninh" },
  { id: 10, make: "Mitsubishi", model: "Mirage", year: 2024, price: 380000000, location: "Bình Dương", dealer: "Mitsubishi Bình Dương" },

  // Xe mới từ 500-800 triệu (sedan trung bình, SUV nhỏ)
  { id: 11, make: "Toyota", model: "Corolla Cross", year: 2024, price: 650000000, location: "Hà Nội", dealer: "Toyota Hà Nội" },
  { id: 12, make: "Honda", model: "Civic", year: 2024, price: 720000000, location: "TP.HCM", dealer: "Honda TP.HCM" },
  { id: 13, make: "Hyundai", model: "Elantra", year: 2024, price: 580000000, location: "Đà Nẵng", dealer: "Hyundai Đà Nẵng" },
  { id: 14, make: "Kia", model: "Forte", year: 2024, price: 620000000, location: "Hải Phòng", dealer: "Kia Hải Phòng" },
  { id: 15, make: "Mazda", model: "Mazda3", year: 2024, price: 680000000, location: "Cần Thơ", dealer: "Mazda Cần Thơ" },
  { id: 16, make: "Nissan", model: "Sentra", year: 2024, price: 590000000, location: "Nha Trang", dealer: "Nissan Nha Trang" },
  { id: 17, make: "Suzuki", model: "Ciaz", year: 2024, price: 520000000, location: "Huế", dealer: "Suzuki Huế" },
  { id: 18, make: "Ford", model: "Focus", year: 2024, price: 650000000, location: "Vũng Tàu", dealer: "Ford Vũng Tàu" },
  { id: 19, make: "Chevrolet", model: "Cruze", year: 2024, price: 610000000, location: "Quảng Ninh", dealer: "Chevrolet Quảng Ninh" },
  { id: 20, make: "Hyundai", model: "Tucson", year: 2024, price: 750000000, location: "Bình Dương", dealer: "Hyundai Bình Dương" },

  // Xe mới từ 800 triệu - 1 tỷ (SUV trung bình, sedan cao cấp)
  { id: 21, make: "Toyota", model: "RAV4", year: 2024, price: 850000000, location: "Hà Nội", dealer: "Toyota Hà Nội" },
  { id: 22, make: "Honda", model: "CR-V", year: 2024, price: 920000000, location: "TP.HCM", dealer: "Honda TP.HCM" },
  { id: 23, make: "Mazda", model: "CX-5", year: 2024, price: 880000000, location: "Đà Nẵng", dealer: "Mazda Đà Nẵng" },
  { id: 24, make: "Kia", model: "Sorento", year: 2024, price: 950000000, location: "Hải Phòng", dealer: "Kia Hải Phòng" },
  { id: 25, make: "Nissan", model: "Rogue", year: 2024, price: 870000000, location: "Cần Thơ", dealer: "Nissan Cần Thơ" },
  { id: 26, make: "Hyundai", model: "Santa Fe", year: 2024, price: 980000000, location: "Nha Trang", dealer: "Hyundai Nha Trang" },
  { id: 27, make: "Ford", model: "Escape", year: 2024, price: 890000000, location: "Huế", dealer: "Ford Huế" },
  { id: 28, make: "Chevrolet", model: "Equinox", year: 2024, price: 860000000, location: "Vũng Tàu", dealer: "Chevrolet Vũng Tàu" },
  { id: 29, make: "Mitsubishi", model: "Outlander", year: 2024, price: 840000000, location: "Quảng Ninh", dealer: "Mitsubishi Quảng Ninh" },
  { id: 30, make: "Suzuki", model: "Vitara", year: 2024, price: 820000000, location: "Bình Dương", dealer: "Suzuki Bình Dương" },

  // Xe mới từ 1-1.5 tỷ (SUV lớn, sedan luxury)
  { id: 31, make: "Toyota", model: "Highlander", year: 2024, price: 1200000000, location: "Hà Nội", dealer: "Toyota Hà Nội" },
  { id: 32, make: "Honda", model: "Pilot", year: 2024, price: 1350000000, location: "TP.HCM", dealer: "Honda TP.HCM" },
  { id: 33, make: "Hyundai", model: "Palisade", year: 2024, price: 1280000000, location: "Đà Nẵng", dealer: "Hyundai Đà Nẵng" },
  { id: 34, make: "Kia", model: "Telluride", year: 2024, price: 1320000000, location: "Hải Phòng", dealer: "Kia Hải Phòng" },
  { id: 35, make: "Mazda", model: "CX-9", year: 2024, price: 1250000000, location: "Cần Thơ", dealer: "Mazda Cần Thơ" },
  { id: 36, make: "Nissan", model: "Pathfinder", year: 2024, price: 1300000000, location: "Nha Trang", dealer: "Nissan Nha Trang" },
  { id: 37, make: "Ford", model: "Explorer", year: 2024, price: 1380000000, location: "Huế", dealer: "Ford Huế" },
  { id: 38, make: "Chevrolet", model: "Traverse", year: 2024, price: 1270000000, location: "Vũng Tàu", dealer: "Chevrolet Vũng Tàu" },
  { id: 39, make: "Toyota", model: "Camry", year: 2024, price: 1150000000, location: "Quảng Ninh", dealer: "Toyota Quảng Ninh" },
  { id: 40, make: "Honda", model: "Accord", year: 2024, price: 1180000000, location: "Bình Dương", dealer: "Honda Bình Dương" },

  // Xe mới từ 1.5-2 tỷ (luxury sedan, premium SUV)
  { id: 41, make: "BMW", model: "3 Series", year: 2024, price: 1600000000, location: "Hà Nội", dealer: "BMW Hà Nội" },
  { id: 42, make: "Audi", model: "A4", year: 2024, price: 1750000000, location: "TP.HCM", dealer: "Audi TP.HCM" },
  { id: 43, make: "Mercedes", model: "C-Class", year: 2024, price: 1800000000, location: "Đà Nẵng", dealer: "Mercedes Đà Nẵng" },
  { id: 44, make: "Lexus", model: "IS", year: 2024, price: 1650000000, location: "Hải Phòng", dealer: "Lexus Hải Phòng" },
  { id: 45, make: "BMW", model: "X1", year: 2024, price: 1580000000, location: "Cần Thơ", dealer: "BMW Cần Thơ" },
  { id: 46, make: "Audi", model: "Q3", year: 2024, price: 1620000000, location: "Nha Trang", dealer: "Audi Nha Trang" },
  { id: 47, make: "Mercedes", model: "GLA", year: 2024, price: 1680000000, location: "Huế", dealer: "Mercedes Huế" },
  { id: 48, make: "Lexus", model: "UX", year: 2024, price: 1550000000, location: "Vũng Tàu", dealer: "Lexus Vũng Tàu" },
  { id: 49, make: "Volvo", model: "XC40", year: 2024, price: 1520000000, location: "Quảng Ninh", dealer: "Volvo Quảng Ninh" },
  { id: 50, make: "Infiniti", model: "QX50", year: 2024, price: 1480000000, location: "Bình Dương", dealer: "Infiniti Bình Dương" },

  // Xe mới từ 2-3 tỷ (luxury SUV, premium sedan)
  { id: 51, make: "BMW", model: "5 Series", year: 2024, price: 2200000000, location: "Hà Nội", dealer: "BMW Hà Nội" },
  { id: 52, make: "Audi", model: "A6", year: 2024, price: 2350000000, location: "TP.HCM", dealer: "Audi TP.HCM" },
  { id: 53, make: "Mercedes", model: "E-Class", year: 2024, price: 2400000000, location: "Đà Nẵng", dealer: "Mercedes Đà Nẵng" },
  { id: 54, make: "Lexus", model: "ES", year: 2024, price: 2250000000, location: "Hải Phòng", dealer: "Lexus Hải Phòng" },
  { id: 55, make: "BMW", model: "X3", year: 2024, price: 2180000000, location: "Cần Thơ", dealer: "BMW Cần Thơ" },
  { id: 56, make: "Audi", model: "Q5", year: 2024, price: 2220000000, location: "Nha Trang", dealer: "Audi Nha Trang" },
  { id: 57, make: "Mercedes", model: "GLC", year: 2024, price: 2280000000, location: "Huế", dealer: "Mercedes Huế" },
  { id: 58, make: "Lexus", model: "NX", year: 2024, price: 2150000000, location: "Vũng Tàu", dealer: "Lexus Vũng Tàu" },
  { id: 59, make: "Volvo", model: "XC60", year: 2024, price: 2120000000, location: "Quảng Ninh", dealer: "Volvo Quảng Ninh" },
  { id: 60, make: "Porsche", model: "Macan", year: 2024, price: 2500000000, location: "Bình Dương", dealer: "Porsche Bình Dương" },

  // Xe mới từ 3-5 tỷ (super luxury, sports car)
  { id: 61, make: "BMW", model: "7 Series", year: 2024, price: 3200000000, location: "Hà Nội", dealer: "BMW Hà Nội" },
  { id: 62, make: "Audi", model: "A8", year: 2024, price: 3350000000, location: "TP.HCM", dealer: "Audi TP.HCM" },
  { id: 63, make: "Mercedes", model: "S-Class", year: 2024, price: 3400000000, location: "Đà Nẵng", dealer: "Mercedes Đà Nẵng" },
  { id: 64, make: "Lexus", model: "LS", year: 2024, price: 3250000000, location: "Hải Phòng", dealer: "Lexus Hải Phòng" },
  { id: 65, make: "BMW", model: "X5", year: 2024, price: 3180000000, location: "Cần Thơ", dealer: "BMW Cần Thơ" },
  { id: 66, make: "Audi", model: "Q7", year: 2024, price: 3220000000, location: "Nha Trang", dealer: "Audi Nha Trang" },
  { id: 67, make: "Mercedes", model: "GLE", year: 2024, price: 3280000000, location: "Huế", dealer: "Mercedes Huế" },
  { id: 68, make: "Lexus", model: "RX", year: 2024, price: 3150000000, location: "Vũng Tàu", dealer: "Lexus Vũng Tàu" },
  { id: 69, make: "Porsche", model: "Cayenne", year: 2024, price: 3500000000, location: "Quảng Ninh", dealer: "Porsche Quảng Ninh" },
  { id: 70, make: "Tesla", model: "Model S", year: 2024, price: 3800000000, location: "Bình Dương", dealer: "Tesla Bình Dương" },

  // Xe mới trên 5 tỷ (supercar, hypercar)
  { id: 71, make: "Porsche", model: "911", year: 2024, price: 5200000000, location: "Hà Nội", dealer: "Porsche Hà Nội" },
  { id: 72, make: "Ferrari", model: "488 GTB", year: 2024, price: 8500000000, location: "TP.HCM", dealer: "Ferrari TP.HCM" },
  { id: 73, make: "Lamborghini", model: "Huracán", year: 2024, price: 9200000000, location: "Đà Nẵng", dealer: "Lamborghini Đà Nẵng" },
  { id: 74, make: "McLaren", model: "570S", year: 2024, price: 8800000000, location: "Hải Phòng", dealer: "McLaren Hải Phòng" },
  { id: 75, make: "Bentley", model: "Continental", year: 2024, price: 7500000000, location: "Cần Thơ", dealer: "Bentley Cần Thơ" },
  { id: 76, make: "Rolls-Royce", model: "Ghost", year: 2024, price: 12000000000, location: "Nha Trang", dealer: "Rolls-Royce Nha Trang" },
  { id: 77, make: "Aston Martin", model: "Vantage", year: 2024, price: 9500000000, location: "Huế", dealer: "Aston Martin Huế" },
  { id: 78, make: "Jaguar", model: "F-Type", year: 2024, price: 6800000000, location: "Vũng Tàu", dealer: "Jaguar Vũng Tàu" },
  { id: 79, make: "Maserati", model: "Ghibli", year: 2024, price: 7200000000, location: "Quảng Ninh", dealer: "Maserati Quảng Ninh" },
  { id: 80, make: "Tesla", model: "Model X", year: 2024, price: 4200000000, location: "Bình Dương", dealer: "Tesla Bình Dương" },
  // Xe Nissan mới
  { 
    id: 51, 
    make: "Nissan", 
    model: "Almera", 
    year: 2024, 
    price: 420000000, 
    location: "TP.HCM", 
    dealer: "Nissan TP.HCM",
    specs: {
      engine: "1.0L Turbo I3",
      power: "100 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Đỏ",
      seats: "5 chỗ",
      fuelConsumption: "5.8L/100km",
      bodyType: "Sedan"
    }
  },
  { 
    id: 52, 
    make: "Nissan", 
    model: "Sentra", 
    year: 2024, 
    price: 650000000, 
    location: "Hà Nội", 
    dealer: "Nissan Hà Nội",
    specs: {
      engine: "2.0L I4",
      power: "149 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Xám",
      seats: "5 chỗ",
      fuelConsumption: "6.2L/100km",
      bodyType: "Sedan"
    }
  },
  // Xe Suzuki mới
  { 
    id: 53, 
    make: "Suzuki", 
    model: "Swift", 
    year: 2024, 
    price: 380000000, 
    location: "Đà Nẵng", 
    dealer: "Suzuki Đà Nẵng",
    specs: {
      engine: "1.2L I4",
      power: "90 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Xanh",
      seats: "5 chỗ",
      fuelConsumption: "5.1L/100km",
      bodyType: "Hatchback"
    }
  },
  { 
    id: 54, 
    make: "Suzuki", 
    model: "Vitara", 
    year: 2024, 
    price: 680000000, 
    location: "Hải Phòng", 
    dealer: "Suzuki Hải Phòng",
    specs: {
      engine: "1.4L Turbo I4",
      power: "140 HP",
      transmission: "Số tự động 6 cấp",
      fuel: "Xăng",
      mileage: "0 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "6.5L/100km",
      bodyType: "SUV"
    }
  }
];

// Hàm đếm xe mới theo khoảng giá
export const countNewCarsByPriceRange = (minPrice, maxPrice) => {
  return newCarDatabase.filter(car => 
    car.price >= minPrice && car.price < maxPrice
  ).length;
};

// Hàm đếm xe mới theo hãng
export const countNewCarsByMake = (makeName) => {
  return newCarDatabase.filter(car => car.make === makeName).length;
};

// Hàm lấy giá thấp nhất trong khoảng
export const getMinNewCarPriceInRange = (minPrice, maxPrice, makeName = null) => {
  const filteredCars = newCarDatabase.filter(car => {
    const priceMatch = car.price >= minPrice && car.price < maxPrice;
    const makeMatch = makeName ? car.make === makeName : true;
    return priceMatch && makeMatch;
  });
  if (filteredCars.length === 0) return 0;
  return Math.min(...filteredCars.map(car => car.price));
};

// Hàm format giá tiền
export const formatPrice = (price) => {
  if (price === 0) return "0 triệu";
  if (price >= 1000000000) {
    return `${(price / 1000000000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} tỷ`;
  }
  return `${(price / 1000000).toLocaleString('vi-VN')} triệu`;
};
