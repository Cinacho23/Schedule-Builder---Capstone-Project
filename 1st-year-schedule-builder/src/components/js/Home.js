import React from "react";
import { useNavigate } from "react-router-dom";

// CSS
import "../css/Home.css";

// Images
import CULogo from "../images/Carleton_Logo.jpg";
import ImagePlaceholder from "../images/Image_Placeholder.png";

// Main page code
function Home() {
  const navigate = useNavigate();

  const goToImportCSVPage = () => {
    navigate("/ImportCSV");
  };

  return (
    <div className="mainDiv">
      <div className="left_half_page"></div>
      <div className="right_half_page">
        <div className="CarletonLogoDiv">
          <img
            src={ImagePlaceholder} // Later, replace with `CULogo`
            alt="Carleton University Logo - Placeholder for now"
          />
        </div>
        <h1>Carleton University Course Schedule Generator</h1>
        <h3>For Bachelor of Engineering Programs</h3>
        <h5>v1.0.0</h5>
        <button className="enterButton" onClick={goToImportCSVPage}>
          Enter
        </button>
      </div>
    </div>
  );
}

// Exporting page to be imported into App.js
export default Home;
