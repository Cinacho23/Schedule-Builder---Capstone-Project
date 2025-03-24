const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');
const { storeData } = require('./storeData');

const FairScheduler = require('./services/scheduler');
const { optimizeSchedules } = require('./services/capacityOptimizer');
const programs = require('./data/programs');
const e = require('express');

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }))

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});

const testProgramNames = ["Aerospace Engineering", "Software Engineering"];
const filteredPrograms = programs.filter(program => testProgramNames.includes(program.name));

// const seedDaysTable = async () => {
//   const seedQuery = `
//     INSERT INTO Days (Day_ID, Day) VALUES
//       ('M', 'Monday'),
//       ('T', 'Tuesday'),
//       ('W', 'Wednesday'),
//       ('R', 'Thursday'),
//       ('F', 'Friday')
//     ON CONFLICT (Day_ID) DO NOTHING;
//   `;
//   try {
//     await pool.query(seedQuery);
//     console.log("Days table seeded successfully.");
//   } catch (err) {
//     console.error("Error seeding Days table:", err);
//   }
// };

// const seedProgramsTable = async () => {
//   const seedQuery = `
//     INSERT INTO Programs (Program_Name, Num_Students, Num_Blocks_20h, Num_Blocks_10h) VALUES
//       ('Aerospace Engineering', 0, 0, 0),
//       ('Architectural Conservation and Sustainability Engineering', 0, 0, 0),
//       ('Biomedical Engineering', 0, 0, 0),
//       ('Civil Engineering', 0, 0, 0),
//       ('Communications Engineering', 0, 0, 0),
//       ('Computer Systems Engineering', 0, 0, 0),
//       ('Electrical Engineering', 0, 0, 0),
//       ('Environmental Engineering', 0, 0, 0),
//       ('Mechanical Engineering', 0, 0, 0),
//       ('Engineering Physics', 0, 0, 0),
//       ('Sustainable and Renewable Engineering', 0, 0, 0),
//       ('Software Engineering', 0, 0, 0)
//     ON CONFLICT DO NOTHING;
//   `;
//   try{
//     await pool.query(seedQuery);
//     console.log("Programs table seeded successfully.");
//   } catch (err) {
//     console.error("Error seeding Programs table:", err);
//   }
// };

function formatTime(timeStr){
  if (timeStr.includes(':')){
    return timeStr;
  }
  const digits = timeStr.replace(/\D/g, '');
  const padded = digits.length === 3 ? '0' + digits : digits;
  if(padded.length === 4){
    return padded.slice(0, 2) + ':' + padded.slice(2);
  }
  return timeStr;
}

function mapDayCodes(dayStr){
  const mapping = { M: "Monday", T: "Tuesday", W: "Wednesday", R: "Thursday", F: "Friday"};
  return dayStr.split('').map(letter => mapping[letter] || letter);
}

function assignBestSchedulesToStudents(students, optimizerAssignment, programs){
  const fallAssignments = {};
  const winterAssignments = {};

  for(const [key, assignObj] of optimizerAssignment.entries()){
    const { program, season } = assignObj;
    if(season === 'fall'){
      if(!fallAssignments[program]) fallAssignments[program] = [];
      fallAssignments[program].push(assignObj);
    } else if (season === 'winter'){
      if(!winterAssignments[program]) winterAssignments[program] = [];
      winterAssignments[program].push(assignObj);
    }
  }

  for(const prog in fallAssignments){
    fallAssignments[prog].sort((a, b) => b.rankScore - a.rankScore);
  }
  for(const prog in winterAssignments){
    winterAssignments[prog].sort((a, b) => b.rankScore - a.rankScore);
  }

  const programNameToId = {};
  programs.forEach(program => {
    programNameToId[program.name] = program.id;
  });

  const studentAssignments = [];
  students.forEach(student => {
    const programName = student.Program || student.program;
    const programId = programNameToId[programName];
    let fallSchedule = null;
    let winterSchedule = null;

    if(programId){
      if(fallAssignments[programId] && fallAssignments[programId].length > 0){
        for(const assignObj of fallAssignments[programId]){
          if(assignObj.count > 0){
            fallSchedule = assignObj.schedule;
            assignObj.count--;
            break;
          }
        }
      }
      if(winterAssignments[programId] && winterAssignments[programId].length > 0){
        for(const assignObj of winterAssignments[programId]){
          if(assignObj.count > 0){
            winterSchedule = assignObj.schedule;
            assignObj.count--;
            break;
          }
        }
      }
    }
    if(fallSchedule || winterSchedule){
      studentAssignments.push({
        student,
        fallSchedule,
        winterSchedule
      });
    } else {
      studentAssignments.push({
        student,
        fallSchedule: null,
        winterSchedule: null,
        error: "Program not found or no schedules generated"
      });
    }
  });
  return studentAssignments;
}

