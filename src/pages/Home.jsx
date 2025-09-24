import React from 'react';
import Hero from '../components/Hero';
import CarCategories from '../components/CarCategories';
import FeatureCards from '../components/FeatureCards';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <CarCategories />
      <FeatureCards />
    </div>
  );
};

export default Home;
