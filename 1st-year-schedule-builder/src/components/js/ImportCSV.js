import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse"; // CSV parser library

// css
import "../css/ImportCSV.css";

const ImportCSV = () => {
  const [studentData, setStudentData] = useState(null);
  const [courseData, setCourseData] = useState(null);
  const navigate = useNavigate();

  const handleStudentFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Read student file
    const reader = new FileReader();
    reader.onload = ({ target }) => {
      const parsed = Papa.parse(target.result, { header: true });
      setStudentData(parsed.data); // Store raw CSV text
    };
    reader.readAsText(file);
  };

  const handleCourseFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ({ target }) => {
      const parsed = Papa.parse(target.result, { header: true });
      setCourseData(parsed.data);
    };
    reader.readAsText(file);
  };

  const handleGenerateSchedules = async (event) => {
    event.preventDefault();
    if (!studentData || !courseData) {
      alert("Please upload both student and course files.");
      return;
    }
    try{
      const response = await fetch("http://localhost:3001/api/generate-schedules", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ students: studentData, courses: courseData }),
      });
      const result = await response.json();
      console.log(result);
      navigate("/DisplaySchedules");
    } catch (err) {
      console.error(err);
      alert("Error uploading CSV data. Check console for details.");
    }
  };

  const handleReset = async() => {
    try{
      const response = await fetch("http://localhost:3001/api/reset", { method: "POST" });
      const result = await response.json();
      alert(result.message);
    } catch (err){
      console.error("Error resetting database:", err);
      alert("Error resetting database. Check console for details.");
    }
  };

  return (
    <div className="main-div-import-csv">
      <div className="step-1-import-students">
        <h1>Step 1</h1>
        <h3>Please import the Student Roster</h3>
        <input type="file" accept=".csv" onChange={handleStudentFileChange} />
      </div>
      <div className="step-2-import-courses">
        <h1>Step 2</h1>
        <h3>Please import the Master Course List</h3>
        <input type="file" accept=".csv" onChange={handleCourseFileChange} />
      </div>
      <div className="generate-course-schedule-button-div">
        <button
          className="generate-course-schedule-button"
          onClick={handleGenerateSchedules}
        >
          Generate Course Schedules
        </button>
        <br />
        <button className="reset-button" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ImportCSV;
