import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under500Million = () => {
  return (
    <PriceRangePage
      minPrice={300000000}
      maxPrice={500000000}
      title="Xe Cũ Từ 300-500 Triệu"
      description="Tìm kiếm xe cũ chất lượng với giá từ 300 triệu đến dưới 500 triệu VND"
    />
  );
};

export default Under500Million;
