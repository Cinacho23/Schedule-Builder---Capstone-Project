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

  // student list table data,headers and csv file upload
  const [studentTableData, setStudentTableData] = useState([]);
  const [studentHeader, setStudentHeaders] = useState([]);
  const handleStudentFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      parseStudentCSV(text);
    };
    reader.readAsText(file);
  };

  const parseStudentCSV = (csvText) => {
    const rows = csvText.split("\n").map((row) => row.split(","));
    if (rows.length > 1) {
      setStudentHeaders(rows[0]); // First row as headers
      setStudentTableData(rows.slice(1)); // Remaining rows as data
    }
  };

  // course list table data,headers and csv file upload
  const [courseTableData, setCourseTableData] = useState([]);
  const [courseHeader, setCourseHeaders] = useState([]);
  const handleCourseFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      parseCourseCSV(text);
    };
    reader.readAsText(file);
  };

  const parseCourseCSV = (csvText) => {
    const rows = csvText.split("\n").map((row) => row.split(","));
    if (rows.length > 1) {
      setCourseHeaders(rows[0]); // First row as headers
      setCourseTableData(rows.slice(1)); // Remaining rows as data
    }
  };

  return (
    <div class="mainDiv">
      <div className="import-csv-student-info">
        <h3>
          Upload a list of students enrolled in Bachelor of Engineering programs
        </h3>
        <h5>Current accepted file formats: .csv</h5>
        <input
          type="file"
          accept=".csv"
          onChange={handleStudentFileUpload}
          className="file-input"
        />
        {studentTableData.length > 0 && (
          <table className="csv-table">
            <thead>
              <tr>
                {studentHeader.map((header, index) => (
                  <th key={index}>{header.trim()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {studentTableData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell.trim()}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="import-csv-course-info">
        <h3>
          Upload a list of courses offered in Bachelor of Engineering programs
        </h3>
        <h5>Current accepted file formats: .csv</h5>
        <input
          type="file"
          accept=".csv"
          onChange={handleCourseFileUpload}
          className="file-input"
        />
        {courseTableData.length > 0 && (
          <table className="csv-table">
            <thead>
              <tr>
                {courseHeader.map((header, index) => (
                  <th key={index}>{header.trim()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courseTableData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell.trim()}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div class="buttonDiv">
          <button
            className="generateScheduleButton"
            onClick={goToDisplaySchedulesPage}
          >
            Build Schedules
          </button>
        </div>
      </div>
    </div>
  );
};

// exporting page to be imported into App.js
export default HomePage;
