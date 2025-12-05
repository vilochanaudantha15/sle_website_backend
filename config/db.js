import mysql from "mysql2";
import dotenv from "dotenv";

// Load .env variables
dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.log("MySQL Connection Failed:", err);
    return;
  }
  console.log("MySQL Connected Successfully!");
});

export default db;
