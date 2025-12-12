import React from 'react'
import { useState } from "react";
import Navbar from "./components/Navbar";
import LoginPanel from "./components/LogIn";
import HeroSection from "./components/HeroSection";
import FoodScroller from './components/FoodScroller';
import InstamartCategorySlider from './components/InstamartCategorySlider';
import RestaurantSlider from './components/RestaurantSlider';
import SwiggyAppBanner from './components/SwiggyAppBanner';
import CitiesGrid from './components/CitiesGrid';
import Footer from './components/Footer';


const App = () => {
    const [showLogin, setShowLogin] = useState(false);
  return (
    <div>
      <Navbar openSignInModal={() => setShowLogin(true)} />
      <LoginPanel open={showLogin} onClose={() => setShowLogin(false)} />
      <HeroSection/>
      <FoodScroller/>
      <InstamartCategorySlider/>
      <RestaurantSlider/>
      <SwiggyAppBanner/>
      <CitiesGrid/>
      <Footer/>
    </div>
  )
}

export default App