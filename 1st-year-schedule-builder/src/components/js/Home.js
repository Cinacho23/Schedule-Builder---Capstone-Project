import React from "react";
import { useNavigate } from "react-router-dom";

// CSS
import "../css/Home.css";

// Main page code
function Home() {
  const navigate = useNavigate();

  const goToImportCSVPage = () => {
    navigate("/ImportCSV");
  };

  return (
    <div class="main-div-home">
      <div class="left-sub-div"></div>
      <div class="right-sub-div">
        <h1>First Year B.Eng Schedule Generator</h1>
        <h3>Carleton University</h3>
        <h5>v1.0.0</h5>
        {/* Button is sourced from https://uiverse.io/reshades/dull-snake-38 */}
        <button class="enter-button" onClick={goToImportCSVPage}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
            class="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
            ></path>
          </svg>
          <div class="text">Enter</div>
        </button>{" "}
      </div>
    </div>
  );
}

// Exporting page to be imported into App.js
export default Home;
