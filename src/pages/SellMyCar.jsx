import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SellMyCar.css';

const SellMyCar = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Thông tin xe
    make: '',
    model: '',
    year: '',
    color: '',
    mileage: '',
    condition: 'Tốt',
    fuelType: 'Xăng',
    transmission: 'Số tự động',
    bodyType: 'Sedan',
    
    // Thông tin bán
    price: '',
    negotiable: true,
    location: '',
    description: '',
    
    // Thông tin liên hệ
    sellerName: '',
    phone: '',
    email: '',
    
    // Hình ảnh
    images: []
  });

  const [estimatedPrice, setEstimatedPrice] = useState(0);
  const [showPriceEstimate, setShowPriceEstimate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Danh sách hãng xe
  const carMakes = [
    'Toyota', 'Honda', 'Mazda', 'Hyundai', 'Kia', 'Ford', 'Chevrolet', 
    'Nissan', 'Mitsubishi', 'Suzuki', 'BMW', 'Mercedes-Benz', 'Audi', 
    'Volkswagen', 'Lexus', 'Infiniti', 'Acura', 'Volvo', 'Ferrari', 
    'Lamborghini', 'McLaren', 'Rolls-Royce', 'Aston Martin', 'Jaguar', 
    'Maserati', 'Genesis', 'Bugatti', 'Koenigsegg', 'Pagani'
  ];

  // Danh sách model theo hãng (simplified)
  const getCarModels = (make) => {
    const models = {
      'Toyota': ['Camry', 'Corolla', 'Vios', 'Innova', 'Fortuner', 'Land Cruiser', 'Prius', 'RAV4'],
      'Honda': ['Civic', 'Accord', 'City', 'CR-V', 'Pilot', 'Odyssey', 'Fit', 'HR-V'],
      'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9', 'MX-5', 'CX-3', 'CX-30'],
      'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Accent', 'Genesis', 'Kona'],
      'Kia': ['Cerato', 'Optima', 'Sorento', 'Sportage', 'Morning', 'Seltos', 'Carnival'],
      'BMW': ['3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X7', 'i3', 'i8'],
      'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLA', 'GLC', 'GLE', 'GLS', 'A-Class'],
      'Audi': ['A3', 'A4', 'A6', 'A8', 'Q3', 'Q5', 'Q7', 'Q8', 'TT', 'R8']
    };
    return models[make] || ['Khác'];
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Tính giá ước tính khi thay đổi thông tin xe
    if (['make', 'model', 'year', 'mileage', 'condition'].includes(name)) {
      calculateEstimatedPrice();
    }
  };

  const calculateEstimatedPrice = () => {
    if (!formData.make || !formData.model || !formData.year) {
      setEstimatedPrice(0);
      return;
    }

    // Logic tính giá đơn giản (có thể cải thiện với API thực tế)
    let basePrice = 0;
    
    // Giá cơ bản theo hãng xe
    const brandPrices = {
      'Toyota': 800000000,
      'Honda': 750000000,
      'Mazda': 700000000,
      'Hyundai': 650000000,
      'Kia': 600000000,
      'BMW': 1500000000,
      'Mercedes-Benz': 1800000000,
      'Audi': 1200000000,
      'Ford': 700000000,
      'Chevrolet': 650000000,
      'Nissan': 600000000,
      'Mitsubishi': 550000000,
      'Suzuki': 500000000
    };

    basePrice = brandPrices[formData.make] || 600000000;

    // Giảm giá theo năm xe
    const currentYear = new Date().getFullYear();
    const carAge = currentYear - parseInt(formData.year);
    const ageDepreciation = Math.min(carAge * 0.1, 0.7); // Tối đa giảm 70%
    basePrice *= (1 - ageDepreciation);

    // Giảm giá theo số km
    const mileage = parseInt(formData.mileage) || 0;
    if (mileage > 0) {
      const mileageDepreciation = Math.min(mileage / 100000 * 0.1, 0.3); // Tối đa giảm 30%
      basePrice *= (1 - mileageDepreciation);
    }

    // Điều chỉnh theo tình trạng
    const conditionMultiplier = {
      'Xuất sắc': 1.1,
      'Tốt': 1.0,
      'Khá': 0.9,
      'Trung bình': 0.8,
      'Kém': 0.6
    };
    basePrice *= (conditionMultiplier[formData.condition] || 1.0);

    setEstimatedPrice(Math.round(basePrice));
    setShowPriceEstimate(true);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files]
    }));
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Create listing object
      const newListing = {
        id: Date.now(),
        ...formData,
        status: 'pending',
        createdAt: new Date().toISOString(),
        views: 0,
        contacts: 0
      };

      // Save to localStorage (simulate database)
      const existingListings = JSON.parse(localStorage.getItem('carListings') || '[]');
      const updatedListings = [...existingListings, newListing];
      localStorage.setItem('carListings', JSON.stringify(updatedListings));

      // Also add to used cars database so it appears in the used cars page
      const usedCarData = {
        id: newListing.id,
        make: newListing.make,
        model: newListing.model,
        year: parseInt(newListing.year),
        price: parseInt(newListing.price),
        location: newListing.location,
        owner: 'private', // Mark as private seller
        specs: {
          engine: `${newListing.fuelType} Engine`,
          power: 'N/A',
          transmission: newListing.transmission,
          fuel: newListing.fuelType,
          mileage: `${newListing.mileage} km`,
          color: newListing.color,
          seats: '5 chỗ',
          fuelConsumption: 'N/A',
          driveType: 'FWD',
          bodyType: newListing.bodyType,
          condition: newListing.condition
        }
      };

      // Add to used cars database
      const existingUsedCars = JSON.parse(localStorage.getItem('usedCarsDatabase') || '[]');
      const updatedUsedCars = [...existingUsedCars, usedCarData];
      localStorage.setItem('usedCarsDatabase', JSON.stringify(updatedUsedCars));

      console.log('Car listing submitted:', newListing);
      console.log('Added to used cars database:', usedCarData);
      setIsSubmitting(false);
      
      // Show success message and redirect to used cars page
      alert('Tin đăng bán xe đã được gửi thành công! Xe của bạn đã xuất hiện trong danh sách xe cũ.');
      navigate('/used-cars');
    }, 2000);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="sell-my-car-page">
      <div className="container">
        <div className="page-header">
          <h1>Bán Xe Của Tôi</h1>
          <p>Đăng tin bán xe nhanh chóng và hiệu quả với CarS</p>
        </div>

        <div className="sell-form-container">
          <form className="sell-form" onSubmit={handleSubmit}>
            {/* Thông tin xe */}
            <div className="form-section">
              <h2>Thông Tin Xe</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Hãng xe *</label>
                  <select 
                    name="make" 
                    value={formData.make} 
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Chọn hãng xe</option>
                    {carMakes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Model *</label>
                  <select 
                    name="model" 
                    value={formData.model} 
                    onChange={handleInputChange}
                    required
                    disabled={!formData.make}
                  >
                    <option value="">Chọn model</option>
                    {getCarModels(formData.make).map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Năm sản xuất *</label>
                  <select 
                    name="year" 
                    value={formData.year} 
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Chọn năm</option>
                    {Array.from({length: 30}, (_, i) => new Date().getFullYear() - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Màu sắc</label>
                  <input 
                    type="text" 
                    name="color" 
                    value={formData.color} 
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Trắng, Đen, Bạc..."
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Số km đã đi *</label>
                  <input 
                    type="number" 
                    name="mileage" 
                    value={formData.mileage} 
                    onChange={handleInputChange}
                    placeholder="Ví dụ: 50000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Tình trạng xe *</label>
                  <select 
                    name="condition" 
                    value={formData.condition} 
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Xuất sắc">Xuất sắc</option>
                    <option value="Tốt">Tốt</option>
                    <option value="Khá">Khá</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Kém">Kém</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Loại nhiên liệu</label>
                  <select 
                    name="fuelType" 
                    value={formData.fuelType} 
                    onChange={handleInputChange}
                  >
                    <option value="Xăng">Xăng</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Điện">Điện</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Hộp số</label>
                  <select 
                    name="transmission" 
                    value={formData.transmission} 
                    onChange={handleInputChange}
                  >
                    <option value="Số tự động">Số tự động</option>
                    <option value="Số sàn">Số sàn</option>
                    <option value="CVT">CVT</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Kiểu dáng</label>
                <select 
                  name="bodyType" 
                  value={formData.bodyType} 
                  onChange={handleInputChange}
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Coupe">Coupe</option>
                  <option value="Convertible">Convertible</option>
                  <option value="Pickup">Pickup</option>
                  <option value="Van">Van</option>
                </select>
              </div>
            </div>

            {/* Giá bán */}
            <div className="form-section">
              <h2>Giá Bán</h2>
              
              <div className="price-estimate">
                {showPriceEstimate && estimatedPrice > 0 && (
                  <div className="estimate-card">
                    <h3>💰 Giá ước tính</h3>
                    <div className="estimate-price">{formatPrice(estimatedPrice)}</div>
                    <p>Dựa trên thông tin xe của bạn</p>
                  </div>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Giá bán mong muốn *</label>
                  <input 
                    type="number" 
                    name="price" 
                    value={formData.price} 
                    onChange={handleInputChange}
                    placeholder="Nhập giá bán (VNĐ)"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Địa điểm bán *</label>
                  <input 
                    type="text" 
                    name="location" 
                    value={formData.location} 
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Hà Nội, TP.HCM..."
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input 
                    type="checkbox" 
                    name="negotiable" 
                    checked={formData.negotiable} 
                    onChange={handleInputChange}
                  />
                  <span>Có thể thương lượng giá</span>
                </label>
              </div>
            </div>

            {/* Hình ảnh */}
            <div className="form-section">
              <h2>Hình Ảnh Xe</h2>
              <p>Upload tối đa 10 ảnh (JPG, PNG, tối đa 5MB mỗi ảnh)</p>
              
              <div className="image-upload">
                <input 
                  type="file" 
                  multiple 
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="file-input"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="upload-btn">
                  📷 Chọn ảnh xe
                </label>
              </div>

              {formData.images.length > 0 && (
                <div className="image-preview">
                  {formData.images.map((image, index) => (
                    <div key={index} className="preview-item">
                      <img 
                        src={URL.createObjectURL(image)} 
                        alt={`Preview ${index + 1}`}
                      />
                      <button 
                        type="button" 
                        onClick={() => removeImage(index)}
                        className="remove-btn"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mô tả */}
            <div className="form-section">
              <h2>Mô Tả Chi Tiết</h2>
              <textarea 
                name="description" 
                value={formData.description} 
                onChange={handleInputChange}
                placeholder="Mô tả chi tiết về xe, lịch sử sử dụng, ưu điểm..."
                rows="5"
              />
            </div>

            {/* Thông tin liên hệ */}
            <div className="form-section">
              <h2>Thông Tin Liên Hệ</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Họ và tên *</label>
                  <input 
                    type="text" 
                    name="sellerName" 
                    value={formData.sellerName} 
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Số điện thoại *</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleInputChange}
                    placeholder="0123456789"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange}
                  placeholder="email@example.com"
                />
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Đang gửi...' : 'Đăng Tin Bán Xe'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SellMyCar;
