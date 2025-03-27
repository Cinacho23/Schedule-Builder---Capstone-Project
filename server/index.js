const express = require('express');
const cors = require('cors');
const FairScheduler = require('./services/scheduler');
const { selectFinalBlocks, assignStudentsToBlocks } = require('./services/blockAssignment');
const programs = require('./data/programs');
const { storeData } = require('./storeData.js');
const { rankSchedule } = require('./utils/rankSchedule');

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }))


const testProgramNames = ["Aerospace Engineering"];
const filteredPrograms = programs.filter(program => testProgramNames.includes(program.name));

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
        type,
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

    // const seasons = ['winter', 'fall'];
    // const allResults = {};
    // seasons.forEach(season => {
    //   console.log(`Initializing FairScheduler for season: ${season}`);
    //   const scheduler = new FairScheduler(filteredPrograms, coursesObj, season);
    //   const result = scheduler.generateSchedules();
    //   result.forEach((schedules, progId) => {
    //     const program = filteredPrograms.find(p => p.id === parseInt(progId));
    //     if(!program) return;
    //     if(!allResults[program.name]) allResults[program.name]= {};
    //     allResults[program.name][season] = schedules.map(sch => {
    //       if(!sch.rankScore){
    //         sch.rankScore = rankSchedule(sch);
    //       }
    //       return sch;
    //     });
    //   });
    // });
   
    const seasons = ['fall', 'winter'];
    const allResults = {};
    seasons.forEach(season => {
      console.log(`Initializing FairScheduler for season: ${season}`);
      const scheduler = new FairScheduler(filteredPrograms, coursesObj, season);
      const result = scheduler.generateSchedules();
      console.log(`Result for ${season}:`, result);
      result.forEach((programSchedules, progId) => {
        const program = filteredPrograms.find(p => p.id === parseInt(progId));
        if (!program) return;
        if (!allResults[program.name]) allResults[program.name] = {};
        const seasonSchedules = programSchedules[season] || [];
        allResults[program.name][season] = seasonSchedules.map(sch => {
          if (!sch.rankScore) {
            sch.rankScore = rankSchedule(sch);
          }
          return sch;
        });
      });
    });
    console.log("All results:", allResults);
  
    
    
    const finalBlocks = selectFinalBlocks(allResults, coursesObj);
    const finalAssignments = assignStudentsToBlocks(students, finalBlocks);
    console.log("Final Blocks generated:", JSON.stringify(finalBlocks, null, 2));
    console.log("Final Assignments generated:", JSON.stringify(finalAssignments, null, 2));
    
  //  const { assignment } = optimizeSchedules(allResults, coursesObj);

    // const studentAssignments = assignBestSchedulesToStudents(students, Array.from(assignment.values()), filteredPrograms);
    // const { blocks, studentAssignments: finalAssignments } = assignBlocks(studentAssignments);

    // console.log("Blocks to insert:", blocks);
    // console.log("Student assignments to insert:", finalAssignments);
    console.log("Final Blocks:", JSON.stringify(finalBlocks, null, 2));
    console.log("Final Assignments:", JSON.stringify(finalAssignments, null, 2));
    await storeData({ courses: coursesObj, blocks: finalBlocks, assignments: finalAssignments });
    console.log("After storeData call");

    res.status(200).json({ blocks: finalBlocks, assignments: finalAssignments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
  
  
  