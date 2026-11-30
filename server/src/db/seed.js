import pool from "./pool.js";

const hostels = ['Azad Hostel', 'Bose Hostel']
const years_of_study = [1, 2, 3, 4]

try {
  for (const hostel of hostels) {
    for (const year_of_study of years_of_study) {
      await pool.query(
        "INSERT INTO communities (hostel_name, year_of_study) VALUES($1, $2) ON CONFLICT (hostel_name, year_of_study) DO NOTHING",
        [hostel, year_of_study]
      )
    }
  }

  const result = await pool.query(
    "SELECT COUNT(*) FROM communities;"
  )

  console.log("Seeded with", result.rows[0].count, "values");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
