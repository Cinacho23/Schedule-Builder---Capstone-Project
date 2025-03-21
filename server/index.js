const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();


app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }))

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});

const upsertCourse = async (course) => {
  const courseID = course.CRSE.trim();
  const courseName = course.NAME.trim();
  const semester = parseInt(course.TERM, 10);
  const hasLab = false;
  const hasTut = false;
  const courseType = 1;

  await pool.query(
    `INSERT INTO Courses (Course_ID, Course_Name, Semester, Has_Lab, Has_Tutorial, Course_Type)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (Course_ID) DO NOTHING`,
    [courseID, courseName, semester, hasLab, hasTut, courseType]
  );
  return courseID;
};

const updateCourseFlag = async (courseID, flagColumn) => {
  await pool.query(
    `UPDATE Courses SET ${flagColumn} = true WHERE Course_ID = $1`,
    [courseID]
  );
};

const insertLectureSection = async (courseID, course) => {
  const sectionID = courseID + course.SEQ.trim();
  await pool.query(
    `INSERT INTO Course_Sections (Section_ID, FK_Course_ID, FK_Days, Start_Time, End_Time, Capacity)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (Section_ID) DO NOTHING`,
    [
      sectionID,
      courseID,
      course.DAYS.trim(),
      parseInt(course.START_TIME, 10),
      parseInt(course.END_TIME, 10),
      parseInt(course.CAP, 10)
    ]
  );
};

const ensureLabRecord = async (courseID) => {
  const labRes = await pool.query(
    "SELECT Lab_ID FROM Labs WHERE FK_COURSE_ID = $1",
    [courseID]
  );
  if (labRes.rows.length > 0){
    return labRes.rows[0].lab_id;
  } else {
    const insertRes = await pool.query(
      "INSERT INTO Labs (FK_Course_ID) VALUES ($1) RETURNING Lab_ID",
      [courseID]
    );
    return insertRes.rows[0].lab_id;
  }
};

const insertLabSection = async (courseID, course) => {
  const labId = await ensureLabRecord(courseID);
  await pool.query(
    `INSERT INTO Lab_Sections (FK_Lab_ID, Section_Name, FK_Days, Start_Time, End_Time, Capacity)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT DO NOTHING`,
    [
      labId,
      course.SEQ.trim(), // Use SEQ as section name
      course.DAYS.trim(),
      parseInt(course.START_TIME, 10),
      parseInt(course.END_TIME, 10),
      parseInt(course.CAP, 10)
    ]
  );
};

const ensureTutorialRecord = async (courseID) => {
  const tutRes = await pool.query(
    "SELECT Tutorial_ID FROM Tutorials WHERE FK_COURSE_ID = $1",
    [courseID]
  );
  if(tutRes.rows.length > 0){
    return tutRes.rows[0].tutorial_id;
  } else {
    const insertRes = await pool.query(
      "INSERT INTO Tutorials (FK_Course_ID) VALUES ($1) RETURNING Tutorial_ID",
      [courseID]
    );
    return insertRes.rows[0].tutorial_id;
  }
};

const insertTutorialSection = async (courseID, course) => {
  const tutId = await ensureTutorialRecord(courseID);
  await pool.query(
    `INSERT INTO Tutorial_Sections (FK_Tutorial_ID, Section_Name, FK_Days, Start_Time, End_Time, Capacity)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT DO NOTHING`,
    [
      tutId,
      course.SEQ.trim(),
      course.DAYS.trim(),
      parseInt(course.START_TIME, 10),
      parseInt(course.END_TIME, 10),
      parseInt(course.CAP, 10)
    ]
  );
};

app.post('/api/upload-csv', async (req, res) => {
  const { students, courses } = req.body;
  try{
    for(let course of courses) {
      const instrType = course.INSTR_TYPE.trim().toUpperCase();
      const courseID = course.CRSE.trim();

      if(instrType === "LEC"){
        await upsertCourse(course);
        await insertLectureSection(courseID, course);
      } else if (instrType === "LAB"){
        await updateCourseFlag(courseID, "Has_Lab");
        await insertLabSection(courseID, course);
      } else if (instrType === "TUT") {
        await updateCourseFlag(courseID, "Has_Tutorial");
        await insertTutorialSection(courseID, course);
      } else {
        console.log(`Skipping unknown INSTR_TYPE: ${instrType}`);
      }
    }
    for (let student of students) {
      await pool.query(
        `INSERT INTO Students (Email, FK_Program_ID, FK_Block_ID, Year)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (Email) DO NOTHING`,
        [
          student.Email,
          student.FK_Program_ID,
          student.FK_Block_ID,
          student.Year
        ]
      );
    }

    res.status(200).json({ message: "CSV data inserted successfully" });
  } catch (err) {
    console.error("Error inserting CSV data", err);
    res.status(500).json({ error: err.message });
  }
});


//       await pool.query(
//         `INSERT INTO Courses (Course_ID, Course_Name, Semester, Has_Lab, Has_Tutorial, Course_Type)
//          VALUES ($1, $2, $3, $4, $5, $6)
//          ON CONFLICT (Course_ID) DO NOTHING`,
//         [
//           course.Course_ID,
//           course.Course_Name,
//           course.Semester,
//           course.Has_Lab,
//           course.Has_Tutorial,
//           course.Course_Type
//         ]
//       );
//     }

//     for(let student of students){
//       await pool.query(
//         `INSERT INTO Students (Email, FK_Program_ID, FK_Block_ID, Year)
//          VALUES ($1, $2, $3, $4)
//          ON CONFLICT (Email) DO NOTHING`,
//         [
//           student.Email,
//           student.FK_Program_ID,
//           student.FK_Block_ID,
//           student.Year
//         ]
//       );
//     }
//     res.status(200).json({ message: "CSV data inserted successfully" });
//   } catch(err){
//     console.error("Error inserting CSV data", err);
//     res.status(500).json({ error: err.message });
//   }
// });

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});