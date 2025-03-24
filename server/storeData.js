const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});


function dayNameToCode(dayName) {
  const mapping = {
    "Monday": "M",
    "Tuesday": "T",
    "Wednesday": "W",
    "Thursday": "R",
    "Friday": "F"
  };
  return mapping[dayName] || dayName;
}


function convertTimeToInt(timeStr) {
  return parseInt(timeStr.replace(":", ""), 10);
}


async function insertCourse(course) {
  const query = `
    INSERT INTO Courses (Course_ID, Course_Name, Semester, Has_Lab, Has_Tutorial, Course_Type)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (Course_ID) DO NOTHING;
  `;
  const hasLab = course.sections.some(sec => sec.type === 'lab');
  const hasTutorial = course.sections.some(sec => sec.type === 'tutorial' || sec.type === 'tut');
  const values = [
    course.code,
    course.code,   
    1,             
    hasLab,
    hasTutorial,
    0              
  ];
  try {
    await pool.query(query, values);
  } catch (err) {
    console.error(`Error inserting course ${course.code}`, err);
    throw err;
  }
}

async function insertCourseSection(section) {
  const daysString = section.time.raw;
  const query = `
    INSERT INTO Course_Sections (Section_ID, FK_Course_ID, FK_Days, Start_Time, End_Time, Capacity)
    VALUES ($1, $2, $3, $4, $5, $6)
    ON CONFLICT (Section_ID) DO NOTHING;
  `;
  const values = [
    section.id,
    section.course.code,
    daysString,
    convertTimeToInt(section.time.start),
    convertTimeToInt(section.time.end),
    section.capacity
  ];
  try {
    await pool.query(query, values);
  } catch (err) {
    console.error(`Error inserting course section ${section.id}`, err);
    throw err;
  }
}

async function insertLabSection(section) {
  const insertLabQuery = `
    INSERT INTO Labs (FK_Course_ID)
    VALUES ($1)
    ON CONFLICT DO NOTHING;
  `;
  try {
    await pool.query(insertLabQuery, [section.course.code]);
  } catch (err) {
    console.error(`Error inserting lab row for course ${section.course.code}`, err);
    throw err;
  }


  const daysString = section.time.raw;
  const query = `
    INSERT INTO Lab_Sections (FK_Lab_ID, Section_Name, FK_Days, Start_Time, End_Time, Capacity)
    VALUES ((SELECT Lab_ID FROM Labs WHERE FK_Course_ID = $1 LIMIT 1), $2, $3, $4, $5, $6)
    ON CONFLICT DO NOTHING;
  `;

  const values = [
    section.course.code,
    section.id,
    daysString,
    convertTimeToInt(section.time.start),
    convertTimeToInt(section.time.end),
    section.capacity
  ];
  try {
    await pool.query(query, values);
  } catch (err) {
    console.error(`Error inserting lab section ${section.id}`, err);
    throw err;
  }
}

async function insertTutorialSection(section) {
  const insertTutorialQuery = `
    INSERT INTO Tutorials (FK_Course_ID)
    VALUES ($1)
    ON CONFLICT DO NOTHING;
  `;
  try {
    await pool.query(insertTutorialQuery, [section.course.code]);
  } catch (err) {
    console.error(`Error inserting tutorial row for course ${section.course.code}`, err);
    throw err;
  }

  const daysString = section.time.raw;
  const query = `
    INSERT INTO Tutorial_Sections (FK_Tutorial_ID, Section_Name, FK_Days, Start_Time, End_Time, Capacity)
    VALUES ((SELECT Tutorial_ID FROM Tutorials WHERE FK_Course_ID = $1 LIMIT 1), $2, $3, $4, $5, $6)
    ON CONFLICT (Section_ID) DO NOTHING;
  `;
  const values = [
    section.course.code,
    section.id,
    daysString,
    convertTimeToInt(section.time.start),
    convertTimeToInt(section.time.end),
    section.capacity
  ];
  try {
    await pool.query(query, values);
  } catch (err) {
    console.error(`Error inserting tutorial section ${section.id}`, err);
    throw err;
  }
}


