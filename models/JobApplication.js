// import db from "../config/db.js";

// export const saveJobApplication = (data, callback) => {
//   const sql = `
//     INSERT INTO job_applications 
//     (fullName, mobileNo, email, passportNo, jobIndustry, interestedPosition, experienceLocation, yearsOfExperience, cvFile) 
//     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//   `;
  
//   const values = [
//     data.fullName,
//     data.mobileNo,
//     data.email,
//     data.passportNo,
//     data.jobIndustry,
//     data.interestedPosition,
//     data.experienceLocation,
//     data.yearsOfExperience,
//     data.cvFile
//   ];

//   db.query(sql, values, callback);
// };

// export const getAllApplications = (callback) => {
//   db.query("SELECT * FROM job_applications ORDER BY created_at DESC", callback);
// };
