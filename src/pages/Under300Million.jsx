import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under300Million = () => {
  return (
    <PriceRangePage
      minPrice={200000000}
      maxPrice={300000000}
      title="Xe Cũ Từ 200-300 Triệu"
      description="Tìm kiếm xe cũ chất lượng với giá từ 200 triệu đến dưới 300 triệu VND"
    />
  );
};

export default Under300Million;
