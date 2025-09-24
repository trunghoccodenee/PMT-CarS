import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under2Billion = () => {
  return (
    <PriceRangePage
      minPrice={1000000000}
      maxPrice={2000000000}
      title="Xe Cũ Từ 1-2 Tỷ"
      description="Tìm kiếm xe cũ chất lượng với giá từ 1 tỷ đến dưới 2 tỷ VND"
    />
  );
};

export default Under2Billion;
