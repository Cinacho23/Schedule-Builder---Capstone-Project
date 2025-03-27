const { Pool } = require('pg');
const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});

// async function storeBlocks(blocks){
//   const blockMap = {};
//   for (const block of blocks){
//     const { program, season, numStudents } = block;
//     const blockKey = `${program}-${season}`;
//     const query = `
//       INSERT INTO Blocks (FK_Program_ID, Block_Name, Season, Num_Students)
//       VALUES (
//         (SELECT Program_ID FROM Programs WHERE Program_Name = $1),
//         $2,
//         $3,
//         $4
//       )
//       RETURNING Block_ID;
//     `;
//     const values = [program, blockKey, season, numStudents];
//     try{
//       const res = await pool.query(query, values);
//       const blockId = res.rows[0].block_id;
//       console.log(`Inserted block ${blockKey} with ID: ${blockId} (Num_Students: ${numStudents})`);
//       blockMap[blockKey] = blockId;
//     } catch (err) {
//       console.error("Error inserting block:", err);
//       throw err;
//     }
//   }
//   return blockMap;
//}

async function storeCourses(coursesObj){
  for(const code in coursesObj){
    const course = coursesObj[code];
    const courseQuery = `
      INSERT INTO Courses (Course_ID, Course_Name, Semester, Has_Lab, Has_Tutorial, Course_Type)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (Course_ID) DO NOTHING;
    `;

    const courseValues = [
      course.code,
      course.name || course.code,
      0,
      course.sections.some(s => s.type === 'lab'),
      course.sections.some(s => s.type === 'tutorial' || s.type === 'tut'),
      0
    ];
    try{
      await pool.query(courseQuery, courseValues);
      console.log(`Inserted course ${course.code}`);
    } catch(err){
      console.error(`Error inserting course ${course.code}:`, err);
      throw err;
    }
    for(const section of course.sections){
      const secValues = [
        section.id,
        course.code,
        section.time.raw,
        parseInt(section.time.start.replace(':', '')),
        parseInt(section.time.end.replace(':','')),
        section.capacity
      ];
      if (section.type === 'lecture' || section.type === 'lec') {
        const secQuery = `
          INSERT INTO Course_Sections (Section_ID, FK_Course_ID, Days, Start_Time, End_Time, Capacity)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (Section_ID) DO NOTHING;
        `;
        try {
          await pool.query(secQuery, secValues);
          console.log(`Inserted lecture section ${section.id} for course ${course.code}`);
        } catch (err) {
          console.error(`Error inserting lecture section ${section.id}:`, err);
          throw err;
        }
      } else if (section.type === 'lab') {
        const labQuery = `
          INSERT INTO Lab_Sections (Section_ID, FK_Course_ID, Days, Start_Time, End_Time, Capacity)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (Section_ID) DO NOTHING;
        `;
        try {
          await pool.query(labQuery, secValues);
          console.log(`Inserted lab section ${section.id} for course ${course.code}`);
        } catch (err) {
          console.error(`Error inserting lab section ${section.id}:`, err);
          throw err;
        }
      } else if (section.type === 'tutorial' || section.type === 'tut') {
        const tutQuery = `
          INSERT INTO Tutorial_Sections (Section_ID, FK_Course_ID, Days, Start_Time, End_Time, Capacity)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (Section_ID) DO NOTHING;
        `;
        try {
          await pool.query(tutQuery, secValues);
          console.log(`Inserted tutorial section ${section.id} for course ${course.code}`);
        } catch (err) {
          console.error(`Error inserting tutorial section ${section.id}:`, err);
          throw err;
        }
      }
    }
  }
}
async function storeBlocks(blocks){
  const blockMap = {};
  for(const program in blocks){
    const programBlocks = blocks[program];
    for(const season in programBlocks){
      const blockData = programBlocks[season];
      
      const numStudents = blockData.capacity;
      const blockKey = `${program}-${season}`;
      const query = `
        INSERT INTO Blocks (FK_Program_ID, Block_Name, Season, Num_Students, block_schedule)
        VALUES (
          (SELECT Program_ID FROM Programs WHERE Program_Name = $1),
          $2,
          $3,
          $4,
          $5
        )
        RETURNING Block_ID;
      `;
      const values = [program, blockKey, season, numStudents, JSON.stringify(blockData.schedule)];
      try{
        const res = await pool.query(query, values);
        const blockId = res.rows[0].block_id;
        console.log(`Inserted block ${blockKey} with ID: ${blockId} (Num_Students: ${numStudents})`);
        blockMap[blockKey] = blockId;
      } catch(err){
        console.error("Error inserting block:", err);
        throw err;
      }
    }
  }
  return blockMap;
}

