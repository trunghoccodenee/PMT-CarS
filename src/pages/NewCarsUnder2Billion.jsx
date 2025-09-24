import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder2Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={1500000000}
      maxPrice={2000000000}
      title="Xe Mới Từ 1.5-2 Tỷ"
      description="Tìm kiếm xe mới chất lượng với giá từ 1.5 tỷ đến dưới 2 tỷ VND"
    />
  );
};

export default NewCarsUnder2Billion;
