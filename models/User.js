// backend/models/User.js
import db from "../config/db.js";

const User = {
  create: (userData) => {
    return new Promise((resolve, reject) => {
      const sql = "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)";
      db.query(sql, [userData.full_name, userData.email, userData.password], (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    });
  },

  findByEmail: (email) => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT * FROM users WHERE email = ?";
      db.query(sql, [email], (err, results) => {
        if (err) reject(err);
        else resolve(results[0] || null);
      });
    });
  },

  findById: (id) => {
    return new Promise((resolve, reject) => {
      const sql = "SELECT id, full_name, email, created_at FROM users WHERE id = ?";
      db.query(sql, [id], (err, results) => {
        if (err) reject(err);
        else resolve(results[0] || null);
      });
    });
  },
};

export default User;