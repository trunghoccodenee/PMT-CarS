import React from 'react';
import { Link } from 'react-router-dom';
import './CarCategories.css';

const CarCategories = () => {
  const categories = [
    { name: 'Sedan', icon: '🚗✨', image: '/image/sedans/sedan1.jpg', showIcon: false, slug: 'sedan' },
    { name: 'Xe Tải', icon: '🚛💪', image: '/image/trucks/truck1.jpg', showIcon: false, slug: 'xe-tai' },
    { name: 'SUV/Crossover', icon: '🚙🏔️', image: '/image/suvs/suv1.jpg', showIcon: false, slug: 'suv-crossover' },
    { name: 'Coupe', icon: '🏎️💨', image: '/image/coupes/coupe1.jpg', showIcon: false, slug: 'coupe' },
    { name: 'Hatchback', icon: '🚐🎯', image: '/image/hatchbacks/hatchback1.jpg', showIcon: false, slug: 'hatchback' },
    { name: 'Van/Xe Gia Đình', icon: '🚐👨‍👩‍👧‍👦', image: '/image/van-minivans/van1.jpg', showIcon: false, slug: 'van-xe-gia-dinh' },
    { name: 'Xe Mui Trần', icon: '🚗☀️', image: '/image/convertibles/convertible1.jpg', showIcon: false, slug: 'xe-mui-tran' },
    { name: 'Wagon', icon: '🚗📦', image: '/image/wagons/wagon1.jpg', showIcon: false, slug: 'wagon' },
    { name: 'AWD/4WD', icon: '🏔️⚡', image: '/image/awd-4wds/awd1.jpg', showIcon: true, slug: 'awd-4wd' },
    { name: 'Xe Hybrid', icon: '🌿🔋', image: '/image/hybrids/hybrid1.jpg', showIcon: true, slug: 'xe-hybrid' },
    { name: 'Xe Điện', icon: '⚡🔌', image: '/image/electrics/electric1.jpg', showIcon: true, slug: 'xe-dien' },
    { name: 'Xe Thương Mại', icon: '🔧💼', image: '/image/commercial/commercial1.jpg', showIcon: true, slug: 'xe-thuong-mai' }
  ];

  return (
    <section className="car-categories">
      <div className="categories-container">
        <h2 className="section-title">Mua Xe Theo Phong Cách</h2>
        
        <div className="categories-grid">
          {categories.map((category, index) => (
            <Link key={index} to={`/category/${category.slug}`} className="category-card">
              <div className="category-image">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="car-image"
                />
                {category.showIcon && (
                  <div className="category-icon">
                    <span>{category.icon}</span>
                  </div>
                )}
              </div>
              
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarCategories;
