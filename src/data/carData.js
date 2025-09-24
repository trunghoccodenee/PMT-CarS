// Dữ liệu xe mẫu - có thể thay thế bằng API thực tế
export const carDatabase = [
  // Xe dưới 200 triệu (xe cũ, xe nhỏ)
  { id: 1, make: "Kia", model: "Morning", year: 2015, price: 180000000, location: "Hà Nội", owner: "dealer" },
  { id: 2, make: "Hyundai", model: "i10", year: 2016, price: 195000000, location: "TP.HCM", owner: "dealer" },
  { id: 3, make: "Toyota", model: "Vios", year: 2014, price: 220000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 4, make: "Honda", model: "City", year: 2013, price: 250000000, location: "Hải Phòng", owner: "private" },
  { id: 5, make: "Mazda", model: "Mazda2", year: 2015, price: 280000000, location: "Cần Thơ", owner: "private" },
  { id: 6, make: "Suzuki", model: "Swift", year: 2014, price: 190000000, location: "Hà Nội", owner: "dealer" },
  { id: 7, make: "Nissan", model: "Sunny", year: 2013, price: 210000000, location: "TP.HCM", owner: "private" },
  { id: 54, make: "Suzuki", model: "Celerio", year: 2015, price: 185000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 55, make: "Nissan", model: "Almera", year: 2014, price: 220000000, location: "Hải Phòng", owner: "private" },
  { id: 51, make: "Chevrolet", model: "Spark", year: 2012, price: 160000000, location: "Nha Trang", owner: "private" },
  { id: 52, make: "Ford", model: "Fiesta", year: 2014, price: 175000000, location: "Huế", owner: "dealer" },
  { id: 53, make: "Mitsubishi", model: "Mirage", year: 2015, price: 185000000, location: "Vũng Tàu", owner: "private" },
  
  // Xe từ 200-300 triệu (xe sedan phổ thông)
  { id: 8, make: "Toyota", model: "Corolla", year: 2016, price: 420000000, location: "Hà Nội", owner: "dealer" },
  { id: 9, make: "Honda", model: "Civic", year: 2015, price: 450000000, location: "TP.HCM", owner: "dealer" },
  { id: 10, make: "Hyundai", model: "Elantra", year: 2017, price: 480000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 11, make: "Ford", model: "Focus", year: 2014, price: 380000000, location: "Hải Phòng", owner: "private" },
  { id: 12, make: "Chevrolet", model: "Cruze", year: 2016, price: 420000000, location: "Cần Thơ", owner: "private" },
  { id: 56, make: "Nissan", model: "Sentra", year: 2015, price: 390000000, location: "Hà Nội", owner: "dealer" },
  { id: 57, make: "Suzuki", model: "Ciaz", year: 2016, price: 420000000, location: "TP.HCM", owner: "dealer" },
  { id: 13, make: "Mitsubishi", model: "Lancer", year: 2015, price: 350000000, location: "Hà Nội", owner: "dealer" },
  
  // Xe từ 300-500 triệu (xe sedan cao cấp, SUV nhỏ)
  { id: 14, make: "Toyota", model: "Camry", year: 2017, price: 650000000, location: "Hà Nội", owner: "dealer" },
  { id: 15, make: "Honda", model: "Accord", year: 2016, price: 680000000, location: "TP.HCM", owner: "dealer" },
  { id: 16, make: "BMW", model: "3 Series", year: 2015, price: 720000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 58, make: "Nissan", model: "Altima", year: 2016, price: 650000000, location: "Hải Phòng", owner: "dealer" },
  { id: 59, make: "Suzuki", model: "Vitara", year: 2017, price: 680000000, location: "Cần Thơ", owner: "dealer" },
  { id: 17, make: "Audi", model: "A4", year: 2014, price: 750000000, location: "Hải Phòng", owner: "private" },
  { id: 18, make: "Mercedes", model: "C-Class", year: 2016, price: 850000000, location: "Cần Thơ", owner: "private" },
  { id: 19, make: "Toyota", model: "RAV4", year: 2015, price: 580000000, location: "Hà Nội", owner: "dealer" },
  { id: 20, make: "Honda", model: "CR-V", year: 2016, price: 620000000, location: "TP.HCM", owner: "dealer" },
  { id: 57, make: "Hyundai", model: "Tucson", year: 2016, price: 520000000, location: "Long An", owner: "dealer" },
  { id: 58, make: "Kia", model: "Sorento", year: 2015, price: 540000000, location: "Nha Trang", owner: "private" },
  { id: 59, make: "Mazda", model: "CX-5", year: 2017, price: 560000000, location: "Huế", owner: "dealer" },
  
  // Xe từ 500-800 triệu (xe luxury, SUV trung bình)
  { id: 21, make: "BMW", model: "5 Series", year: 2017, price: 1200000000, location: "Hà Nội", owner: "dealer" },
  { id: 22, make: "Audi", model: "A6", year: 2016, price: 1150000000, location: "TP.HCM", owner: "dealer" },
  { id: 23, make: "Mercedes", model: "E-Class", year: 2015, price: 1250000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 24, make: "Lexus", model: "ES", year: 2017, price: 1350000000, location: "Hải Phòng", owner: "private" },
  { id: 25, make: "Porsche", model: "Macan", year: 2016, price: 1800000000, location: "Cần Thơ", owner: "private" },
  { id: 26, make: "Toyota", model: "Highlander", year: 2015, price: 850000000, location: "Hà Nội", owner: "dealer" },
  { id: 27, make: "Honda", model: "Pilot", year: 2016, price: 920000000, location: "TP.HCM", owner: "dealer" },
  { id: 60, make: "Volvo", model: "XC60", year: 2016, price: 780000000, location: "Vũng Tàu", owner: "dealer" },
  { id: 61, make: "Infiniti", model: "QX50", year: 2015, price: 720000000, location: "Quảng Ninh", owner: "private" },
  { id: 62, make: "Acura", model: "MDX", year: 2017, price: 750000000, location: "Bình Dương", owner: "dealer" },
  
  // Xe từ 800 triệu - 1 tỷ (xe luxury cao cấp)
  { id: 28, make: "BMW", model: "7 Series", year: 2018, price: 2200000000, location: "Hà Nội", owner: "dealer" },
  { id: 29, make: "Audi", model: "A8", year: 2017, price: 2100000000, location: "TP.HCM", owner: "dealer" },
  { id: 30, make: "Mercedes", model: "S-Class", year: 2016, price: 2300000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 31, make: "Lexus", model: "LS", year: 2017, price: 2400000000, location: "Hải Phòng", owner: "private" },
  { id: 32, make: "Porsche", model: "911", year: 2015, price: 2800000000, location: "Cần Thơ", owner: "private" },
  { id: 33, make: "Tesla", model: "Model S", year: 2018, price: 2500000000, location: "Hà Nội", owner: "dealer" },
  { id: 63, make: "Jaguar", model: "XF", year: 2016, price: 950000000, location: "Nha Trang", owner: "dealer" },
  { id: 64, make: "Maserati", model: "Ghibli", year: 2015, price: 980000000, location: "Huế", owner: "private" },
  { id: 65, make: "Genesis", model: "G90", year: 2017, price: 920000000, location: "Vũng Tàu", owner: "dealer" },
  
  // Xe từ 1-2 tỷ (xe siêu luxury)
  { id: 34, make: "Bentley", model: "Continental", year: 2016, price: 3500000000, location: "TP.HCM", owner: "dealer" },
  { id: 35, make: "Rolls-Royce", model: "Ghost", year: 2015, price: 4200000000, location: "Hà Nội", owner: "private" },
  { id: 36, make: "Ferrari", model: "488 GTB", year: 2017, price: 4500000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 37, make: "Lamborghini", model: "Huracán", year: 2016, price: 4800000000, location: "Hải Phòng", owner: "private" },
  { id: 38, make: "McLaren", model: "570S", year: 2018, price: 5200000000, location: "Cần Thơ", owner: "dealer" },
  { id: 69, make: "Aston Martin", model: "Vantage", year: 2017, price: 1800000000, location: "Quảng Ninh", owner: "dealer" },
  { id: 70, make: "Bentley", model: "Bentayga", year: 2016, price: 1950000000, location: "Bình Dương", owner: "private" },
  { id: 71, make: "Rolls-Royce", model: "Wraith", year: 2015, price: 1750000000, location: "Đồng Nai", owner: "dealer" },
  
  // Xe từ 2-3 tỷ (xe siêu xe)
  { id: 39, make: "Ferrari", model: "F8 Tributo", year: 2019, price: 5800000000, location: "Hà Nội", owner: "dealer" },
  { id: 40, make: "Lamborghini", model: "Aventador", year: 2017, price: 6200000000, location: "TP.HCM", owner: "private" },
  { id: 41, make: "McLaren", model: "720S", year: 2018, price: 6500000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 42, make: "Porsche", model: "911 GT3", year: 2019, price: 6800000000, location: "Hải Phòng", owner: "private" },
  { id: 72, make: "Bugatti", model: "Chiron", year: 2018, price: 2500000000, location: "Nha Trang", owner: "dealer" },
  { id: 73, make: "Koenigsegg", model: "Regera", year: 2017, price: 2800000000, location: "Huế", owner: "private" },
  { id: 74, make: "Pagani", model: "Huayra", year: 2016, price: 2900000000, location: "Vũng Tàu", owner: "dealer" },
  
  // Xe từ 3-5 tỷ (xe siêu xe cao cấp)
  { id: 43, make: "Ferrari", model: "SF90 Stradale", year: 2020, price: 8500000000, location: "Hà Nội", owner: "dealer" },
  { id: 44, make: "Lamborghini", model: "Sian", year: 2019, price: 9200000000, location: "TP.HCM", owner: "private" },
  { id: 45, make: "McLaren", model: "P1", year: 2018, price: 9500000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 46, make: "Bugatti", model: "Chiron", year: 2017, price: 12000000000, location: "Hải Phòng", owner: "private" },
  { id: 75, make: "Bugatti", model: "Veyron", year: 2016, price: 4200000000, location: "Quảng Ninh", owner: "dealer" },
  { id: 76, make: "Koenigsegg", model: "Agera", year: 2015, price: 4500000000, location: "Bình Dương", owner: "private" },
  { id: 77, make: "Pagani", model: "Zonda", year: 2014, price: 4800000000, location: "Đồng Nai", owner: "dealer" },
  
  // Xe từ 5-7 tỷ (xe siêu xe đỉnh cao)
  { id: 47, make: "Ferrari", model: "LaFerrari", year: 2016, price: 15000000000, location: "Hà Nội", owner: "dealer" },
  { id: 48, make: "McLaren", model: "Senna", year: 2018, price: 18000000000, location: "TP.HCM", owner: "private" },
  { id: 49, make: "Bugatti", model: "Veyron", year: 2015, price: 22000000000, location: "Đà Nẵng", owner: "dealer" },
  { id: 50, make: "Koenigsegg", model: "Agera", year: 2017, price: 25000000000, location: "Cần Thơ", owner: "private" },
  { id: 78, make: "Pagani", model: "Huayra BC", year: 2016, price: 5500000000, location: "Nha Trang", owner: "dealer" },
  { id: 79, make: "Bugatti", model: "Chiron Sport", year: 2018, price: 6200000000, location: "Huế", owner: "private" },
  { id: 80, make: "Koenigsegg", model: "Jesko", year: 2019, price: 6800000000, location: "Vũng Tàu", owner: "dealer" }
];

