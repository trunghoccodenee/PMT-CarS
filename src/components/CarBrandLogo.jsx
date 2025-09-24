import React, { useState } from 'react';
import { getCarBrandLogo } from '../data/carLogos';
import './CarBrandLogo.css';

const CarBrandLogo = ({ brandName, size = 'medium' }) => {
  const [imageError, setImageError] = useState(false);
  const brandInfo = getCarBrandLogo(brandName);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className={`car-brand-logo ${size}`}>
      {brandInfo.logo && !imageError ? (
        <img
          src={brandInfo.logo}
          alt={`${brandName} logo`}
          className="brand-logo-image"
          onError={handleImageError}
        />
      ) : brandInfo.svg ? (
        <div 
          className="brand-svg"
          dangerouslySetInnerHTML={{ __html: brandInfo.svg }}
        />
      ) : (
        <div 
          className="brand-logo-fallback"
          style={{ backgroundColor: brandInfo.color }}
        >
          {brandInfo.fallback}
        </div>
      )}
    </div>
  );
};

export default CarBrandLogo;
