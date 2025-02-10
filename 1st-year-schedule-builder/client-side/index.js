import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import FileUpload from "./FileUpload";

const Home = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <h1 className="text-3xl font-bold mb-4">
      Welcome to the Student Scheduler
    </h1>
    <Link to="/upload">
      <button className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition">
        Upload CSV Files
      </button>
    </Link>
  </div>
);

const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/upload" element={<FileUpload />} />
    </Routes>
  </Router>
);

ReactDOM.render(<App />, document.getElementById("root"));
