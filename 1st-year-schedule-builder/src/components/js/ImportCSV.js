import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// css
import "../css/ImportCSV.css";

// main page code
const HomePage = () => {
  const navigate = useNavigate();

  const goToDisplaySchedulesPage = () => {
    navigate("/DisplaySchedules");
  };

  return <div></div>;
};

// exporting page to be imported into App.js
export default HomePage;
