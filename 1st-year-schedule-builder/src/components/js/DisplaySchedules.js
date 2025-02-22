import React from "react";

// css
import "../css/DisplaySchedules.css";

// main page code
const DisplaySchedules = () => {
  return (
    <div className="mainDiv">
      <div className="selectStudentDiv">
        <h3>
          Select a student number from the dropdown to retrieve their course
          schedule:
        </h3>
        <div className="dropdown">
          <button className="dropbtn">Student Number</button>
          <div className="dropdown-content">
            <a href="#">000000001</a>
            <a href="#">000000002</a>
            <a href="#">000000003</a>
          </div>
        </div>
      </div>
      <div className="scheduleContainer">
        <h1>Schedule</h1>
        <table>
          <thead>
            <tr>
              <th>Day/Time</th>
              <th>08:35-9:55</th>
              <th>10:05-11:25</th>
              <th>11:35-12:55</th>
              <th>13:05-14:25</th>
              <th>14:25-15:55</th>
              <th>16:05-17:25</th>
              <th>17:35-18:55</th>
              <th>19:05-20:25</th>
              <th>20:35-21:55</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="highlight">
                <b>Monday</b>
              </td>
              <td>
                ECOR 1000-A <br /> SA 402
              </td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>
                ECOR 1003-A <br /> SA 402
              </td>
            </tr>
            <tr>
              <td className="highlight">
                <b>Tuesday</b>
              </td>
              <td>
                ECOR 1000-A <br /> SA 402
              </td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>
                ECOR 1003-A <br /> SA 402
              </td>
            </tr>
            <tr>
              <td className="highlight">
                <b>Wednesday</b>
              </td>
              <td>
                ECOR 1000-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td>
                ECOR 1003-A <br /> SA 402
              </td>
            </tr>
            <tr>
              <td className="highlight">
                <b>Thursday</b>
              </td>
              <td>
                ECOR 1000-A <br /> SA 402
              </td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>
              <td></td>
              <td>
                ECOR 1003-A <br /> SA 402
              </td>
            </tr>
            <tr>
              <td className="highlight">
                <b>Friday</b>
              </td>
              <td>
                ECOR 1000-A <br /> SA 402
              </td>
              <td></td>
              <td></td>
              <td>
                ECOR 1001-A <br /> SA 402
              </td>{" "}
              <td></td>
              <td></td>
              <td></td>
              <td>
                ECOR 1003-A <br /> SA 402
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="exportScheduleButtonsDiv"></div>
    </div>
  );
};

// exporting page to be imported into App.js
export default DisplaySchedules;
