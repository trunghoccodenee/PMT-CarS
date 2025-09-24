import React from 'react';
import './CarSpecs.css';

const CarSpecs = ({ specs, isNewCar = false }) => {
  if (!specs) return null;

  const specItems = [
    { label: "Động cơ", value: specs.engine, icon: "🔧" },
    { label: "Công suất", value: specs.power, icon: "⚡" },
    { label: "Hộp số", value: specs.transmission, icon: "⚙️" },
    { label: "Nhiên liệu", value: specs.fuel, icon: "⛽" },
    { label: "Số km", value: specs.mileage, icon: "📏" },
    { label: "Màu sắc", value: specs.color, icon: "🎨" },
    { label: "Số chỗ", value: specs.seats, icon: "👥" },
    { label: "Tiêu thụ", value: specs.fuelConsumption, icon: "📊" },
    { label: "Dẫn động", value: specs.driveType, icon: "🚗" },
    { label: "Kiểu dáng", value: specs.bodyType, icon: "🚙" }
  ];

  // Thêm bảo hành cho xe mới
  if (isNewCar && specs.warranty) {
    specItems.push({ label: "Bảo hành", value: specs.warranty, icon: "🛡️" });
  }

  return (
    <div className="car-specs">
      <h3 className="specs-title">Thông số kỹ thuật</h3>
      <div className="specs-grid">
        {specItems.map((item, index) => (
          <div key={index} className="spec-item">
            <div className="spec-icon">{item.icon}</div>
            <div className="spec-content">
              <span className="spec-label">{item.label}</span>
              <span className="spec-value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarSpecs;
