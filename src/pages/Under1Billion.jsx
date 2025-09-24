import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under1Billion = () => {
  return (
    <PriceRangePage
      minPrice={800000000}
      maxPrice={1000000000}
      title="Xe Cũ Từ 800 Triệu - 1 Tỷ"
      description="Tìm kiếm xe cũ chất lượng với giá từ 800 triệu đến dưới 1 tỷ VND"
    />
  );
};

export default Under1Billion;
