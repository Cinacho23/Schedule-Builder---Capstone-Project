import React, { useEffect, useState, useCallback } from "react";
import "../css/DisplaySchedules.css";

const renderCell = (cell) => {
  if (cell && typeof cell === "object"){
    if(cell.id) return cell.id;
    if(cell.start && cell.end) return `${cell.start}-${cell.end}`;
    return JSON.stringify(cell);
  }
  return cell;
}

const convertTimeToMinutes = (timeStr) => {
  const [hourStr, minuteStr] = timeStr.split(":");
  return parseInt(hourStr, 10) * 60 + parseInt(minuteStr, 10);
};

const convertTimeSlotToMinutes = (timeSlot) => {
  const [time, period] = timeSlot.split(" ");
  const [hourStr, minuteStr] = time.split(":");
  let hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);
  if(period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
}

// main page code
const DisplaySchedules = () => {
  // Generate time slots from 8 AM to 10 PM
  const timeSlots = Array.from({ length: 15 }, (_, i) => {
    const hour = i + 8;
    const displayHour = hour > 12 ? hour - 12 : hour;
    const amPm = hour >= 12 ? "PM" : "AM";
    return `${displayHour}:00 ${amPm}`;
  });

  const [schedule, setSchedule] = useState(
    timeSlots.map((time) => ({
      time,
      Monday: "",
      Tuesday: "",
      Wednesday: "",
      Thursday: "",
      Friday: "",
    }))
  );

  const [programs, setPrograms] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [blocksData, setBlocksData] = useState({});
  const [selectedBlock, setSelectedBlock] = useState("");
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState("");

  const buildTimetable = useCallback(
  (sections) => {
    const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const timetable = timeSlots.map((timeSlot) => {
      const row = { time: timeSlot };
      const slotMinutes = convertTimeSlotToMinutes(timeSlot);
      weekdays.forEach((day) => {
        const sectionForDay = sections.find((section) => {
          if(
            !section.time ||
            !section.time.start ||
            !section.time.end ||
            !section.time.days ||
            !Array.isArray(section.time.days)
          )
            return false;
          if(!section.time.days.includes(day)) return false;
          const start = convertTimeToMinutes(section.time.start);
          const end = convertTimeToMinutes(section.time.end);
          return slotMinutes >= start && slotMinutes < end;
        });
        row[day] = sectionForDay ? sectionForDay : "";
      });
      return row;
    });
    return timetable;
  }, [timeSlots]);

  useEffect(() => {
    fetch("http://localhost:3001/api/programs")
      .then((res) => res.json())
      .then((data) => {
        setPrograms(data.programs || []);
        if(data.programs && data.programs.length > 0){
          setSelectedProgram(data.programs[0]);
        }
      })
      .catch((err) => console.error("Error fetching programs:", err));
  }, []);

  useEffect(() => {
    if(selectedProgram) {
      fetch(`http://localhost:3001/api/blocks?program=${encodeURIComponent(selectedProgram)}`)
        .then((res) => res.json())
        .then((data) => {
          const blocksObj = data.blocks && typeof data.blocks === "object" ? data.blocks : {};
          setBlocksData(blocksObj);
          const seasonOptions = Object.keys(blocksObj);
          if(seasonOptions.length > 0){
            setSelectedBlock(seasonOptions[0]);
          }
        })
        .catch((err) => console.error("Error fetching blocks:", err));
    }
  }, [selectedProgram]);
  
  useEffect(() => {
    if(selectedBlock && blocksData[selectedBlock]){
      const variantsForSeason = Array.isArray(blocksData[selectedBlock])
        ? blocksData[selectedBlock]
        : [];
      setVariants(variantsForSeason);
      if(variantsForSeason.length > 0) {
        setSelectedVariant(variantsForSeason[0]);
      }
    }
  }, [selectedBlock, blocksData]);

  useEffect(() => {
    if(selectedProgram && selectedBlock && selectedVariant){
      const url = `http://localhost:3001/api/schedules?program=${encodeURIComponent(
        selectedProgram
      )}&block=${encodeURIComponent(selectedBlock)}&variant=${encodeURIComponent(
        selectedVariant
      )}`;
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          const sections = data.schedule || [];
          const timetable = buildTimetable(sections);
          setSchedule(timetable);
        })
        .catch((err) => console.error("Error fetching schedule:", err));
    }
  }, [selectedProgram, selectedBlock, selectedVariant]);

  const exportAssignmentsCSV = () => {
    fetch("http://localhost:3001/api/assignments")
      .then((res) => res.json())
      .then((data) => {
        console.log("Assignments fetched:", data);
        const assignments = data.assignments || [];
        const header = ["Student_ID", "Email", "Program", "Fall_Variant", "Winter_Variant"];
        const csvRows = [];
        csvRows.push(header.join(","));
        assignments.forEach((assignment) => {
          const row = [
            assignment.student_id,
            assignment.email,
            assignment.program,
            assignment.fall_variant || "",
            assignment.winter_variant || ""
          ];
          csvRows.push(row.join(","));
        });
        const csvString = csvRows.join("\n");
        const blob = new Blob([csvString], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "assignments.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      })
      .catch((err) => console.error("Error fetching assignments:", err));
  };

  const exportSchedule = () => {
    const jsonSchedule = JSON.stringify(schedule, null, 2);
    const blob = new Blob([jsonSchedule], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "schedule.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="main-div-display-schedules">
      <div>
        <label htmlFor="dropdown1">Select Program:</label>
        <select 
          id="dropdown1"
          value={selectedProgram}
          onChange={(e) => setSelectedProgram(e.target.value)}
        >
          {programs.map((program, index) => (
            <option key={index} value={program}>
              {program}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="dropdown2">Select Block (Season):</label>
        <select 
            id="dropdown2"
            value={selectedBlock}
            onChange={(e) => setSelectedBlock(e.target.value)}
        >
          {Object.keys(blocksData).map((block, index) => (
              <option key={index} value={block}>
                {block}
              </option>
            ))}
        </select>
      </div>

      <div>
        <label htmlFor="dropdown3">Select Variant:</label>
        <select
          id="dropdown3"
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
        >
          {variants.map((v, index) => (
            <option key={index} value={v}>
              Variant {v}
            </option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th>Monday</th>
            <th>Tuesday</th>
            <th>Wednesday</th>
            <th>Thursday</th>
            <th>Friday</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((row, index) => (
            <tr key={index}>
              <td>{row.time}</td>
              <td>{renderCell(row.Monday)}</td>
              <td>{renderCell(row.Tuesday)}</td>
              <td>{renderCell(row.Wednesday)}</td>
              <td>{renderCell(row.Thursday)}</td>
              <td>{renderCell(row.Friday)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={exportSchedule}>Export Schedule</button>
      <button onClick={exportAssignmentsCSV}>Export Assignments CSV</button>
    </div>
  );
};

// exporting page to be imported into App.js
export default DisplaySchedules;