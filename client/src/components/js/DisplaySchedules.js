import React, { useEffect, useState, useCallback } from "react";
import "../css/DisplaySchedules.css";

const renderCell = (cell) => {
  if (cell && typeof cell === "object") {
    if (cell.id) return cell.id;
    if (cell.start && cell.end) return `${cell.start}-${cell.end}`;
    return JSON.stringify(cell);
  }
  return cell;
};

const convertTimeToMinutes = (timeStr) => {
  const [hourStr, minuteStr] = timeStr.split(":");
  return parseInt(hourStr, 10) * 60 + parseInt(minuteStr, 10);
};

const convertTimeSlotToMinutes = (timeSlot) => {
  const [time, period] = timeSlot.split(" ");
  const [hourStr, minuteStr] = time.split(":");
  let hour = parseInt(hourStr, 10);
  const minute = parseInt(minuteStr, 10);
  if (period === "PM" && hour !== 12) hour += 12;
  if (period === "AM" && hour === 12) hour = 0;
  return hour * 60 + minute;
};

// main page code
const DisplaySchedules = () => {
  // Generate time slots from 8:35 AM to 9:55 PM
  const timeSlots = Array.from({ length: 9 }, (_, i) => {
    const startHour = 8;
    const startMinute = 35;
    const classDuration = 80;
    const breakBetweenClassesDuration = 10;

    let startTotalMinutes =
      startHour * 60 +
      startMinute +
      i * (classDuration + breakBetweenClassesDuration);
    let endTotalMinutes = startTotalMinutes + classDuration;

    let startHourFormatted = Math.floor(startTotalMinutes / 60);
    let startMinuteFormatted = startTotalMinutes % 60;
    let endHourFormatted = Math.floor(endTotalMinutes / 60);
    let endMinuteFormatted = endTotalMinutes % 60;

    let startAmPm = startHourFormatted >= 12 ? "PM" : "AM";
    let endAmPm = endHourFormatted >= 12 ? "PM" : "AM";

    let displayStartHour =
      startHourFormatted > 12 ? startHourFormatted - 12 : startHourFormatted;
    let displayEndHour =
      endHourFormatted > 12 ? endHourFormatted - 12 : endHourFormatted;

    return `${displayStartHour}:${startMinuteFormatted
      .toString()
      .padStart(2, "0")} ${startAmPm} - ${displayEndHour}:${endMinuteFormatted
      .toString()
      .padStart(2, "0")} ${endAmPm}`;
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
            if (
              !section.time ||
              !section.time.start ||
              !section.time.end ||
              !section.time.days ||
              !Array.isArray(section.time.days)
            )
              return false;
            if (!section.time.days.includes(day)) return false;
            const start = convertTimeToMinutes(section.time.start);
            const end = convertTimeToMinutes(section.time.end);
            return slotMinutes >= start && slotMinutes < end;
          });
          row[day] = sectionForDay ? sectionForDay : "";
        });
        return row;
      });
      return timetable;
    },
    [timeSlots]
  );

  useEffect(() => {
    fetch("http://localhost:3001/api/programs")
      .then((res) => res.json())
      .then((data) => {
        setPrograms(data.programs || []);
        if (data.programs && data.programs.length > 0) {
          setSelectedProgram(data.programs[0]);
        }
      })
      .catch((err) => console.error("Error fetching programs:", err));
  }, []);

  useEffect(() => {
    if (selectedProgram) {
      fetch(
        `http://localhost:3001/api/blocks?program=${encodeURIComponent(
          selectedProgram
        )}`
      )
        .then((res) => res.json())
        .then((data) => {
          const blocksObj =
            data.blocks && typeof data.blocks === "object" ? data.blocks : {};
          setBlocksData(blocksObj);
          const seasonOptions = Object.keys(blocksObj);
          if (seasonOptions.length > 0) {
            setSelectedBlock(seasonOptions[0]);
          }
        })
        .catch((err) => console.error("Error fetching blocks:", err));
    }
  }, [selectedProgram]);

  useEffect(() => {
    if (selectedBlock && blocksData[selectedBlock]) {
      const variantsForSeason = Array.isArray(blocksData[selectedBlock])
        ? blocksData[selectedBlock]
        : [];
      setVariants(variantsForSeason);
      if (variantsForSeason.length > 0) {
        setSelectedVariant(variantsForSeason[0]);
      }
    }
  }, [selectedBlock, blocksData]);

  useEffect(() => {
    if (selectedProgram && selectedBlock && selectedVariant) {
      const url = `http://localhost:3001/api/schedules?program=${encodeURIComponent(
        selectedProgram
      )}&block=${encodeURIComponent(
        selectedBlock
      )}&variant=${encodeURIComponent(selectedVariant)}`;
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
        const header = [
          "Student_ID",
          "Email",
          "Program",
          "Fall_Variant",
          "Winter_Variant",
        ];
        const csvRows = [];
        csvRows.push(header.join(","));
        assignments.forEach((assignment) => {
          const row = [
            assignment.student_id,
            assignment.email,
            assignment.program,
            assignment.fall_variant || "",
            assignment.winter_variant || "",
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

  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="main-div-display-schedules">
      <div class="schedule-setting-div">
        <div class="dropdown-container-div">
          <div className="dropdown-container">
            <label htmlFor="program_dropdown" className="dropdown-label">
              Select Program:
            </label>
            <select
              id="program_dropdown"
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="dropdown-select"
            >
              {programs.map((program, index) => (
                <option key={index} value={program}>
                  {program}
                </option>
              ))}
            </select>
          </div>
          <div className="dropdown-container">
            <label htmlFor="block_container" className="dropdown-label">
              Select Block (Season):
            </label>
            <select
              id="block_container"
              value={selectedBlock}
              onChange={(e) => setSelectedBlock(e.target.value)}
              className="dropdown-select"
            >
              {Object.keys(blocksData).map((block, index) => (
                <option key={index} value={block}>
                  {block}
                </option>
              ))}
            </select>
          </div>
          <div className="dropdown-container">
            <label htmlFor="variant_container" className="dropdown-label">
              Select Variant:
            </label>
            <select
              id="variant_container"
              value={selectedVariant}
              onChange={(e) => setSelectedVariant(e.target.value)}
              className="dropdown-select"
            >
              {variants.map((v, index) => (
                <option key={index} value={v}>
                  Variant {v}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div class="button-div">
          {/* Button is sourced from https://uiverse.io/reshades/dull-snake-38 */}
          <button class="export-button" onClick={exportSchedule}>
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
            <div class="text">Export Schedule to JSON</div>
          </button>{" "}
          {/* Button is sourced from https://uiverse.io/reshades/dull-snake-38 */}
          <button class="export-button" onClick={exportAssignmentsCSV}>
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
            <div class="text">Export Assignments to CSV</div>
          </button>{" "}
        </div>
        <div class="back-button-div">
          {/* Button is sourced from https://uiverse.io/reshades/dull-snake-38 */}
          <button class="back-button" onClick={goBack}>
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
                d="M19.5 12H4.5m0 0l6.75-6.75M4.5 12l6.75 6.75"
              ></path>
            </svg>
            <div class="text">Back</div>
          </button>{" "}
        </div>
      </div>
      <div class="schedule-table-div">
        <table class="schedule-table">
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
        ;
      </div>
    </div>
  );
};

// exporting page to be imported into App.js
export default DisplaySchedules;
