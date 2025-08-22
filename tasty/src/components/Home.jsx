import React from 'react';
import './Home.css';
import logo from '../assets/logo.png';
import video from '../assets/FOOD SAMPLE.mp4'
const Home = () => {
  return (
    <section className="fullscreen-bg">
      <div className="home-content">
        <img src={logo} alt="Tasty House Logo" className="logos" />
        <p className="hero-subtitle">Fine Dining | Cozy Ambience | Delicious Cuisine</p>

        <div className="video-wrapper">
          <video
            className="home-video"
            src={video}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
