import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder1_5Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={1000000000}
      maxPrice={1500000000}
      title="Xe Mới Từ 1-1.5 Tỷ"
      description="Tìm kiếm xe mới chất lượng với giá từ 1 tỷ đến dưới 1.5 tỷ VND"
    />
  );
};

export default NewCarsUnder1_5Billion;
