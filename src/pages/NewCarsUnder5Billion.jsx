import React from 'react';
import NewCarPriceRangePage from '../components/NewCarPriceRangePage';

const NewCarsUnder5Billion = () => {
  return (
    <NewCarPriceRangePage
      minPrice={3000000000}
      maxPrice={5000000000}
      title="Xe Mới Từ 3-5 Tỷ"
      description="Tìm kiếm xe mới chất lượng với giá từ 3 tỷ đến dưới 5 tỷ VND"
    />
  );
};

export default NewCarsUnder5Billion;
