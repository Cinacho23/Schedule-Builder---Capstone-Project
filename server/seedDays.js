const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    "postgresql://ygtnoobqsg:sysc4907-2425-capstone@capstone-2025-server-2.postgres.database.azure.com:5432/postgres?sslmode=require"
});

async function seedDays() {
  const seedQuery = `
    INSERT INTO Days (Day_ID, Day_Name) VALUES
      ('M', 'Monday'),
      ('T', 'Tuesday'),
      ('W', 'Wednesday'),
      ('R', 'Thursday'),
      ('F', 'Friday'),
      ('MW', 'Monday & Wednesday'),
      ('TR', 'Tuesday & Thursday'),
      ('WF', 'Wednesday & Friday'),
      ('MWF', 'Monday, Wednesday & Friday'),
      ('TRF', 'Tuesday, Thursday & Friday')
    ON CONFLICT (Day_ID) DO NOTHING;
  `;
  try {
    await pool.query(seedQuery);
    console.log("Days table seeded successfully.");
  } catch (err) {
    console.error("Error seeding Days table:", err);
  } finally {
    await pool.end();
  }
}

seedDays();
