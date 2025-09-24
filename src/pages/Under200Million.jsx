import React from 'react';
import PriceRangePage from '../components/PriceRangePage';

const Under200Million = () => {
  return (
    <PriceRangePage
      minPrice={0}
      maxPrice={200000000}
      title="Xe Cũ Dưới 200 Triệu"
      description="Tìm kiếm xe cũ chất lượng với giá dưới 200 triệu VND"
    />
  );
};

export default Under200Million;
