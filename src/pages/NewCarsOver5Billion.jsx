import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsOver5Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={5000000000}
      maxPrice={10000000000}
      title="Xe Mới Trên 5 Tỷ"
      description="Tìm kiếm xe mới cao cấp với giá trên 5 tỷ VND"
    />
  );
};

export default NewCarsOver5Billion;
