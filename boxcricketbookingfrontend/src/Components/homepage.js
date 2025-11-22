import React from "react";
import "./styles.css";
import Navbar from "./navbar";
import Footer from './footer';
import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";

const Homepage = () => {
  const navigate = useNavigate(); // Hook for navigation

  // Function to handle booking button click
  const handleBooking = (groundType) => {
    window.scrollTo(0, 0); // Scroll to top before navigation
    navigate(`/booking?ground=${encodeURIComponent(groundType)}`);
  };
  
  return (
    <div className="homepage-container">
      {/* Video Section */}
      <div className="video-container">
        <video className="background-video" src="/cricket-background.mp4" autoPlay loop muted />
        <div className="overlay"></div>

        {/* Naviagtion Bar */}
        <Navbar className="navbar-homepage" />
        
        {/* Main Heading */}
        <div className="main-heading">
          <h1>Play. Fun. Enjoy.</h1>
          <a href="#info-section"><button className="explore-button">Explore</button></a>
        </div>
      </div>

      {/* Info Section */}
      <div className="info-section" id="info-section">
        <h2>Book and Enjoy</h2>
        <div className="cards-container">
            <div class="card">
              <p id="open-box-img">
                <span>Kings Land Box Cricket <br/> 3 - 60 feet by 100 feet (60x100) grounds <br/> 1200₹ / hour <br/> 
                  <button className="cta" onClick={() => handleBooking("King-Sized")}>
                    <span class="hover-underline-animation"> Book now </span>
                    <svg id="arrow-horizontal" xmlns="http://www.w3.org/2000/svg" width="30" height="10" viewBox="0 0 46 16">
                      <path id="Path_10" data-name="Path 10" d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z" transform="translate(30)" fill="white"/>
                    </svg>
                  </button>
                </span>
              </p>
              <p id="pickleball-img">
                <span>Pickle Ball Court <br/> 6 - Pickleball courts <br/> 400₹/hr <br/>
                  <button className="cta" onClick={() => handleBooking("Pickleball")}>
                    <span class="hover-underline-animation"> Book now </span>
                    <svg id="arrow-horizontal" xmlns="http://www.w3.org/2000/svg" width="30" height="10" viewBox="0 0 46 16">
                      <path id="Path_10" data-name="Path 10" d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z" transform="translate(30)" fill="white"/>
                    </svg>
                  </button></span>
              </p>
              <p id="dome-box-img">
                <span>Dome Box Cricket <br/> 2 - 60 feet by 80 feet (60x100) grounds <br/> 1500₹/hr <br/> 
                  <button className="cta" onClick={() => handleBooking("Dome")}>
                    <span class="hover-underline-animation"> Book now </span>
                    <svg id="arrow-horizontal" xmlns="http://www.w3.org/2000/svg" width="30" height="10" viewBox="0 0 46 16">
                      <path id="Path_10" data-name="Path 10" d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z" transform="translate(30)" fill="white"/>
                    </svg>
                  </button>
                </span>
              </p>
            </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Homepage;