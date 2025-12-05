import db from "../config/db.js";

const Job = {
  // Find all jobs
  findAll: () => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM jobs ORDER BY created_at DESC";
      db.query(sql, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  },

  // Find job by ID
  findById: (id) => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM jobs WHERE id = ?";
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0]);
      });
    });
  },

  // Create new job
  create: (jobData) => {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO jobs (
          title, category, location, type, experience, salary, 
          description, requirements, benefits, status, deadline, tags
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const values = [
        jobData.title,
        jobData.category,
        jobData.location,
        jobData.type,
        jobData.experience,
        jobData.salary,
        jobData.description,
        jobData.requirements,
        jobData.benefits,
        jobData.status,
        jobData.deadline,
        jobData.tags
      ];

      db.query(sql, values, (err, result) => {
        if (err) reject(err);
        else resolve(result.insertId);
      });
    });
  },

  // Update job
  update: (id, jobData) => {
    return new Promise((resolve, reject) => {
      const sql = `
        UPDATE jobs 
        SET title = ?, category = ?, location = ?, type = ?, 
            experience = ?, salary = ?, description = ?, 
            requirements = ?, benefits = ?, status = ?, 
            deadline = ?, tags = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;
      const values = [
        jobData.title,
        jobData.category,
        jobData.location,
        jobData.type,
        jobData.experience,
        jobData.salary,
        jobData.description,
        jobData.requirements,
        jobData.benefits,
        jobData.status,
        jobData.deadline,
        jobData.tags,
        id
      ];

      db.query(sql, values, (err, result) => {
        if (err) reject(err);
        else resolve(result.affectedRows > 0);
      });
    });
  },

  // Delete job
  delete: (id) => {
    return new Promise((resolve, reject) => {
      const sql = "DELETE FROM jobs WHERE id = ?";
      db.query(sql, [id], (err, result) => {
        if (err) reject(err);
        else resolve(result.affectedRows > 0);
      });
    });
  }
};

export default Job;