import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under3Billion = () => {
  return (
    <PriceRangePage
      minPrice={2000000000}
      maxPrice={3000000000}
      title="Xe Cũ Từ 2-3 Tỷ"
      description="Tìm kiếm xe cũ chất lượng với giá từ 2 tỷ đến dưới 3 tỷ VND"
    />
  );
};

export default Under3Billion;
