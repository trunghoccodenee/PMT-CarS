import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import UsedCars from './pages/UsedCars';
import NewCars from './pages/NewCars';
import Under200Million from './pages/Under200Million';
import Under300Million from './pages/Under300Million';
import Under500Million from './pages/Under500Million';
import Under800Million from './pages/Under800Million';
import Under1Billion from './pages/Under1Billion';
import Under2Billion from './pages/Under2Billion';
import Under3Billion from './pages/Under3Billion';
import Under5Billion from './pages/Under5Billion';
import Under7Billion from './pages/Under7Billion';
import NewCarsUnder500Million from './pages/NewCarsUnder500Million';
import NewCarsUnder800Million from './pages/NewCarsUnder800Million';
import NewCarsUnder1Billion from './pages/NewCarsUnder1Billion';
import NewCarsUnder1_5Billion from './pages/NewCarsUnder1_5Billion';
import NewCarsUnder2Billion from './pages/NewCarsUnder2Billion';
import NewCarsUnder3Billion from './pages/NewCarsUnder3Billion';
import NewCarsUnder5Billion from './pages/NewCarsUnder5Billion';
import NewCarsOver5Billion from './pages/NewCarsOver5Billion';
import CarDetailPage from './components/CarDetailPage';
import CategoryCarsPage from './components/CategoryCarsPage';
import SellMyCar from './pages/SellMyCar';
import SellerDashboard from './pages/SellerDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Header />
          <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/used-cars" element={<UsedCars />} />
                  <Route path="/new-cars" element={<NewCars />} />
                  <Route path="/under-200-million" element={<Under200Million />} />
                  <Route path="/under-300-million" element={<Under300Million />} />
                  <Route path="/under-500-million" element={<Under500Million />} />
                  <Route path="/under-800-million" element={<Under800Million />} />
                  <Route path="/under-1-billion" element={<Under1Billion />} />
                  <Route path="/under-2-billion" element={<Under2Billion />} />
                  <Route path="/under-3-billion" element={<Under3Billion />} />
                  <Route path="/under-5-billion" element={<Under5Billion />} />
                  <Route path="/under-7-billion" element={<Under7Billion />} />
                  <Route path="/new-cars-under-500-million" element={<NewCarsUnder500Million />} />
                  <Route path="/new-cars-under-800-million" element={<NewCarsUnder800Million />} />
                  <Route path="/new-cars-under-1-billion" element={<NewCarsUnder1Billion />} />
                  <Route path="/new-cars-under-1-5-billion" element={<NewCarsUnder1_5Billion />} />
                  <Route path="/new-cars-under-2-billion" element={<NewCarsUnder2Billion />} />
                  <Route path="/new-cars-under-3-billion" element={<NewCarsUnder3Billion />} />
                  <Route path="/new-cars-under-5-billion" element={<NewCarsUnder5Billion />} />
                  <Route path="/new-cars-over-5-billion" element={<NewCarsOver5Billion />} />
                  <Route path="/car-detail/:carId/:type" element={<CarDetailPage />} />
                  <Route path="/category/:categoryName" element={<CategoryCarsPage />} />
                  <Route path="/sell-my-car" element={<SellMyCar />} />
                  <Route path="/seller-dashboard" element={<SellerDashboard />} />
                </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;