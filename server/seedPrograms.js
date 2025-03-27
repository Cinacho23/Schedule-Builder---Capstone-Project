const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});

const programs = [
  'Aerospace Engineering',
  'Architectural Conservation & Sustainability Engineering',
  'Biomedical Engineering',
  'Civil Engineering',
  'Communications Engineering',
  'Computer Systems Engineering',
  'Electrical Engineering',
  'Engineering Physics',
  'Environmental Engineering',
  'Mechanical Engineering',
  'Software Engineering',
  'Sustainable & Renewable Energy Engineering'
];

async function seedPrograms() {
  try {
    for (const programName of programs) {
      const query = `
        INSERT INTO Programs (Program_Name)
        VALUES ($1)
        ON CONFLICT DO NOTHING;
      `;
      await pool.query(query, [programName]);
      console.log(`Inserted or skipped: ${programName}`);
    }
    console.log("Programs seeded successfully!");
  } catch (err) {
    console.error("Error seeding programs:", err);
  } finally {
    pool.end();
  }
}

seedPrograms();
