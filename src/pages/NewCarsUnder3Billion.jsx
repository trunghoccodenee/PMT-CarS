import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder3Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={2000000000}
      maxPrice={3000000000}
      title="Xe Mới Từ 2-3 Tỷ"
      description="Tìm kiếm xe mới chất lượng với giá từ 2 tỷ đến dưới 3 tỷ VND"
    />
  );
};

export default NewCarsUnder3Billion;