// Hàm đếm xe theo khoảng giá
export const countCarsByPriceRange = (minPrice, maxPrice, ownerType = null) => {
  return carDatabase.filter(car => {
    const priceMatch = car.price >= minPrice && car.price < maxPrice;
    const ownerMatch = ownerType ? car.owner === ownerType : true;
    return priceMatch && ownerMatch;
  }).length;
};

// Hàm đếm xe theo hãng
export const countCarsByMake = (make) => {
  return carDatabase.filter(car => car.make === make).length;
};

// Hàm đếm xe theo model của hãng
export const countCarsByModel = (make, model) => {
  return carDatabase.filter(car => car.make === make && car.model === model).length;
};

// Hàm lấy giá thấp nhất trong khoảng
export const getMinPriceInRange = (minPrice, maxPrice, ownerType = null) => {
  const cars = carDatabase.filter(car => {
    const priceMatch = car.price >= minPrice && car.price < maxPrice;
    const ownerMatch = ownerType ? car.owner === ownerType : true;
    return priceMatch && ownerMatch;
  });
  
  if (cars.length === 0) return minPrice;
  return Math.min(...cars.map(car => car.price));
};

// Hàm format giá tiền
export const formatPrice = (price) => {
  if (price >= 1000000000) {
    return `${(price / 1000000000).toFixed(1)} tỷ`;
  } else {
    return `${(price / 1000000).toFixed(0)} triệu`;
  }
};
