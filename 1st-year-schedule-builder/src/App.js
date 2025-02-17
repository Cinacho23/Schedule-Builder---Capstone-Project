import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/js/Home";
import ImportCSV from "./components/js/ImportCSV";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ImportCSV" element={<ImportCSV />} />
      </Routes>
    </Router>
  );
}

export default App;
