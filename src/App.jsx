import React from "react";
import NavBar from "./components/NavBar";
import HeroSection from "./sections/HeroSection";
import {  ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./sections/MessageSection";
import FlavorSection from "./sections/FlavorSection";
import NutritionSection from "./sections/NutritionSection";
import BenefitSection from "./sections/BenefitSection";
import TestimonialSection from "./sections/TestimonialSection";
import FooterSection from "./sections/FooterSection";


gsap.registerPlugin(ScrollTrigger);



const App = () => {
  
  return (
    <main>
      <NavBar />
      
      <HeroSection />
      <MessageSection />
      <FlavorSection />
      <NutritionSection/>
      <div>
       <BenefitSection/>
      <TestimonialSection/>
      </div>
      
      <FooterSection/>
    </main>
  );
};

export default App;