function assignBlocks(studentAssignments){
  const groups = {};
  studentAssignments.forEach(assign => {
    const program = assign.student.Program || assign.student.program;
    if(!groups[program]){
      groups[program] = [];
    }
    groups[program].push(assign);
  });

  const blocksInfo = [];

  for(const program in groups){
    const group = groups[program];
    let blockNumber = 1;
    while(group.length > 0){
      let blockSize;
      if(group.length >= 20){
        blockSize = 20;
      } else if (group.length >= 10){
        blockSize = 10;
      } else {
        blockSize = group.length;
      }

      const blockAssignments = group.splice(0, blockSize);
      const blockKey = program + "-" + blockNumber;
      const isCompleted = (blockSize === 10 || blockSize === 20);

      blocksInfo.push({
        program: program,
        blockKey: blockKey,
        numStudents: blockSize,
        isCompleted: isCompleted
      });

      blockAssignments.forEach(assign => {
        assign.blockKey = blockKey;
      });
      blockNumber++;
    }
  }
  return { studentAssignments, blocksInfo };
}

app.post('/api/generate-schedules', async (req, res) => {
  try {
    const { students, courses } = req.body;

    const coursesObj = {};
    courses.forEach(row => {
      const code = row.CRSE.trim();
      if(!coursesObj[code]){
        coursesObj[code] = {
          code,
          sections: []
        };
      }

      let type = row.INSTR_TYPE.trim().toLowerCase();
      if(type === 'lec') {
        type = 'lecture';
      }
      const section = {
        id: code + row.SEQ.trim(),
        type: type,
        capacity: parseInt(row.CAP, 10),
        time: {
          days: mapDayCodes(row.DAYS.trim()),
          raw: row.DAYS.trim(),
          start: formatTime(row.START_TIME.trim()),
          end: formatTime(row.END_TIME.trim())
        },
        term: parseInt(row.TERM, 10),
        course: { code }
      };
      coursesObj[code].sections.push(section);
    });

    Object.values(coursesObj).forEach(course => {
      course.sections.forEach(section => {
        if(section.type === 'lecture'){
          section.linkedLabs = [];
          section.linkedTutorials = [];
        }
      });

      course.sections.forEach(section => {
        if(section.type === 'lab'){
          course.sections.forEach(candidate => {
            if(candidate.type === 'lecture' && section.id.startsWith(candidate.id)){
              candidate.linkedLabs.push(section.id);
            }
          });
        } else if (section.type === 'tut' || section.type === 'tutorial'){
          course.sections.forEach(candidate => {
            if(candidate.type === 'lecture' && section.id.startsWith(candidate.id)){
              candidate.linkedTutorials.push(section.id);
            }
          });
        }
      });
    });

    console.log("Parsed Courses Summary:");
    Object.entries(coursesObj).forEach(([code, course]) => {
      console.log(`- ${code}: ${course.sections.length} section(s)`);
    });

    const seasons = ['fall', 'winter'];
    const allResults = {};
    for (const season of seasons) {
      const scheduler = new FairScheduler(filteredPrograms, coursesObj, season);
      allResults[season] = scheduler.generateSchedules();
    }

    const scheduleSets = {};
    for(const season of seasons){
      const seasonSchedules = Object.fromEntries(allResults[season]);
      for(const [program, schedulesObj] of Object.entries(seasonSchedules)){
        if(!scheduleSets[program]) {
          scheduleSets[program] = {};
        }
        scheduleSets[program][season] = schedulesObj[season];
      }
    }

    console.log("Schedule Summary by Program and Season:");
    Object.entries(scheduleSets).forEach(([program, seasonObj]) => {
      console.log(`Program ${program}:`);
      Object.entries(seasonObj).forEach(([season, schedules]) => {
        console.log(` ${season} - ${schedules.length} schedule(s)`);
      });
    });

    const { assignment, remainingCapacities, summary } = optimizeSchedules(scheduleSets, coursesObj);

    const studentAssignments = assignBestSchedulesToStudents(students, assignment, filteredPrograms);
    console.log("Student Assignments before block grouping:");
    console.log(JSON.stringify(studentAssignments, null, 2));

    const { studentAssignments: updatedAssignments, blocksInfo } = assignBlocks(studentAssignments);

    const detailedOutput = {
      coursesObj, scheduleSets, assignment, remainingCapacities, summary, studentAssignments: updatedAssignments, blocksInfo
    };

    conjsole.log("Detailed output with block info:", JSON.stringify(detailedOutput, null, 2));

    await storeData(detailedOutput);

    res.status(200).json(detailedOutput);
  } catch (err) {
    console.error("Error generating schedules", err);
    res.status(500).json({ error: err.message });
  }
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 3001;
const startServer = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
  });
  
  } catch (err) {
    console.error("Error seeding Days table:", err);
    process.exit(1);
  }
};

startServer();
  