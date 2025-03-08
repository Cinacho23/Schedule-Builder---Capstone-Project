import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Papa from "papaparse"; // CSV parser library

// css
import "../css/ImportCSV.css";

const HomePage = () => {
  const [studentData, setStudentData] = useState(null);
  const navigate = useNavigate();

  const handleStudentFileChange = (event) => {
    const studentFile = event.target.files[0];
    if (!studentFile) return;

    // Read student file
    const reader = new FileReader();
    reader.onload = ({ target }) => {
      setStudentData(target.result); // Store raw CSV text
    };
    reader.readAsText(studentFile);
  };

  const handlePreview = (event) => {
    event.preventDefault(); // Prevent form submission from reloading the page

    if (!studentData) {
      alert(
        "Please upload a Student Roster of all Bachelor of Engineering students with First Year Standing"
      );
      return;
    }

    // Parse CSV data using PapaParse
    const parsedData = Papa.parse(studentData, { header: true }).data;
    const tableHtml = generateTableHtml(parsedData);

    // Open a new tab and write the content
    const newTab = window.open();
    newTab.document.write(`
        <html>
            <head>
                <title>CSV Preview</title>
                <style>
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid black; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                </style>
            </head>
            <body>
                <h2>CSV File Preview</h2>
                ${tableHtml}
            </body>
        </html>
    `);
    newTab.document.close();
  };

  const generateTableHtml = (data) => {
    if (!data.length) return "<p>No data found.</p>";

    const headers = Object.keys(data[0]);
    const headerRow = `<tr>${headers
      .map((h) => `<th>${h}</th>`)
      .join("")}</tr>`;
    const bodyRows = data
      .map(
        (row) =>
          `<tr>${headers.map((h) => `<td>${row[h] || ""}</td>`).join("")}</tr>`
      )
      .join("");

    return `<table>${headerRow}${bodyRows}</table>`;
  };

  const goToDisplaySchedulesPage = () => {
    navigate("/DisplaySchedules");
  };

  return (
    <div className="main-div-import-csv">
      <div className="step-1-import-students">
        <h1>Step 1</h1>
        <h3>Please import the Student Roster</h3>
        <h5>
          Students must be registered in a Bachelor of Engineering Program with
          a First Year Standing
        </h5>
        <form>
          <input
            type="file"
            id="csvFileInput"
            accept=".csv"
            onChange={handleStudentFileChange}
          />
          <button className="button" onClick={handlePreview}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
              ></path>
            </svg>
            <div className="text">&nbsp;Preview</div>
          </button>
        </form>
      </div>
      <div className="step-2-import-courses">
        <h1>Step 2</h1>
        <h3>Please import the Master Course List</h3>
        <h5>
          This file must contain a comprehensive and complete list of all course
          offered to First Year B.Eng Students
        </h5>
        <h5>
          It should include all types of courses, including Core and Elective
        </h5>
        <form>
          <input
            type="file"
            id="csvFileInput"
            accept=".csv"
            onChange={handleStudentFileChange}
          />
          <button className="button" onClick={handlePreview}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
              ></path>
            </svg>
            <div className="text">&nbsp;Preview</div>
          </button>
        </form>
      </div>
      <div class="generate-course-schedule-button-div">
        <button
          className="generate-course-schedule-button"
          onClick={goToDisplaySchedulesPage}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
            ></path>
          </svg>
          <div className="text">&nbsp;Generate Course Schedules</div>
        </button>
      </div>
    </div>
  );
};

export default HomePage;
