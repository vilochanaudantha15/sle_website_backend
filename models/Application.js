// backend/models/Application.js  (Update to add findAll)
import db from "../config/db.js";

const Application = {
  findAll: () => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM job_applications ORDER BY created_at DESC";
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  },

  create: (data, cvFilename) => {
    return new Promise((resolve, reject) => {
      const {
        fullName, mobileNo, email, passportNo, jobIndustry,
        interestedPosition, experienceLocation, yearsOfExperience
      } = data;

      const sql = `
        INSERT INTO job_applications 
        (fullName, mobileNo, email, passportNo, jobIndustry, interestedPosition, 
         experienceLocation, yearsOfExperience, cvFile) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;

      const values = [
        fullName, mobileNo, email, passportNo, jobIndustry,
        interestedPosition, experienceLocation, yearsOfExperience, cvFilename
      ];

      db.query(sql, values, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  },
};

export default Application;