function groupScheduleSections(scheduleArray){
  const groups = {};
  scheduleArray.forEach(section => {
    const courseCode = section.course.code;
    if(!groups[courseCode]){
      groups[courseCode] = { lecture: null, lab: null, tutorial: null};
    }
    if(section.type === 'lecture' || section.type === 'lec'){
      groups[courseCode].lecture = section;
    } else if (section.type === 'lab'){
      groups[courseCode].lab = section;
    } else if(section.type === 'tutorial' || section.type === 'tut') {
      groups[courseCode].tutorial = section;
    }
  });
  return groups;
}

async function storeStudentAssignments(assignments, blockMap){
  for(const assignment of assignments){
    const student = assignment.student;
    const studentId = student.Student_ID;
    const progName = student.Program || student.program;

    for(const season of ['fall', 'winter']){
      const scheduleArray = assignment[season + 'Schedule'];
      if(scheduleArray && scheduleArray.length > 0){
        const groups = groupScheduleSections(scheduleArray);
        const blockKey = `${progName}-${season}`;
        const blockId = blockMap[blockKey];
        if(!blockId){
          console.error(`No block ID foudn for ${blockKey}`);
          continue;
        }
        for(const courseCode in groups){
          const group = groups[courseCode];
          const lectureId = group.lecture ? group.lecture.id : null;
          const labId = group.lab ? group.lab.id : null;
          const tutorialId = group.tutorial ? group.tutorial.id : null;
          const insertQuery = `
            INSERT INTO Schedules 
              (FK_Block_ID, FK_Student_ID, FK_Course_ID, FK_Course_Section, FK_Lab_Section, FK_Tutorial_Section, Schedule_Priority)
            VALUES 
              ($1, $2, $3, $4, $5, $6, $7);
          `;
          const values = [blockId, studentId, courseCode, lectureId, labId, tutorialId, 1];
          try{
            await pool.query(insertQuery, values);
            console.log(`Inserted schedule for student ${studentId} for course ${courseCode} (Block: ${blockKey})`);
          } catch (err){
            console.error(`Error inserting schedule for student ${studentId} (course ${courseCode}):`, err);
            throw err;
          }
        }
      } else{
        console.log(`No ${season} schedule for student ${studentId}`);
      }
    }
  }
}

async function storeStudents(students){
  for(const student of students){
    const query = `
      INSERT INTO Students (Student_ID, Email, FK_Program_ID, Year)
      VALUES (
        $1,
        $2,
        (SELECT Program_ID FROM Programs WHERE Program_Name = $3),
        1
      )
      ON CONFLICT ON CONSTRAINT students_email_key DO NOTHING;
    `;
    const values = [student.Student_ID, student.Email, student.Program || student.program];
    try{
      await pool.query(query, values);
      console.log(`Inserted student ${student.Student_ID} (${student.Email})`);
    } catch(err){
      console.error(`Error inserting student ${student.Student_ID}:`, err);
      throw err;
    }
  }
}

async function storeData(data){
  console.log("storeData called with data:", JSON.stringify(data, null, 2));
  try{
    console.log("Storing courses...");
    await storeCourses(data.courses);
    console.log("Courses stored successfully.");

    const studentMap = {};
    data.assignments.forEach(assignment => {
      const s = assignment.student;
      studentMap[s.Student_ID] = s;
    });
    const studentsArray = Object.values(studentMap);
    console.log("Storing students...");
    await storeStudents(studentsArray);

    console.log("Storing blocks...");
    const blockMap = await storeBlocks(data.blocks);
    console.log("Block map:", blockMap);
    console.log("Storing student assignments...");
    await storeStudentAssignments(data.assignments, blockMap);
    console.log("Data stored in database successfully!");
  } catch (err){
    console.error("Error storing data:", err);
    throw err;
  }
}

module.exports = { storeData };