async function storeCourses(coursesObj) {
  for (const course of Object.values(coursesObj)) {
    await insertCourse(course);
    for (const section of course.sections) {
      if (section.type === 'lecture' || section.type === 'lec') {
        await insertCourseSection(section);
      } else if (section.type === 'lab') {
        await insertLabSection(section);
      } else if (section.type === 'tutorial' || section.type === 'tut') {
        await insertTutorialSection(section);
      }
    }
  }
}


async function insertStudent(student) {
  const query = `
    INSERT INTO Students (Student_ID, Email, FK_Program_ID, FK_Block_ID, Year)
    VALUES ($1, $2, (SELECT Program_ID FROM Programs WHERE Program_Name = $3), $4, 1)
    ON CONFLICT (Email) DO NOTHING
    RETURNING Student_ID;
  `;
  const values = [student.Student_ID, student.Email, student.Program || student.program, student.blockId || null];
  try {
    const result = await pool.query(query, values);
    return result.rows[0] ? result.rows[0].student_id : null;
  } catch (err) {
    console.error("Error inserting student", err);
    throw err;
  }
}


async function insertSchedule(studentId, blockId, section, schedulePriority = 1) {
  let fkCourseSection = null;
  let fkLabSection = null;
  let fkTutorialSection = null;

  if (section.type === 'lecture' || section.type === 'lec') {
    fkCourseSection = section.id;
  } else if (section.type === 'lab') {
    fkLabSection = section.id;
  } else if (section.type === 'tutorial' || section.type === 'tut') {
    fkTutorialSection = section.id;
  }
  
  const query = `
    INSERT INTO Schedules (FK_Block_ID, FK_Course_ID, FK_Course_Section, FK_Lab_Section, FK_Tutorial_Section, Schedule_Priority)
    VALUES ($1, $2, $3, $4, $5, $6);
  `;
  const values = [
    blockId,
    section.course.code,
    fkCourseSection,
    fkLabSection,
    fkTutorialSection,
    schedulePriority
  ];
  try {
    await pool.query(query, values);
  } catch (err) {
    console.error(`Error inserting schedule row for section ${section.id}`, err);
    throw err;
  }
}

async function insertBlock(block){
    const query = `
    INSERT INTO Blocks (FK_Program_ID, Is_Completed, Num_Students)
    VALUES ((SELECT Program_ID FROM Programs WHERE Program_Name = $1), $2, $3)
    RETURNING Block_ID;
  `;
  const values = [block.program, block.isCompleted, block.numStudents];
  try{
    const result = await pool.query(query, values);
    return result.rows[0].block_id;
  } catch(err){
    console.error("Error inserting block", err);
    throw err;
  }
}

async function storeBlocks(blocksInfo){
    const blockIdMap = {};
    for(const block of blocksInfo){
        const dbBlockId = await insertBlock(block);
        blockIdMap[block.blockKey] = dbBlockId;
    }
    return blockIdMap;
}

async function storeStudentAssignments(studentAssignments) {
  for (const assignment of studentAssignments) {
    const student = assignment.student;
    await insertStudent(student);
    const blockId = null;
    if (assignment.fallSchedule && Array.isArray(assignment.fallSchedule)) {
      for (const section of assignment.fallSchedule) {
        await insertSchedule(student.Student_ID, blockId, section, 1);
      }
    }
    if (assignment.winterSchedule && Array.isArray(assignment.winterSchedule)) {
      for (const section of assignment.winterSchedule) {
        await insertSchedule(student.Student_ID, blockId, section, 1);
      }
    }
  }
}

async function storeData(detailedData) {
  const { coursesObj, studentAssignments, blocksInfo } = detailedData;
  await storeCourses(coursesObj);

  let blockIdMap = {};
  if(blocksInfo && blocksInfo.length > 0){
    blockIdMap = await storeBlocks(blocksInfo);
    studentAssignments.forEach(assign => {
        if(assign.blockKey && blockIdMap[assign.blockKey]){
            assign.blockId = blockIdMap[assign.blockKey];
        }
    });
  }

  await storeStudentAssignments(studentAssignments);
  console.log("Data stored in database successfully!");
}

module.exports = { storeData };
