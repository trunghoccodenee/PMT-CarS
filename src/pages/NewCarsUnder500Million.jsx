import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder500Million = () => {
  return (
    <NewCarPriceRangePage
      minPrice={0}
      maxPrice={500000000}
      title="Xe Mới Dưới 500 Triệu"
      description="Tìm kiếm xe mới chất lượng với giá dưới 500 triệu VND"
    />
  );
};

export default NewCarsUnder500Million;
