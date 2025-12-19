import React from "react";
import BlurText from "./animation/BlurText";
import "./css/LandingPage.css";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

  return (
    <div className="back">
    <div className="l-container">
    <div className="landing">
        <h1 className="land">
          <BlurText
  text=" WELCOME TO TRAVEL HIVE !!!"
  delay={150}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-7xl mb-3"
/></h1>
        <p className="item">
          <BlurText
  text="Your personal travel organizer"
  delay={500}
  animateBy="words"
  direction="top"
  onAnimationComplete={handleAnimationComplete}
  className="text-4xl mb-3"
/>     
          </p>
    </div>
    <div className="intro">
        <p className="intro-item"> Plan trips, manage budgets, and stay on top of every detail with a beautifully simple experience.</p>
    </div>
    <div className="s-l">
      <div className="lo">
        <Link to="/login">Login</Link>
        </div>
        <div className="s">
          <Link to="/signup">Signup</Link>

        </div>
        
    </div>
    </div>
    </div>
  );
};

export default LandingPage;
