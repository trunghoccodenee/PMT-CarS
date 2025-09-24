import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under800Million = () => {
  return (
    <PriceRangePage
      minPrice={500000000}
      maxPrice={800000000}
      title="Xe Cũ Từ 500-800 Triệu"
      description="Tìm kiếm xe cũ chất lượng với giá từ 500 triệu đến dưới 800 triệu VND"
    />
  );
};

export default Under800Million;
