import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder800Million = () => {
  return (
    <NewCarPriceRangePage
      minPrice={500000000}
      maxPrice={800000000}
      title="Xe Mới Từ 500-800 Triệu"
      description="Tìm kiếm xe mới chất lượng với giá từ 500 triệu đến dưới 800 triệu VND"
    />
  );
};

export default NewCarsUnder800Million;
