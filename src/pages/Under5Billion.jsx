import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under5Billion = () => {
  return (
    <PriceRangePage
      minPrice={3000000000}
      maxPrice={5000000000}
      title="Xe Cũ Từ 3-5 Tỷ"
      description="Tìm kiếm xe cũ chất lượng với giá từ 3 tỷ đến dưới 5 tỷ VND"
    />
  );
};

export default Under5Billion;
