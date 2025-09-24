import React from 'react';
import UsedCarsPage from '../components/UsedCarsPage';
import CarSearch from '../components/CarSearch';

const UsedCars = () => {
  return (
    <div className="used-cars-page-wrapper">
      <CarSearch type="used" />
      <UsedCarsPage />
    </div>
  );
};

export default UsedCars;
