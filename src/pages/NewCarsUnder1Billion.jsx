import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder1Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={800000000}
      maxPrice={1000000000}
      title="Xe Mới Từ 800 Triệu - 1 Tỷ"
      description="Tìm kiếm xe mới chất lượng với giá từ 800 triệu đến dưới 1 tỷ VND"
    />
  );
};

export default NewCarsUnder1Billion;
