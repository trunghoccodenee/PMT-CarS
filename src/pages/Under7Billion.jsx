import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under7Billion = () => {
  return (
    <PriceRangePage
      minPrice={5000000000}
      maxPrice={7000000000}
      title="Xe Cũ Từ 5-7 Tỷ"
      description="Tìm kiếm xe cũ chất lượng với giá từ 5 tỷ đến dưới 7 tỷ VND"
    />
  );
};

export default Under7Billion;
