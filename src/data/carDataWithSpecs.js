// Dữ liệu xe cũ với thông số chi tiết
export const carDatabaseWithSpecs = [
  // Xe dưới 200 triệu (xe cũ, xe nhỏ)
  { 
    id: 1, 
    make: "Kia", 
    model: "Morning", 
    year: 2015, 
    price: 180000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "1.2L I4",
      power: "87 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "45,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "5.2L/100km",
      driveType: "FWD",
      bodyType: "Hatchback"
    }
  },
  { 
    id: 2, 
    make: "Hyundai", 
    model: "i10", 
    year: 2016, 
    price: 195000000, 
    location: "TP.HCM", 
    owner: "dealer",
    specs: {
      engine: "1.1L I4",
      power: "69 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "38,000 km",
      color: "Đỏ",
      seats: "5 chỗ",
      fuelConsumption: "4.8L/100km",
      driveType: "FWD",
      bodyType: "Hatchback"
    }
  },
  { 
    id: 3, 
    make: "Toyota", 
    model: "Vios", 
    year: 2014, 
    price: 170000000, 
    location: "Đà Nẵng", 
    owner: "dealer",
    specs: {
      engine: "1.5L I4",
      power: "107 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "52,000 km",
      color: "Bạc",
      seats: "5 chỗ",
      fuelConsumption: "5.5L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 4, 
    make: "Honda", 
    model: "City", 
    year: 2013, 
    price: 250000000, 
    location: "Hải Phòng", 
    owner: "private",
    specs: {
      engine: "1.5L I4",
      power: "118 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "65,000 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "5.8L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 5, 
    make: "Mazda", 
    model: "Mazda2", 
    year: 2015, 
    price: 280000000, 
    location: "Cần Thơ", 
    owner: "private",
    specs: {
      engine: "1.5L I4",
      power: "103 HP",
      transmission: "Số sàn 6 cấp",
      fuel: "Xăng",
      mileage: "48,000 km",
      color: "Xanh",
      seats: "5 chỗ",
      fuelConsumption: "5.3L/100km",
      driveType: "FWD",
      bodyType: "Hatchback"
    }
  },
  { 
    id: 6, 
    make: "Suzuki", 
    model: "Swift", 
    year: 2014, 
    price: 190000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "1.4L I4",
      power: "95 HP",
      transmission: "Số sàn 5 cấp",
      fuel: "Xăng",
      mileage: "41,000 km",
      color: "Vàng",
      seats: "5 chỗ",
      fuelConsumption: "5.1L/100km",
      driveType: "FWD",
      bodyType: "Hatchback"
    }
  },
  { 
    id: 7, 
    make: "Nissan", 
    model: "Sunny", 
    year: 2013, 
    price: 210000000, 
    location: "TP.HCM", 
    owner: "private",
    specs: {
      engine: "1.5L I4",
      power: "99 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "58,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "5.6L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 8, 
    make: "Toyota", 
    model: "Corolla", 
    year: 2016, 
    price: 420000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "1.8L I4",
      power: "132 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "35,000 km",
      color: "Bạc",
      seats: "5 chỗ",
      fuelConsumption: "6.2L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 9, 
    make: "Honda", 
    model: "Civic", 
    year: 2015, 
    price: 450000000, 
    location: "TP.HCM", 
    owner: "dealer",
    specs: {
      engine: "1.8L I4",
      power: "141 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "42,000 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "6.5L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 10, 
    make: "Hyundai", 
    model: "Elantra", 
    year: 2017, 
    price: 480000000, 
    location: "Đà Nẵng", 
    owner: "dealer",
    specs: {
      engine: "2.0L I4",
      power: "147 HP",
      transmission: "Số tự động 6 cấp",
      fuel: "Xăng",
      mileage: "28,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "6.8L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 11, 
    make: "Ford", 
    model: "Focus", 
    year: 2014, 
    price: 380000000, 
    location: "Hải Phòng", 
    owner: "private",
    specs: {
      engine: "1.6L I4",
      power: "125 HP",
      transmission: "Số tự động 6 cấp",
      fuel: "Xăng",
      mileage: "55,000 km",
      color: "Xanh",
      seats: "5 chỗ",
      fuelConsumption: "6.3L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 12, 
    make: "Chevrolet", 
    model: "Cruze", 
    year: 2016, 
    price: 420000000, 
    location: "Cần Thơ", 
    owner: "private",
    specs: {
      engine: "1.8L I4",
      power: "138 HP",
      transmission: "Số tự động 6 cấp",
      fuel: "Xăng",
      mileage: "47,000 km",
      color: "Đỏ",
      seats: "5 chỗ",
      fuelConsumption: "6.7L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 13, 
    make: "Mitsubishi", 
    model: "Lancer", 
    year: 2015, 
    price: 850000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "2.0L I4",
      power: "148 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "32,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "7.2L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 14, 
    make: "Toyota", 
    model: "Camry", 
    year: 2017, 
    price: 920000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "2.5L I4",
      power: "181 HP",
      transmission: "Số tự động 8 cấp",
      fuel: "Xăng",
      mileage: "25,000 km",
      color: "Bạc",
      seats: "5 chỗ",
      fuelConsumption: "7.8L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 15, 
    make: "Honda", 
    model: "Accord", 
    year: 2016, 
    price: 980000000, 
    location: "TP.HCM", 
    owner: "dealer",
    specs: {
      engine: "2.4L I4",
      power: "185 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "30,000 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "8.1L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 16, 
    make: "BMW", 
    model: "3 Series", 
    year: 2015, 
    price: 1200000000, 
    location: "Đà Nẵng", 
    owner: "dealer",
    specs: {
      engine: "2.0L I4 Turbo",
      power: "184 HP",
      transmission: "Số tự động 8 cấp",
      fuel: "Xăng",
      mileage: "38,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "6.8L/100km",
      driveType: "RWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 17, 
    make: "Audi", 
    model: "A4", 
    year: 2014, 
    price: 1350000000, 
    location: "Hải Phòng", 
    owner: "private",
    specs: {
      engine: "2.0L I4 Turbo",
      power: "190 HP",
      transmission: "Số tự động 7 cấp",
      fuel: "Xăng",
      mileage: "45,000 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "7.2L/100km",
      driveType: "FWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 18, 
    make: "Mercedes", 
    model: "C-Class", 
    year: 2016, 
    price: 1480000000, 
    location: "Cần Thơ", 
    owner: "private",
    specs: {
      engine: "2.0L I4 Turbo",
      power: "184 HP",
      transmission: "Số tự động 7 cấp",
      fuel: "Xăng",
      mileage: "33,000 km",
      color: "Bạc",
      seats: "5 chỗ",
      fuelConsumption: "7.5L/100km",
      driveType: "RWD",
      bodyType: "Sedan"
    }
  },
  { 
    id: 19, 
    make: "Toyota", 
    model: "RAV4", 
    year: 2015, 
    price: 2100000000, 
    location: "Hà Nội", 
    owner: "dealer",
    specs: {
      engine: "2.5L I4",
      power: "176 HP",
      transmission: "Số tự động 6 cấp",
      fuel: "Xăng",
      mileage: "40,000 km",
      color: "Trắng",
      seats: "5 chỗ",
      fuelConsumption: "8.5L/100km",
      driveType: "AWD",
      bodyType: "SUV"
    }
  },
  { 
    id: 20, 
    make: "Honda", 
    model: "CR-V", 
    year: 2016, 
    price: 2250000000, 
    location: "TP.HCM", 
    owner: "dealer",
    specs: {
      engine: "2.4L I4",
      power: "185 HP",
      transmission: "CVT",
      fuel: "Xăng",
      mileage: "35,000 km",
      color: "Đen",
      seats: "5 chỗ",
      fuelConsumption: "8.8L/100km",
      driveType: "FWD",
      bodyType: "SUV"
    }
  }
];

// Hàm đếm xe cũ theo khoảng giá
export const countCarsByPriceRange = (minPrice, maxPrice, ownerType = null) => {
  return carDatabaseWithSpecs.filter(car => {
    const priceMatch = car.price >= minPrice && car.price < maxPrice;
    const ownerMatch = ownerType ? car.owner === ownerType : true;
    return priceMatch && ownerMatch;
  }).length;
};

// Hàm đếm xe cũ theo hãng
export const countCarsByMake = (makeName) => {
  return carDatabaseWithSpecs.filter(car => car.make === makeName).length;
};

// Hàm lấy giá thấp nhất trong khoảng
export const getMinPriceInRange = (minPrice, maxPrice, ownerType = null) => {
  const filteredCars = carDatabaseWithSpecs.filter(car => {
    const priceMatch = car.price >= minPrice && car.price < maxPrice;
    const ownerMatch = ownerType ? car.owner === ownerType : true;
    return priceMatch && ownerMatch;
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
